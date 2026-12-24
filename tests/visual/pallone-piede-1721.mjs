// [giro 1721 PO-1948] «Nel dribbling il pallone sta al piede anche se la scena e' aerea». Nelle scene col pallone «aereo»
// (cross di prima su palla che scende) la costruzione col dribbling dell'eroe teneva il pallone alla quota del contatto:
// su 18 cross 4 scene (gi42 rabona, 50, 89, 91 «Cross sul primo palo»: 16 fotogrammi a 1,7-2,0 u e a 0,1-0,4 u dall'eroe, poi uno scatto in su di 1,2 u nel caricamento).
// (gi83 non conta: li' il pallone della rimessa arriva al petto dell'eroe, ed e' giusto.)
// Misura per fotogramma (__CPM_REC): in hl_result, prima del contatto, fotogrammi col pallone sopra 1,0 u entro 1,5 u dall'eroe
// in un tratto di dribbling, e salti in su oltre 0,8 u fra due fotogrammi. Verde: 0 e 0. Rosso (CPM_ROSSO=1 → __CPM_NO_G1721): almeno 6 alti.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', CASI = (process.env.CPM_CASI || '42:1;50:2;89:2;91:0').split(';').map(c => c.split(':').map(Number));
const srv = await startServer(); const b = await launchBrowser();
const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p);
await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_REC = 1; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_INTRO_MS = 2500; if (r) window.__CPM_NO_G1721 = 1; }, ROSSO);
await openMatch(p, srv.address().port); await sleep(800);
const R = [];
for (const [gi, az] of CASI) {
  await p.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await p.evaluate(() => { window.__CPM_FROZEN = false; });
  let ok = false; for (let i = 0; i < 150; i++) { await sleep(100); if (await p.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') { ok = true; break; } }
  if (!ok) { console.log('scena', gi, 'non arrivata alla scelta'); continue; }
  await sleep(500); await p.evaluate(() => window.__CPM_REC_DRAIN()); await p.evaluate(a => window.__CPM_RESOLVE(a), az); await sleep(4500);
  const fr = (await p.evaluate(() => window.__CPM_REC_DRAIN())).filter(f => f.ph === 'hl_result');
  let drb = 0, alti = 0, salti = 0, prima = true;
  for (let i = 0; i < fr.length; i++) { const f = fr[i]; if (f.at != null && f.at >= 0) prima = false; if (!prima) break;
    const d = Math.hypot(f.b[0] - f.h[0], f.b[1] - f.h[1]);
    if (f.tl && f.tk === 'dribble') { drb++; if (f.b[2] > 1.0 && d < 1.5) alti++; }
    if (i > 0 && f.b[2] - fr[i - 1].b[2] > 0.8) salti++; }
  R.push({ gi, az, fot: fr.length, drb, alti, salti });
  await sleep(1500);
}
await b.close(); srv.close();
console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1721)' : 'verde'}: ${JSON.stringify(R)}`);
const drb = R.reduce((a, r) => a + r.drb, 0), alti = R.reduce((a, r) => a + r.alti, 0), salti = R.reduce((a, r) => a + r.salti, 0);
if (drb < 6) { console.log(`NON GIUDICATO: ${drb} fotogrammi di dribbling`); process.exit(2); }
const pass = ROSSO ? alti >= 6 : (alti === 0 && salti === 0);
console.log(`dribbling ${drb} fotogrammi · pallone alto vicino all'eroe ${alti} · salti in su ${salti}`); console.log(pass ? 'OK' : 'ROSSO'); process.exit(pass ? 0 : 1);
