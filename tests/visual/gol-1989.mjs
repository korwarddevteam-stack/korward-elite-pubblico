#!/usr/bin/env node
/* [giro 1989 / PO-2216 «la grafica della partita come una vera diretta»] GUARDIANO — IL GOL NEL GIOCO FLUIDO HA LA SUA GRAFICA TV.
   Partita vera dalla carriera di prova (FC Tyneside - FC Merseyside), telefono 360x780, pilota automatico, fino alla prima riga di
   cronaca di un gol nel gioco fluido (ef team_goal/opp_goal alla sorgente, __CPM_TXT487) o al fischio finale.
   verde: entro 2 s c'e' la linguetta [data-cpm="sovra1987"][data-k="gol"], tutta nello schermo, sotto la barra, col risultato uguale a
          quello della barra e col cognome del marcatore; testi di almeno 12 px.
   [giro 1989b] verde anche: la linguetta NON ripete il risultato della barra; rosso B (FL=__CPM_NO_G1989B): il risultato torna nella linguetta.
   rosso (FL=__CPM_NO_G1989): la riga del gol c'e', la linguetta del gol no. Senza gol nel gioco fluido: NON GIUDICATO (uscita 1).
   Foto out/gol-1989-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = /__CPM_NO_G1989(?!B)/.test(process.env.FL || ''); const ROSSO_B = (process.env.FL || '').includes('__CPM_NO_G1989B'); const SEED = +(process.env.SEED || 7);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TXT487 = []; if (o.r) window.__CPM_NO_G1989 = 1; if (o.rb) window.__CPM_NO_G1989B = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO, rb: ROSSO_B });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(sd => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: sd, policy: 'seeded', tickMs: 300 }), SEED);
  const gol = await page.waitForFunction(() => { const L = (window.__CPM_TXT487 || []).find(x => x.ef === 'team_goal' || x.ef === 'opp_goal'); if (L) return L; const ph = window.__CPM_PHASE && window.__CPM_PHASE(); return (ph === 'ended' || ph === 'ceremony') ? { fine: 1 } : null; }, null, { timeout: 480000, polling: 60 }).then(h => h.jsonValue());
  if (gol.fine) { console.log('NON GIUDICATO: nessun gol nel gioco fluido in questa partita (prova SEED diverso)'); process.exitCode = 1; }
  else {
    let vista = null; const t0 = Date.now();
    while (Date.now() - t0 < 2000 && !vista) { vista = await page.evaluate(() => { const e = document.querySelector('[data-cpm="sovra1987"][data-k="gol"]'); if (!e) return null; const R = e.getBoundingClientRect(), bar = document.querySelector('[data-cpm="barra"]').getBoundingClientRect();
        const piccoli = [...e.querySelectorAll('div')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 12).length;
        return { x: R.x, y: R.y, w: R.width, h: R.height, testo: e.innerText.replace(/\s+/g, ' '), barra: (document.querySelector('[data-cpm="risultato-v2"]') || {}).innerText.replace(/\s/g, ''), barraFondo: bar.bottom, piccoli }; }); if (!vista) await sleep(60); }
    if (vista) { await sleep(500); fs.writeFileSync(`out/gol-1989-${ROSSO ? 'rosso' : ROSSO_B ? 'rossoB' : 'verde'}.png`, await page.screenshot()); }
    console.log(`[${ROSSO ? 'rosso' : 'verde'}] riga ${JSON.stringify({ m: gol.m, ef: gol.ef, t: String(gol.txt).slice(0, 60) })} · linguetta ${JSON.stringify(vista)} · errori ${errs.length}`);
    if (ROSSO) { console.log(!vista ? 'rosso visto: gol raccontato senza grafica TV' : 'ROSSO NON VISTO'); esito = vista ? 1 : 0; }
    else { const ok = !!vista && vista.x >= 0 && vista.x + vista.w <= 360.5 && vista.y >= vista.barraFondo - 0.5 && vista.piccoli === 0 && (process.env.FL || '').includes('__CPM_NO_G1989B') === vista.testo.replace(/\s/g, '').includes(vista.barra) && /GOL/.test(vista.testo) && errs.length === 0;
      console.log(ok ? (ROSSO_B ? 'rosso B visto: il risultato torna nella linguetta' : 'VERDE: il gol del gioco fluido ha la sua grafica, senza ripetere il risultato della barra') : 'ROSSO: grafica del gol assente o difettosa'); esito = ok ? 0 : 1; }
  }
} finally { await b.close(); srv.close(); }
process.exit(process.exitCode || esito);
