// Sonda giro 2249/2250: striscia del possesso nei primi minuti + energia (nrg) alla fine di ogni scena, in partita vera accelerata.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const p = await ctx.newPage(); await installCdnRoutes(p);
await p.addInitScript(() => { window.__CPM_GLB = false; localStorage.setItem('cpm-match-speed', '2'); });
await openMatch(p, srv.address().port); await sleep(800);
const t0 = Date.now(), visti = [];
while (Date.now() - t0 < 200000) {
  const r = await p.evaluate(() => { const s = document.querySelector('[data-cpm="striscia918"]'); return { min: window.__CPM_CLOCK && window.__CPM_CLOCK(), fase: window.__CPM_PHASE && window.__CPM_PHASE(), st: s ? s.innerText.replace(/\s+/g, ' ').slice(0, 120) : null }; }).catch(() => ({}));
  if (r.min != null && (!visti.length || visti[visti.length - 1].min !== r.min)) { visti.push(r); }
  if (r.min >= 12) break; await sleep(700);
}
console.log(visti.filter(v => v.min <= 12).map(v => v.min + "' " + v.fase + ' | ' + v.st).join('\n'));
await b.close(); srv.close();
