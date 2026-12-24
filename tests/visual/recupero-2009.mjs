#!/usr/bin/env node
/* [giro 2009 / PO-2236 «la grafica della partita come una vera diretta»] GUARDIANO — IL RECUPERO COME IN TV.
   Partita vera dalla carriera di prova (save-1540), telefono 360x780, pilota automatico fino al 90'.
   verde: al 90' il cartello [data-cpm="recupero2009"] «RECUPERO +3», tutto nello schermo e sotto la barra del risultato, testi di almeno 12 px;
          dal 91' il minuto della barra si scrive «90+1'» (mai «91'»).
   rosso (FL=__CPM_NO_G2009): nessun cartello, il minuto passa a «91'». Foto out/recupero-2009-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2009'); const SEED = +(process.env.SEED || 7);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 1;
try {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G2009 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 30000 });
  await page.evaluate(sd => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: sd, policy: 'seeded', tickMs: 300 }), SEED);
  await page.waitForFunction(() => window.__CPM_CLOCK && window.__CPM_CLOCK() >= 90, null, { timeout: 540000, polling: 50 });
  let V = null; const t0 = Date.now();
  while (Date.now() - t0 < 2500 && !V) { V = await page.evaluate(() => { const e = document.querySelector('[data-cpm="recupero2009"]'); if (!e) return null; const box = e.firstElementChild.nextElementSibling || e.lastElementChild; const r = box.getBoundingClientRect(); const bar = document.querySelector('[data-cpm="barra"]').getBoundingClientRect();
      const piccoli = [...e.querySelectorAll('div')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) && parseFloat(getComputedStyle(x).fontSize) < 12).length;
      return { testo: e.innerText.replace(/\s+/g, ' ').trim(), l: r.left, r: r.right, t: r.top, barra: bar.bottom, piccoli, W: document.documentElement.clientWidth }; }); if (!V) await sleep(60); }
  if (V) { await sleep(400); fs.writeFileSync(`out/recupero-2009-${ROSSO ? 'rosso' : 'verde'}.png`, await page.screenshot()); }
  let M = null; try { await page.waitForFunction(() => window.__CPM_CLOCK() >= 91 && window.__CPM_PHASE() === 'playing', null, { timeout: 90000, polling: 100 }); M = await page.evaluate(() => ({ c: window.__CPM_CLOCK(), m: ((document.querySelector('[data-cpm="minuto-v2"]') || {}).innerText || '').trim() })); } catch (e) {}
  console.log(`[${ROSSO ? 'rosso' : 'verde'}] cartello ${JSON.stringify(V)} · minuto ${JSON.stringify(M)} · errori ${errs.length}`);
  if (!M) { console.log('NON GIUDICATO: la partita non ha giocato il recupero in gioco fluido'); esito = 1; }
  else if (ROSSO) { const visto = !V && /^9\d'$/.test(M.m); console.log(visto ? "rosso visto: niente cartello, minuto 9x'" : 'ROSSO NON VISTO'); esito = visto ? 0 : 1; }
  else { const ok = !!V && /RECUPERO \+3/.test(V.testo) && V.l >= 0 && V.r <= V.W + 0.5 && V.t >= V.barra - 0.5 && V.piccoli === 0 && M.m === "90+" + (M.c - 90) + "'" && errs.length === 0;
    console.log(ok ? "VERDE: cartello del recupero al 90' e minuto 90+n' nella barra" : 'ROSSO: recupero senza grafica TV'); esito = ok ? 0 : 1; }
} finally { await b.close(); srv.close(); }
process.exit(esito);
