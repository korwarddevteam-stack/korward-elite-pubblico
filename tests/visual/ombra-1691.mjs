// [giro 1691 PO-1918] IL PALLONE IN VOLO NON LASCIA UN QUADRATINO NERO SUL PRATO.
// Banco, corpi accesi, notte, vista da telefono (mappa delle ombre a 512): gi33 «Blocca con il corpo», esito perso (il tiro passa e si
// alza). Mentre il pallone e' in volo (quota >= 0,4) si fotografa la tela e si legge la luminosita' nel punto in cui cadrebbe la sua ombra
// sul prato vicino al pallone (__CPM_PALLA1691, solo banco: il punto sotto il pallone) contro la mediana di quel cerchio.
// La lettura la fa il gioco stesso sotto il banco: disegna quel fotogramma e legge i pixel nello stesso istante (la foto della
// sonda arriva qualche fotogramma dopo, col pallone gia' altrove).
// Verde: il pallone non proietta nella mappa del sole (__CPM_G1691.ombra false) e il punto e' chiaro come il prato (rapporto >= 0,6 nella
// mediana dei fotogrammi in volo). Rosso (__CPM_NO_G1691): il pallone proietta e il punto e' scuro (rapporto <= 0,45; misurato verde 0,79 · rosso 0,26): il quadratino.
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night'; });
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1691 = 1; });
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const st = () => page.evaluate(() => +window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(() => window.__CPM_FORCE_SIT(33, true)).catch(() => {});
  { const s0 = await st(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await st()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(0); }).catch(() => {});
  const R = []; const c0 = await st(), t0 = Date.now();
  while ((await st()) - c0 < 3 && Date.now() - t0 < 240000) {
    const p = await page.evaluate(() => window.__CPM_PALLA1691 ? window.__CPM_PALLA1691() : null).catch(() => null);
    if (p && p.dentro && p.h >= 0.4) R.push(p.rap); await sleep(30);
  }
  const g = await page.evaluate(() => window.__CPM_G1691 || null).catch(() => null); await page.close();
  R.sort((x, y) => x - y); return { n: R.length, med: R.length ? R[R.length >> 1] : null, g, tutti: R.join(" ") };
}
const V = await braccio(false), Rr = await braccio(true);
const okV = V.n >= 3 && V.g && V.g.ombra === false && V.med >= 0.6, okR = Rr.n >= 3 && Rr.g && Rr.g.ombra === true && Rr.med <= 0.45;
console.log(`verde: ombra nella mappa ${V.g && V.g.ombra} · fotogrammi in volo ${V.n} · rapporto mediano ${V.med} [${V.tutti}] -> ${okV ? 'OK' : 'ROSSO'}`);
console.log(`rosso: ombra nella mappa ${Rr.g && Rr.g.ombra} · fotogrammi in volo ${Rr.n} · rapporto mediano ${Rr.med} [${Rr.tutti}] -> ${okR ? 'OK' : 'NON SEPARA'}`);
srv.close(); await b.close();
console.log(okV && okR ? 'ombra-1691: VERDE' : 'ombra-1691: ROSSO'); process.exit(okV && okR ? 0 : 1);
