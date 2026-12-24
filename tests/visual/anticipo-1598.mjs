// [giro 1598 PO-1825] CHI TI ANTICIPA NON TI PASSA ATTRAVERSO.
// Banco gi47 («Filtrante»), azione 0, esito forzato fallito = passaggio intercettato, corpi accesi, notte.
// Il difensore che intercetta raccoglie il pallone davanti all'eroe e lo conduce verso la sua meta' campo:
// prima della correzione gli passava a ~0,55 u (centro-centro) col pallone fra i piedi dell'eroe.
// Misura: distanza minima eroe <-> portatore avversario (giocatore di campo entro 1,6 u dal pallone) nell'esito.
// Verde: >= 1,6 u e testimone __CPM_G1598 presente. Rosso (__CPM_NO_G1598): <= 0,9 u.
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'night'; });
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1598 = 1; });
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => +window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(() => window.__CPM_FORCE_SIT(47, true)).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 20000 && (await scena()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_RESOLVE(0); }).catch(() => {});
  let min = 99, n = 0; const c0 = await scena(), t0 = Date.now();
  while ((await scena()) - c0 < 4.5 && Date.now() - t0 < 240000) {
    const d = await page.evaluate(() => { try { if (window.__CPM_PHASE() !== 'hl_result') return null; const S = window.__CPM_STATE(), h = S.hero, bl = window.__CPM_BALL(); let m = 99;
      for (const p of S.players || []) { if (p.team !== 'away' || p.gk) continue; if (Math.hypot(p.x - bl.x, (p.y - bl.y) * 0.68) < 1.6) m = Math.min(m, Math.hypot(p.x - h.x, (p.y - h.y) * 0.68)); } return m; } catch (e) { return null; } }).catch(() => null);
    if (d != null && d < 99) { n++; min = Math.min(min, d); } await sleep(40); }
  const tl = await page.evaluate(() => (window.__CPM_TIMELINE ? window.__CPM_TIMELINE().filter(e => e.type === 'ActionResolved').slice(-1)[0] : null)).catch(() => null);
  const g = await page.evaluate(() => window.__CPM_G1598 || null).catch(() => null);
  await page.close(); return { min: +min.toFixed(2), n, key: tl && tl.key, g };
}
const V = await braccio(false), R = await braccio(true);
srv.close(); await b.close();
const okV = V.key === 'intercept' && V.n >= 5 && V.min >= 1.6 && V.g && Object.keys(V.g).length > 0;
const okR = R.key === 'intercept' && R.n >= 5 && R.min <= 0.9;
console.log(`verde: esito ${V.key}, campioni col portatore ${V.n}, distanza minima eroe-portatore ${V.min} u (>= 1,6), testimone ${V.g ? 'si' : 'no'} -> ${okV ? 'OK' : 'ROSSO'}`);
console.log(`rosso __CPM_NO_G1598: esito ${R.key}, campioni ${R.n}, distanza minima ${R.min} u (<= 0,9) -> ${okR ? 'OK' : 'NON SEPARA'}`);
console.log(okV && okR ? 'anticipo-1598: VERDE' : 'anticipo-1598: ROSSO'); process.exit(okV && okR ? 0 : 1);
