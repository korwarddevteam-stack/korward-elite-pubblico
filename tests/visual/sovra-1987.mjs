#!/usr/bin/env node
/* [giro 1987 / PO-2214 «la grafica della partita come una vera diretta»] GUARDIANO — CARTELLINI IN SOVRIMPRESSIONE.
   Partita vera dalla carriera di prova (FC Tyneside - FC Merseyside, l'eroe in trasferta), telefono 360x780, pilota automatico, fino
   alla prima riga di cronaca che racconta un cartellino (testo alla sorgente, __CPM_TXT487) o al fischio finale.
   verde: per ogni riga di cartellino c'e' la linguetta [data-cpm="sovra1987"] dello stesso minuto; la prima vista sta tutta nello schermo,
          sotto il bordo della barra, dal lato della squadra nella barra, con testi di almeno 12 px; dopo 6 s non c'e' piu'.
   rosso (FL=__CPM_NO_G1987): le righe di cartellino ci sono, la linguetta mai. Senza alcun cartellino in partita: NON GIUDICATO (uscita 1).
   Foto out/sovra-1987-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G1987'); const SEED = +(process.env.SEED || 7);
const CARTA = /🟨|🟥/;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TXT487 = []; if (o.r) window.__CPM_NO_G1987 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(sd => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: sd, policy: 'seeded', tickMs: 300 }), SEED);
  let vista = null, foto = false; const t0 = Date.now();
  while (Date.now() - t0 < 480000) {
    const r = await page.evaluate(() => { const e = document.querySelector('[data-cpm="sovra1987"]'); const ph = window.__CPM_PHASE ? window.__CPM_PHASE() : '';
      if (!e) return { ph }; const R = e.getBoundingClientRect(), box = (document.querySelector('[data-cpm="vista3d-box"]') || document.body).getBoundingClientRect(), bar = document.querySelector('[data-cpm="barra"]').getBoundingClientRect();
      const piccoli = [...e.querySelectorAll('div')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 12).length;
      const op = +getComputedStyle(e).opacity; return { ph, x: R.x, y: R.y, w: R.width, h: R.height, dx: e.querySelector('[data-cpm]') ? null : null, lato: (R.x + R.width / 2) > box.x + box.width / 2 ? 'dx' : 'sx', barraFondo: bar.bottom, piccoli, op, k: e.dataset.k }; });
    if (r.x !== undefined && !vista) { vista = r; await sleep(600); fs.writeFileSync(`out/sovra-1987-${ROSSO ? 'rosso' : 'verde'}.png`, await page.screenshot()); foto = true;
      await sleep(6200); vista.resta = await page.evaluate(() => { const e = document.querySelector('[data-cpm="sovra1987"]'); return !!e; }); }
    if (r.ph === 'ended' || r.ph === 'ceremony') break;
    const carte = await page.evaluate(re => (window.__CPM_TXT487 || []).filter(x => new RegExp(re).test(x.txt)).length + (window.__CPM_CARTE2092 || []).length, CARTA.source);/* [giro 2092] il giallo del fallo non ha piu' 🟨 nella riga */
    if (vista && carte >= 1) break; if (ROSSO && carte >= 2) break;
    await sleep(120);
  }
  const R = await page.evaluate(re => ({ carte: [...(window.__CPM_TXT487 || []).filter(x => new RegExp(re).test(x.txt)).map(x => ({ m: x.m, t: x.txt.slice(0, 60) })), ...(window.__CPM_CARTE2092 || []).map(x => ({ m: x.m, t: 'riga del fallo · ' + x.k }))].filter((x, i, A) => A.findIndex(y => y.m === x.m) === i), sv: window.__CPM_SOVRA1987 || [], eroeCasa: null }), CARTA.source);
  const lati = await page.evaluate(() => ({ swap: document.querySelector('[data-cpm="barra"]').dataset.specchio }));
  const coperte = R.carte.filter(c => R.sv.some(s => Math.abs(s.min - c.m) <= 1)).length;
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] righe di cartellino ${R.carte.length} (${JSON.stringify(R.carte.slice(0, 3))}) · linguette ${R.sv.length} ${JSON.stringify(R.sv.slice(0, 3))} · coperte ${coperte} · prima vista ${JSON.stringify(vista)} · errori ${errs.length}`);
  if (!R.carte.length) { console.log('NON GIUDICATO: nessun cartellino raccontato in questa partita (prova SEED diverso)'); esito = 1; }
  else if (ROSSO) { const ok = !vista && R.sv.length === 0; console.log(ok ? 'rosso visto: righe di cartellino senza linguetta' : 'ROSSO NON VISTO'); esito = ok ? 0 : 1; }
  else { const s0 = R.sv[0]; const latoAtteso = s0 ? (s0.mio ? 'dx' : 'sx') : null;/* eroe in trasferta: la sua squadra e' a destra nel primo tempo */
    const primoTempo = s0 && s0.min <= 45; const latoOk = !primoTempo || vista.lato === latoAtteso;
    const ok = !!vista && coperte === R.carte.length && vista.x >= 0 && vista.x + vista.w <= 360.5 && vista.y >= vista.barraFondo - 0.5 && vista.piccoli === 0 && !vista.resta && latoOk && errs.length === 0;
    console.log(ok ? 'VERDE: ogni cartellino raccontato ha la sua linguetta, dal lato giusto, leggibile, e poi se ne va' : `ROSSO: linguetta assente o difettosa (lato ${vista && vista.lato} atteso ${latoAtteso})`); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
