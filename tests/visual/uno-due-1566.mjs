// [giro 1566 PO-1793] «Il passaggio dell'uno-due va a un uomo»: nella costruzione (combinazione, triangolo, appoggio e
// scarico) ogni volo di passaggio o restituzione deve finire ai piedi di un corpo (eroe o compagno), mai nel vuoto.
// Misura: alla fine di ogni beat pass/give/through, distanza fra il pallone disegnato e il corpo di casa piu' vicino.
// Verde: almeno 3 voli giudicati, nessuno oltre 2,5 u. Rosso (CPM_ROSSO=1 → __CPM_NO_G1566): almeno 2 voli oltre 2,5 u.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
// [giro 3263] il 3254 fa calciare subito chi ha gia' il pallone ai piedi: la costruzione qui misurata non si gioca quasi piu', quindi le prove girano col 3254 spento.
const ROSSO = process.env.CPM_ROSSO === '1';
const GI = (process.env.CPM_GI || '24,27,79,118').split(',').map(Number);
const srv = await startServer(); const b = await launchBrowser();
const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p);
await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_REC = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_NO_G3254 = 1; if (r) window.__CPM_NO_G1566 = 1; }, ROSSO);
await openMatch(p, srv.address().port); await sleep(800);
const out = [];
for (const gi of GI) {
  await p.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await p.evaluate(() => { window.__CPM_FROZEN = false; });
  let ok = false; for (let w = 0; w < 120; w++) { await sleep(100); if (await p.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') { ok = true; break; } }
  if (!ok) { console.log('scena', gi, 'non arrivata alla scelta'); continue; }
  await sleep(1200); await p.evaluate(() => window.__CPM_REC_DRAIN());
  const home = await p.evaluate(() => (window.__CPM_STATE().players || []).map(q => q.team === 'home' && !q.gk));
  await p.evaluate(() => window.__CPM_RESOLVE(0)); await sleep(7000);
  const fr = (await p.evaluate(() => window.__CPM_REC_DRAIN())).filter(f => f.tl);
  for (let i = 1; i < fr.length; i++) { const a = fr[i - 1], c = fr[i];
    if (/^(pass|give|through)$/.test(a.tk || '') && c.tk !== a.tk) {
      const bx = a.b[0], bz = a.b[1]; let dm = Math.hypot(a.h[0] - bx, a.h[1] - bz);
      (a.p || []).forEach((q, k) => { if (!home[k] || !q) return; dm = Math.min(dm, Math.hypot(q[0] - bx, q[1] - bz)); });
      out.push({ gi, fine: a.tk, poi: c.tk, dist: +dm.toFixed(1) });
    } }
}
await b.close(); srv.close();
const lont = out.filter(o => o.dist > 2.5);
console.log(JSON.stringify(out));
console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1566)' : 'verde'}: voli ${out.length}, finiti lontano da ogni corpo (>2,5 u) ${lont.length}, max ${Math.max(0, ...out.map(o => o.dist))} u`);
if (out.length < 3) { console.log('NON GIUDICATO: meno di 3 voli'); process.exit(2); }
const pass = ROSSO ? lont.length >= 2 : lont.length === 0;
console.log(pass ? 'OK' : 'ROSSO'); process.exit(pass ? 0 : 1);
