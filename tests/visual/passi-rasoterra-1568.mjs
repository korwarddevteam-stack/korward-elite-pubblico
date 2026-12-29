// [giro 1568 PO-1795] «Il passaggio corto va rasoterra»: nella costruzione (uno-due, triangolo, appoggio) ogni passaggio o restituzione
// aveva la stessa gobba di 1,0 u (pallone a 1,22 u, all'altezza del petto) anche a 8-12 u. Misura: per ogni beat pass/give, quota
// massima del pallone disegnato e strada fatta. Verde: almeno 5 passaggi corti (<12 u di strada; la gobba del gioco si decide sulla lunghezza del piano, che puo' superare la strada) giudicati, nessuno sopra 0,5 u.
// Rosso (CPM_ROSSO=1 → __CPM_NO_G1568): almeno meta' dei passaggi corti sopra 0,5 u.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', GI = (process.env.CPM_GI || '25:1,148:1,164:1,165:1').split(',').map(x => x.split(':').map(Number)); // [giro 3680] azioni RIUSCITE con appoggio o scambio (censimento di 119 azioni): su quelle di prima la costruzione non ha piu' passaggi corti e il controllo non giudicava
const srv = await startServer(); const b = await launchBrowser();
const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p);
await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_REC = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; if (r) window.__CPM_NO_G1568 = 1; }, ROSSO);
await openMatch(p, srv.address().port); await sleep(800);
const ALT = [];
for (const [gi, az] of GI) {
  await p.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await p.evaluate(() => { window.__CPM_FROZEN = false; });
  let ok = false; for (let w = 0; w < 120; w++) { await sleep(100); if (await p.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') { ok = true; break; } }
  if (!ok) { console.log('scena', gi, 'non arrivata alla scelta'); continue; }
  await sleep(1200); await p.evaluate(() => window.__CPM_REC_DRAIN());
  await p.evaluate(a => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(a); }, az || 0); await sleep(3500);
  const fr = (await p.evaluate(() => window.__CPM_REC_DRAIN())).filter(f => f.tl);
  let cur = null;
  for (const f of fr.concat([{ tk: '__fine', b: [0, 0, 0] }])) {
    if (!cur || f.tk !== cur.k) { if (cur && /^(pass|give)$/.test(cur.k)) ALT.push({ gi, k: cur.k, y: +cur.y.toFixed(2), d: +Math.hypot(cur.b1[0] - cur.b0[0], cur.b1[1] - cur.b0[1]).toFixed(1) }); cur = { k: f.tk, y: 0, b0: f.b, b1: f.b }; }
    cur.y = Math.max(cur.y, f.b[2] || 0); cur.b1 = f.b; }
}
await b.close(); srv.close();
const c = ALT.filter(a => a.d < 12), alti = c.filter(a => a.y > 0.5);
console.log(JSON.stringify(ALT));
console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1568)' : 'verde'}: passaggi corti ${c.length}, sopra 0,5 u ${alti.length}, quota max ${Math.max(0, ...c.map(a => a.y))} u`);
if (c.length < 5) { console.log('NON GIUDICATO: meno di 5 passaggi corti'); process.exit(2); }
const pass = ROSSO ? alti.length * 2 >= c.length : alti.length === 0;
console.log(pass ? 'OK' : 'ROSSO'); process.exit(pass ? 0 : 1);
