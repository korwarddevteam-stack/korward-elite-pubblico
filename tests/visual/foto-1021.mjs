/* [giro 1021] sonda fotografica del tabellone del sorteggio (solo collaudo): CPM_T="1,3,5,8" secondi di scena, CPM_FORMA girone|coppia, CPM_DIR, CPM_W/CPM_H */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const DIR = process.env.CPM_DIR || 'out/g1021/'; fs.mkdirSync(DIR, { recursive: true });
const FORMA = process.env.CPM_FORMA || 'girone';
const TT = (process.env.CPM_T || (FORMA === 'coppia' ? '1,2.6,4.5' : '1,3.4,5.3,8')).split(',').map(Number), VW = +(process.env.CPM_W || 412), VH = +(process.env.CPM_H || 915);
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2 }), page = await ctx.newPage();
await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
await page.addInitScript(() => { localStorage.setItem('cpm-intro-seen', '1'); });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => typeof window.__CPM_APRI1021 === 'function', null, { timeout: 90000 });
await page.evaluate(f => { const C = CLUBS.filter(c => !c.isU18); const noi = C.find(c => c.lg === 'Lega A') || C[0];
  const alt = C.filter(c => c.lg !== noi.lg && c.p >= 80).slice(0, 3);
  window.__CPM_FERMA1021 = 0; window.__CPM_APRI1021(f === 'coppia' ? { forma: 'coppia', club: noi, avv: [C.find(c => c.lg === noi.lg && c.id !== noi.id)], turno: 'Quarti di Finale' } : { forma: 'girone', club: noi, avv: alt, comp: 'UCL' }); }, FORMA);
for (const t of TT) { await page.evaluate(x => { window.__CPM_FERMA1021 = x; }, t);
  await page.waitForFunction(x => window.__CPM_G1021 && window.__CPM_G1021.tScena >= x - 0.01, t, { timeout: 120000 }); await sleep(1500);
  await page.screenshot({ path: DIR + `${FORMA}-${String(t).replace('.', '_')}s.jpg`, type: 'jpeg', quality: 82 }); }
console.log(JSON.stringify({ errs, G: await page.evaluate(() => { const G = window.__CPM_G1021; return { stemmi: G.stemmi, attesi: G.stemmiAttesi, riv: G.rivelate, errore: G.errore, nomi: G.nomi, q: G.quadro.slice(-2) }; }) }));
await browser.close(); srv.close();
