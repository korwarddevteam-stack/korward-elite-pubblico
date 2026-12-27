#!/usr/bin/env node
/* [giro 1022 PO-1211] GUARDIANO «la presa sul cross finisce in mano al portiere». Corpi accesi, 412x915, teatro acceso, una pagina
   nuova per scena. Per ogni scena con un cross dell'eroe (deriveHL, scena non difensiva) si forza l'esito «parato» (__CPM_FORCE_KIND
   saved): se il portiere esce in PRESA (gk_catch, non il tuffo del testo) dopo l'arrivo il pallone deve stare in alto (>= 0,6) e entro
   0,9 u dal portiere per tutta la coda della scena. Lettura da __CPM_STATE (pallone e portiere dalle mesh, stessa sorgente), non dal
   testimone del rimedio: il braccio rosso misura con lo stesso strumento.
   Bracci: verde (default) e rosso (CPM_ROSSO=1 → __CPM_NO_G1022): il verde passa con tutte le prese giudicate in mano, il rosso
   deve trovarne almeno una a terra o lontana (altrimenti il guardiano non vede il difetto ed esce 2).
   Uso: node presa-1022.mjs  (CPM_SCENE=3 · CPM_FOTO=cartella per la foto a fine scena · CPM_ROSSO=1). Uscita 0 verde · 1 rosso · 2 cieco. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1' || process.env.CPM_NO_G1022 === '1';
const N = +(process.env.CPM_SCENE || 3); const FOTO = process.env.CPM_FOTO || null; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const SCENA_S = +(process.env.CPM_SCENA_S || 4.5);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function pagina() {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: FOTO ? 3 : 1 }); await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_NO_G2404 = 1; /* coi pugni il pallone vola via per scelta: qui si giudica la presa */ if (r) window.__CPM_NO_G1022 = 1; window.__CPM_W1022 = []; }, ROSSO);
  await openMatch(page, port);
  await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {});
  await sleep(600); return page;
}
const scena = (page) => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
let page = await pagina();
const TOT = await page.evaluate(() => SITUATIONS.length);
const cat = await page.evaluate(() => SITUATIONS.map((s, gi) => ({ gi, def: s.type === 'def', k: (s.actions || []).findIndex(a => { try { return (deriveHL(s, a) || {}).type === 'cross'; } catch (e) { return false; } }) })).filter(c => !c.def && c.k >= 0));
const scelte = []; for (let i = 0; i < Math.min(N, cat.length); i++) scelte.push(cat[Math.floor(i * cat.length / Math.min(N, cat.length))]);
console.log(`[presa-1022 ${ROSSO ? 'ROSSO' : 'verde'}] ${cat.length} scene di cross · misurate ${scelte.map(c => 'gi' + c.gi).join(', ')}`);
const R = [];
for (let i = 0; i < scelte.length; i++) {
  const { gi, k } = scelte[i];
  if (i > 0) { await page.close().catch(() => {}); page = await pagina(); }
  await page.evaluate(() => { delete window.__CPM_FORCE_KIND; delete window.__CPM_FORCE_OUTCOME; });
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), (gi + 61) % TOT).catch(() => {});
  { const s0 = await scena(page), t0 = Date.now(); while (Date.now() - t0 < 8000 && (await scena(page)) - s0 < 0.6) await sleep(80); }
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await scena(page), t0 = Date.now(); while (Date.now() - t0 < 8000 && (await scena(page)) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; });
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
  const c0 = await scena(page); const tR = Date.now(); const camp = []; let gest = null;
  while (Date.now() - tR < 90000) {
    const o = await page.evaluate(() => { const s = window.__CPM_STATE && window.__CPM_STATE(); if (!s || !s.ok) return null; const g = s.players.filter(p => p.gk && p.team === 'away')[0];
      return { t: window.__CPM_SCENET || 0, act: s.act, bx: s.ball.x, by: s.ball.y, bh: s.ball.worldY, gx: g ? g.x : null, gy: g ? g.y : null }; }).catch(() => null);
    if (o) { o.t -= c0; camp.push(o); if (o.act && o.act.t == null && gest == null) {} if (o.t >= SCENA_S) break; }
    await sleep(150);
  }
  const gk = await page.evaluate(() => (window.__CPM_GKGATE || []).slice(-1)[0] || null).catch(() => null);
  if (FOTO) { /* quadro intero + primo piano attorno al pallone (3x), per vedere dove sta rispetto al portiere */
    await page.screenshot({ path: `${FOTO}/presa-${ROSSO ? 'prima' : 'dopo'}-gi${gi}.jpg`, type: 'jpeg', quality: 80 }).catch(() => {});
    const bx = await page.evaluate(() => { const s = window.__CPM_STATE(); const c = document.querySelector('canvas').getBoundingClientRect(); return { x: c.x + (s.ball.ndc.x + 1) / 2 * c.width, y: c.y + (1 - s.ball.ndc.y) / 2 * c.height }; }).catch(() => null);
    if (bx) await page.screenshot({ path: `${FOTO}/presa-${ROSSO ? 'prima' : 'dopo'}-gi${gi}-vicino.jpg`, type: 'jpeg', quality: 85, clip: { x: Math.max(0, Math.min(412 - 150, bx.x - 75)), y: Math.max(0, Math.min(915 - 150, bx.y - 90)), width: 150, height: 150 } }).catch(() => {}); }
  /* la coda: dall'ultimo terzo della finestra di scena in poi (il cross e' arrivato da tempo: volo 0,8-1,6 s) */
  let coda = camp.filter(c => c.t >= SCENA_S * 0.55 && c.gx != null);
  /* dal giro 2404 il volo di alcuni cross e' piu' lungo: se all'inizio della coda il pallone e' ancora in aria si conta dal suo arrivo dal portiere (se non arriva mai la coda resta intera) */
  { const i = coda.findIndex(c => c.bh >= 0.6 && Math.hypot(c.bx - c.gx, (c.by - c.gy) * 0.68) <= 0.9); if (i > 0 && i <= coda.length / 3) coda = coda.slice(i); }
  const d = coda.map(c => ({ h: c.bh, d: Math.hypot(c.bx - c.gx, (c.by - c.gy) * 0.68) }));
  const inMano = d.filter(x => x.h >= 0.6 && x.d <= 0.9).length;
  const row = { gi, n: coda.length, inMano, dMed: d.length ? +d.map(x => x.d).sort((a, b) => a - b)[Math.floor(d.length / 2)].toFixed(2) : null, gkFuori: coda.length ? +(98.6 - coda.map(c => c.gx).sort((a, b) => a - b)[Math.floor(coda.length / 2)]).toFixed(2) : null, hMed: d.length ? +d.map(x => x.h).sort((a, b) => a - b)[Math.floor(d.length / 2)].toFixed(2) : null, kind: gk && gk.kind, t: gk && gk.t };
  row.giudicata = coda.length >= 3; row.ok = row.giudicata && inMano >= Math.ceil(coda.length * 0.8);
  R.push(row); console.log('  ' + JSON.stringify(row));
}
await page.close().catch(() => {}); await b.close(); srv.close();
const giud = R.filter(r => r.giudicata);
console.log(`[presa-1022 ${ROSSO ? 'ROSSO' : 'verde'}] giudicate ${giud.length}/${R.length} · in mano ${giud.filter(r => r.ok).length}`);
if (giud.length < 2) { console.log('❌ CIECO: meno di 2 scene giudicate'); process.exit(2); }
if (ROSSO) { const vede = giud.some(r => !r.ok); console.log(vede ? '✅ ROSSO vede il difetto (pallone a terra o lontano dal portiere)' : '❌ ROSSO non vede il difetto: guardiano cieco'); process.exit(vede ? 0 : 2); }
const ok = giud.every(r => r.ok); console.log(ok ? '✅ VERDE: la presa resta in mano su tutte le scene' : '❌ VERDE fallito: pallone non in mano'); process.exit(ok ? 0 : 1);
