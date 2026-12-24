// [giro 1567 PO-1794] «Il passaggio d'apertura arriva all'eroe anche su un telefono lento». A CPU x6 con l'introduzione vera
// (2,5 s) la consegna 7.383 veniva annullata dalla pulizia dell'effetto (l'eroe si muoveva nei 520 ms prima del passaggio) e la
// scelta si apriva col pallone ai piedi del compagno, 20-25 u dall'eroe. Misura: distanza pallone-eroe al primo campione in
// hl_choose. Verde: ogni scena <= 4 u. Rosso (CPM_ROSSO=1 → __CPM_NO_G1567): almeno una scena oltre 10 u.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', GI = (process.env.CPM_GI || '79,84').split(',').map(Number);
if (!process.env.CPM_CPU_LENTO) process.env.CPM_CPU_LENTO = '6';
const srv = await startServer(); const b = await launchBrowser();
const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p);
await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_REC = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 2500; if (r) window.__CPM_NO_G1567 = 1; }, ROSSO);
await openMatch(p, srv.address().port); await sleep(800);
const out = [];
for (const gi of GI) {
  await p.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await p.evaluate(() => { window.__CPM_FROZEN = false; });
  let d = null;
  for (let i = 0; i < 300; i++) { await sleep(100);
    const s = await p.evaluate(() => { const s = window.__CPM_STATE(); return { ph: window.__CPM_PHASE(), b: s.ball, h: s.hero }; });
    if (s.ph === 'hl_choose') { d = +Math.hypot(s.b.x - s.h.x, s.b.y - s.h.y).toFixed(1); break; } }
  out.push({ gi, d }); console.log('scena', gi, d == null ? 'scelta non arrivata' : `pallone-eroe all'apertura della scelta ${d} u`);
  await p.evaluate(() => window.__CPM_RESOLVE(0)); await sleep(2500);
}
await b.close(); srv.close();
const giud = out.filter(o => o.d != null);
console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1567)' : 'verde'} · CPU x${process.env.CPM_CPU_LENTO}: ${JSON.stringify(out)}`);
if (giud.length < GI.length) { console.log('NON GIUDICATO'); process.exit(2); }
const pass = ROSSO ? giud.some(o => o.d > 10) : giud.every(o => o.d <= 4);
console.log(pass ? 'OK' : 'ROSSO'); process.exit(pass ? 0 : 1);
