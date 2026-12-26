#!/usr/bin/env node
/* [giro 1596 PO-1823 · Antonio 23/12 «le chiusure dei difensori sembrano irreali e sbilenche»] GUARDIANO «il muro si fa dove sta il difensore».
   Sul tiro o cross dell'eroe murato il difensore del muro (_src598 «muro») scivolava a terra per 8-10 u: partiva lontano dal punto del muro,
   arretrava disteso quando il piede della clip passava il pallone, e dopo il contatto la guida 7.999.10 lo portava ancora sul punto del muro
   (banco gi50 cross murato: 9,8 u di strada nella clip; partita vera seme 142 giorno Difensore h06: parte a 8,3 u e non arriva). Corpi, teatro e
   costruzione accesi, pagina nuova per braccio, esito forzato «blocked». Testimone __CPM_SCIV381 (corpi in clip di contrasto: clip, peso, radice,
   sorgente). Misura in tempo di scena sul corpo del muro: strada della radice nella clip e strada all'indietro (contro la direzione della scivolata).
   Verde: gi50 strada <= 8 u, coda <= 3 u, indietro <= 0,4 u, testimone __CPM_G1596B scattato; gi0 strada <= 4 u. Rosso (__CPM_NO_G1596 + __CPM_NO_G1596B + __CPM_NO_G2128):
   gi50 strada >= 8 u e coda >= 4,5 u.
   [giro 3031] la «strada» comprende la rincorsa in piedi all'inizio della clip (5,3 u in 0,55 s: nel filmato corre, poi si butta), che dipende da quanto parte lontano il difensore:
   la soglia 5,5 bocciava una chiusura giusta (7,4 u). Il difetto del 1596 e' il corpo trascinato A TERRA dopo il contatto: lo misura la «coda», la strada da 0,55 s in poi. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(gi, flags) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; for (const x of f) window[x] = 1; }, flags);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 15000 && (await scena()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'blocked'; }).catch(() => {});
  await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {});
  const c0 = await scena(); const R = [];
  while (true) { const o = await page.evaluate(() => { const V = window.__CPM_SCIV381 ? window.__CPM_SCIV381() : null; const c = V && V.corpi ? V.corpi.find(x => !x.eroe && (x.src === 'muro' || (Array.isArray(x.src) && x.src[0] === 'muro'))) : null;
      return { t: window.__CPM_SCENET || 0, c: c ? [c.rx, c.rz] : null }; }).catch(() => null);
    if (o) { R.push(o); if (o.t - c0 >= 5) break; } await sleep(30); }
  const g96b = await page.evaluate(() => (window.__CPM_G1596B || []).length).catch(() => 0);
  await page.close().catch(() => {});
  const P = R.filter(o => o.c).map(o => o.c);
  let strada = 0, indietro = 0, coda = 0; const PT = R.filter(o => o.c).map(o => o.t);
  if (P.length > 1) { let far = P[0], fd = 0; for (const q of P) { const d = Math.hypot(q[0] - P[0][0], q[1] - P[0][1]); if (d > fd) { fd = d; far = q; } }
    const dl = fd || 1, ex = (far[0] - P[0][0]) / dl, ez = (far[1] - P[0][1]) / dl;
    for (let j = 1; j < P.length; j++) { const dx = P[j][0] - P[j - 1][0], dz = P[j][1] - P[j - 1][1]; strada += Math.hypot(dx, dz); if (PT[j] - PT[0] > 0.55) coda += Math.hypot(dx, dz); const a = dx * ex + dz * ez; if (a < 0) indietro -= a; } }
  const r = { gi, strada: +strada.toFixed(2), coda: +coda.toFixed(2), indietro: +indietro.toFixed(2), campioniMuro: P.length, campioni: R.length, g96b };
  console.log(`  ${flags.length ? 'rosso' : 'verde'} gi${gi}: ${JSON.stringify(r)}`); return r;
}
const V50 = await braccio(50, []), V0 = await braccio(0, []), R50 = await braccio(50, ['__CPM_NO_G1596', '__CPM_NO_G1596B', '__CPM_NO_G2128']);
await b.close(); srv.close();
const okV = V50.campioniMuro >= 8 && V50.strada <= 8 && V50.coda <= 3 && V50.indietro <= 0.4 && V50.g96b >= 1 && V0.campioniMuro >= 8 && V0.strada <= 4;
const okR = R50.campioniMuro >= 8 && R50.strada >= 8 && R50.coda >= 4.5;
console.log(okV && okR ? 'MURO-1596 VERDE' : `MURO-1596 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
