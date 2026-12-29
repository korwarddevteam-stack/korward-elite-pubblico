#!/usr/bin/env node
/* [giro 3800 · Antonio 29/12 «rendi spettacolare questa schermata»] GUARDIANO — LE FORMAZIONI COME UNA DIRETTA.
   Carriera di prova (save-1540), interfaccia nuova (?filo=1), due misure: telefono 360x640 e PC 1272x1078.
   verde: due campi disegnati [data-cpm="campo3800"] con le linee, il faro sotto l'eroe, niente scorrimento di lato, «Ingresso in campo»
          dentro lo schermo; le maglie entrano in sequenza e dopo 1,5 s sono tutte ferme e visibili (opacita' 1) e un nuovo disegno
          della schermata non le fa rientrare; su PC [data-pc3800] con le due formazioni affiancate (sinistra prima di destra, stessa altezza).
   rosso (FL=__CPM_NO_G3800): schermata della 814, nessun campo3800 e nessuna affiancata. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G3800');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = 0;
const misura = async (W, H) => {
  const mob = W < 900;
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: mob, hasTouch: mob }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(o => { window.__CPM_GLB = false; if (o.r) window.__CPM_NO_G3800 = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, r: ROSSO });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000 }); await sleep(800);
  await page.getByText('GIOCA LA PARTITA', { exact: false }).first().click({ timeout: 8000 });
  await page.waitForFunction(() => window.__CPM_PHASE() === 'formations' && !!document.querySelector('[data-cpm="formazioni23"]'), null, { timeout: 20000 });
  const presto = await page.evaluate(() => document.getAnimations().filter(x => x.animationName === 'cpmIn3800').length);
  await sleep(1500);
  const leggi = () => page.evaluate(() => { const W = document.documentElement.clientWidth, H = innerHeight;
    const campi = [...document.querySelectorAll('[data-cpm="campo3800"]')].map(e => e.getBoundingClientRect());
    const op = [...document.querySelectorAll('[data-cpm="formazioni23"] svg')].map(e => { let o = 1, n = e; while (n && n !== document.body) { o *= +getComputedStyle(n).opacity; n = n.parentElement; } return o; });
    const t = [...document.querySelectorAll('button')].find(x => /INGRESSO IN CAMPO/i.test(x.innerText)); const tr = t && t.getBoundingClientRect();
    return { campi: campi.map(r => ({ l: Math.round(r.left), r: Math.round(r.right), t: Math.round(r.top), h: Math.round(r.height) })), faro: document.querySelectorAll('.cpm-faro3800').length,
      pc: !!document.querySelector('[data-pc3800]'), affiancate: !!document.querySelector('[data-cpm="affiancate3800"]'), opMin: op.length ? Math.min(...op) : 0, maglie: op.length,
      rientro: document.getAnimations().filter(x => x.animationName === 'cpmIn3800' && x.playState === 'running').length, sw: document.documentElement.scrollWidth, W, H, tasto: tr ? tr.bottom : 9e9 }; });
  const A = await leggi();
  await page.evaluate(() => window.dispatchEvent(new Event('resize'))); await sleep(300);
  const B = await leggi();
  fs.writeFileSync(`out/formazioni-3800-${ROSSO ? 'rosso' : 'verde'}-${W}.png`, await page.screenshot());
  await ctx.close();
  return { W, presto, A, B, errs: errs.length };
};
try {
  for (const [W, H] of [[360, 640], [1272, 1078]]) {
    const m = await misura(W, H); const pc = W >= 1100; const a = m.A;
    console.log(`[${ROSSO ? 'rosso' : 'verde'} ${W}] ${JSON.stringify(m)}`);
    if (ROSSO) { const visto = a.campi.length === 0 && !a.affiancate && a.faro === 0; if (!visto) esito = 1; console.log(visto ? 'rosso visto: schermata di prima' : 'ROSSO NON VISTO'); continue; }
    const ok = a.campi.length === 2 && a.faro === 1 && m.presto > 0 && a.rientro === 0 && m.B.rientro === 0 && a.opMin > 0.99 && a.sw <= a.W && a.tasto <= a.H + 0.5 && m.errs === 0
      && (pc ? (a.pc && a.affiancate && a.campi[0].r < a.campi[1].l && Math.abs(a.campi[0].h - a.campi[1].h) <= 2 && Math.abs(a.campi[0].t - a.campi[1].t) <= 2) : (!a.pc && a.campi[0].t < a.campi[1].t));
    if (!ok) esito = 1; console.log(ok ? `VERDE ${W}: campi disegnati, faro sull'eroe, ingresso in sequenza finito${pc ? ', squadre affiancate' : ''}` : `ROSSO ${W}`);
  }
} finally { await b.close(); srv.close(); }
process.exit(esito);
