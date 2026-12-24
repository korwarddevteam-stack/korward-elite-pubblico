// [giro 1692 PO-1919] CHI TI HA SALTATO NON SI PIANTA AL LIMITE DELL'AREA.
// Banco, corpi accesi, notte: gi135 «Sprint per coprire lo spazio» (azione 1) perso. L'attaccante ti supera e arriva al limite della
// nostra area: la regola del pezzo 12 (vincitore-2112) lo ferma li', e prima restava fermo col pallone al piede per 2 s a 2,4 u da te.
// Ora porta palla di lato lungo la linea dell'area, mai dentro, al piu' 5 u, poi si ferma.
// Misura: quanto si sposta di lato (y logico) il pallone da 1,9 s di scena dopo la scelta (il pallone e' gia' al piede del vincitore) alla fine dell'esito, e quanto entra nell'area (x logico minimo nello stesso tratto; pallone del 3D, __CPM_BALL).
// Verde: spostamento >= 5 (logico), x minimo non piu' di 1 sotto quello di partenza (non entra di piu' verso la porta), testimone __CPM_G1692 e __CPM_VIN2112.fermo = 1.
// Rosso (__CPM_NO_G1692): spostamento < 2.
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night'; });
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1692 = 1; });
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const st = () => page.evaluate(() => +window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(() => window.__CPM_FORCE_SIT(135, true)).catch(() => {});
  { const s0 = await st(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await st()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(1); }).catch(() => {});
  const c0 = await st(), t0 = Date.now(); let x0 = null, y0 = null, ymin = 1e9, ymax = -1e9, xmin = 1e9;
  while ((await st()) - c0 < 5.5 && Date.now() - t0 < 240000) {
    const o = await page.evaluate(() => { const B = window.__CPM_BALL(); return { t: +window.__CPM_SCENET || 0, x: B.x, y: B.y, ph: window.__CPM_PHASE && window.__CPM_PHASE() }; }).catch(() => null);
    if (o && o.ph === 'hl_result') { if (process.env.DBG) console.log((o.t - c0).toFixed(2), o.x, o.y); if (o.t - c0 >= 1.9) { xmin = Math.min(xmin, o.x); if (x0 == null) x0 = o.x; if (y0 == null) y0 = o.y; ymin = Math.min(ymin, o.y); ymax = Math.max(ymax, o.y); } }
    await sleep(80); }
  const W = await page.evaluate(() => ({ g: window.__CPM_G1692 || null, v: window.__CPM_VIN2112 || null, tl: window.__CPM_TIMELINE ? (window.__CPM_TIMELINE().filter(e => e.type === 'ActionResolved').slice(-1)[0] || {}) : {} })).catch(() => ({}));
  await page.close();
  return { lato: ymax > -1e9 ? +(ymax - ymin).toFixed(1) : null, xmin: +xmin.toFixed(1), x0: x0 == null ? null : +x0.toFixed(1), g: W.g, fermo: W.v && W.v.fermo, key: W.tl && W.tl.key };
}
const V = await braccio(false), R = await braccio(true);
const okV = V.lato != null && V.lato >= 5 && V.x0 != null && V.xmin >= V.x0 - 1 && V.g && V.fermo === 1, okR = R.lato != null && R.lato < 2;
console.log(`verde: esito ${V.key} · di lato ${V.lato} · x minimo ${V.xmin} (partenza ${V.x0}) · testimone ${V.g ? 'si' : 'no'} · fermo alla fine ${V.fermo} -> ${okV ? 'OK' : 'ROSSO'}`);
console.log(`rosso: esito ${R.key} · di lato ${R.lato} · x minimo ${R.xmin} -> ${okR ? 'OK' : 'NON SEPARA'}`);
srv.close(); await b.close();
console.log(okV && okR ? 'lato-1692: VERDE' : 'lato-1692: ROSSO'); process.exit(okV && okR ? 0 : 1);
