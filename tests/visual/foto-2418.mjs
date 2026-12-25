// Giro 2418: foto a 384x758 del titolo PIU' LUNGO (variante piu' lunga + contesto piu' lungo) in hl_choose.
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const srv = await startServer(); const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
const p = await ctx.newPage(); await installCdnRoutes(p); p.on('pageerror', e => console.log('ERR', String(e).slice(0, 150)));
await p.addInitScript(() => { window.__CPM_GLB = false; });
await openMatch(p, srv.address().port); await sleep(800);
const lungo = await p.evaluate(() => { let best = ''; for (const k of Object.keys(TITOLI_TV2418)) for (let m = 0; m < 120; m++) for (const cx of [{ opp10: true, derby: true }, { opp10: true, final: true }, { derby: true }]) { const t = titoloMomento2418('Stop e tiro', k === '_' ? 'nessuno' : k, -2, 92, cx); const isNo = (k === '_' ? 0 : 0); if (t.length > best.length) best = t; } return best; });
console.log('piu lungo:', lungo, lungo.length);
await p.evaluate(t => { window.titoloMomento2418 = () => t; }, lungo);
for (const [nome, gi] of [['giocate', 0], ['altra', 5]]) {
  await p.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
  for (let k = 0; k < 100; k++) { if ((await p.evaluate(() => window.__CPM_PHASE())) === 'hl_choose') break; await sleep(100); }
  await sleep(700);
  const r = await p.evaluate(() => { const e = document.querySelector('[data-cpm="titolo-hl-v2"]') || document.querySelector('[data-cpm="titolo-mossa"]'); if (!e) return null; const R = e.getBoundingClientRect(); return { t: e.textContent, w: Math.round(R.width), h: Math.round(R.height), sh: e.scrollHeight, ch: e.clientHeight, sw: document.documentElement.scrollWidth, iw: innerWidth }; });
  console.log(nome, JSON.stringify(r));
  await p.screenshot({ path: `/mnt/project-files/giri/giro2418/titolo-lungo-384-${nome}.png` });
}
await b.close(); srv.close();
