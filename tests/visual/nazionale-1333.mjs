/* [giro 1333 · PO-1560] Guardiano «la scheda Nazionale si apre subito in una carriera lunga».
   Carriera alla stagione 12 (fixtures/save-190-s12-ovr93.json), processore x4, prima apertura della scheda Nazionale.
   Due pagine nuove: verde (gioco com'e') e rosso (__CPM_NO_G1333 = la rosa delle punte chiesta coi numeri di maglia).
   Verde se: compito piu' lungo dell'apertura < 400 ms, testo della scheda identico al rosso (stessi rivali, stessi club),
   e il rosso >= 700 ms (prova che il banco vede il difetto). Misurato al giro: verde 180 ms, rosso 1.149 ms.
   CPM_ROSSO1333=1 gira il braccio rosso come se fosse il verde e deve uscire rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const ROSSO = !!process.env.CPM_ROSSO1333;
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
const b = await launchBrowser();
async function braccio(flag) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(({ s, f }) => { localStorage.setItem('cpm-v3', s); if (f) window.__CPM_NO_G1333 = 1; window.__LT = [];
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__LT.push([e.startTime, e.duration]); }).observe({ type: 'longtask' }); } catch (e) {} }, { s: SAVE, f: flag });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 });
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.goTab, null, { timeout: 90000 }); await sleep(8000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const quiet = async () => { for (let k = 0; k < 60; k++) { const n = await page.evaluate(() => window.__LT.length); await sleep(1200); if ((await page.evaluate(() => window.__LT.length)) === n) return; } };
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await quiet();
  const t0 = await page.evaluate(() => { const a = performance.now(); window.__CPM_CAREER.goTab('nazionale'); return a; });
  await quiet();
  const r = await page.evaluate(t0 => { const L = window.__LT.filter(x => x[0] >= t0 - 5); return { max: L.length ? Math.round(Math.max(...L.map(x => x[1]))) : 0, testo: (document.body.innerText || '').replace(/\s+/g, ' ') }; }, t0);
  await ctx.close(); return r;
}
const V = await braccio(ROSSO), R = await braccio(true);
await b.close(); srv.close();
const uguale = V.testo === R.testo, ok = V.max < 400 && R.max >= 700 && uguale;
console.log(`nazionale-1333${ROSSO ? ' [braccio rosso]' : ''}: apertura verde ${V.max} ms (tetto 400) · rosso ${R.max} ms (almeno 700) · testo uguale ${uguale} (${V.testo.length} car.)`);
console.log(ok ? '✅ VERDE' : '❌ ROSSO'); process.exit(ok ? 0 : 1);
