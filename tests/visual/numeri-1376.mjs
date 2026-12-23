#!/usr/bin/env node
/* [giro 1376 · PO-1603] GUARDIANO numeri-1376 — il riepilogo della corsa («Vai al prossimo momento», giro 1243) scrive i cambi di
   fiducia, forma e valore come numeri interi. Treno grande 22/12 (foto di gioca-188): «Fiducia del mister +15.299999999999997».
   Chiama riepilogoCorsa1243 nella pagina vera con una fiducia che cresce a decimali (60,2 -> 75,5) e una forma 70,4 -> 79,1.
   Verde: ogni cambio e' intero. Rosso window.__CPM_NO_G1376 (com'era): almeno un cambio coi decimali. Esce 0 solo se entrambi tornano. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 120)));
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1376 = 1; });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof window.riepilogoCorsa1243 === 'function', null, { timeout: 90000 });
  const r = await page.evaluate(() => {
    const f = { form: 70.4, trust: 60.2, ovr: 80, club: 'x', s: 1, pts: {}, pos: -1 };
    const p = { season: 1, club: { id: 'x' }, standings: [], form: 79.1, coachTrust: 75.5, ovr: 83 };
    const R = window.riepilogoCorsa1243(f, p, [{ season: 1, week: 3, won: true, goals: 1, assists: 0, rating: 7 }]);
    return (R && R.tu && R.tu.cambi) || null; });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const intero = c => Array.isArray(c) && c.length >= 2 && c.every(x => Number.isInteger(x.d));
const okV = intero(V.r) && !V.err.length, okR = Array.isArray(R.r) && R.r.some(x => !Number.isInteger(x.d));
console.log(`  verde: cambi ${JSON.stringify(V.r)} · errori ${V.err.length} → ${okV ? 'interi' : 'NO'}`);
console.log(`  rosso __CPM_NO_G1376: cambi ${JSON.stringify(R.r)} → ${okR ? 'decimali (il rosso vede)' : 'NON vede'}`);
console.log(okV && okR ? '✅ numeri-1376 VERDE' : '❌ numeri-1376 ROSSO'); process.exit(okV && okR ? 0 : 1);
