/* [giro 1020] sonda fotografica del pullman (solo collaudo): CPM_T="1,3,5,7" secondi di scena, CPM_DIR cartella, CPM_W/CPM_H viewport */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const DIR = process.env.CPM_DIR || 'out/g1020/'; fs.mkdirSync(DIR, { recursive: true });
const TT = (process.env.CPM_T || '1,3,5.2,7.5').split(',').map(Number), VW = +(process.env.CPM_W || 412), VH = +(process.env.CPM_H || 915);
const PROPS = { club: { id: 'parm', n: 'FC Parmense', a: 'PAR', c: '#1d4ed8', c2: '#f8fafc' }, opp: { id: 'tor', n: 'Torino Granata', a: 'TOR', c: '#7f1d1d', c2: '#f8fafc' }, stadio: 'Stadio Olimpico Granata' };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2 }), page = await ctx.newPage();
await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
await page.addInitScript(() => { localStorage.setItem('cpm-intro-seen', '1'); window.__CPM_GLB = true; });
for (const f of (process.env.CPM_FLAGS || '').split(',').filter(Boolean)) await page.addInitScript(k => { window[k] = true; }, f);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => typeof window.__CPM_APRI1020 === 'function', null, { timeout: 90000 });
await page.evaluate(p => { window.__CPM_FERMA1020 = 0; window.__CPM_APRI1020(p); }, PROPS);
await page.waitForFunction(() => { const G = window.__CPM_G1020; return G && (!G.gente2535 || G.gente2535.pronti); }, null, { timeout: 60000 }).catch(() => {});
for (const t of TT) { await page.evaluate(x => { window.__CPM_FERMA1020 = x; }, t);
  await page.waitForFunction(x => window.__CPM_G1020 && window.__CPM_G1020.tScena >= x - 0.01, t, { timeout: 120000 }); await sleep(1500);
  await page.screenshot({ path: DIR + `pullman-${String(t).replace('.', '_')}s.jpg`, type: 'jpeg', quality: 80 }); }
console.log(JSON.stringify({ errs, G: await page.evaluate(() => { const G = window.__CPM_G1020; return { tifosi: G.tifosi, errore: G.errore, gente: G.gente2535 && { n: G.gente2535.n, visti: G.gente2535.visti, e: G.gente2535.errore }, q: G.quadro.slice(-3), ins: G.insQ }; }) }));
await browser.close(); srv.close();
