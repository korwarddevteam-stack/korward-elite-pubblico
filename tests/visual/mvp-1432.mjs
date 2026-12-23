/* [giro 1432 · PO-1659] Profilo, Corsa ai premi: «🏅 MVP Stagione» leggibile sul fondo scuro (contrasto >= 4,5; prima 2,1).
   360x640 al 130%. Verde + rosso (CPM_ROSSO=1 → __CPM_NO_G1432). */
import { startServer, launchBrowser, installCdnRoutes, sleep, SAVE, INIT, entraInCarriera } from './c178-graf-lib.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const errori = [];
const page = await b.newPage({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true });
await installCdnRoutes(page); await page.addInitScript(INIT, { seme: 4242, tema: 'scuro', rossi: [], save: SAVE });
await page.addInitScript(r => { if (r) window.__CPM_NO_G1432 = 1; }, ROSSO);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 });
await entraInCarriera(page, errori); await sleep(800);
await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('profile'); }); await sleep(1200);
for (let k = 0; k < 3; k++) { await page.evaluate(() => { for (const x of document.querySelectorAll('[aria-expanded="false"]')) { if (!x.closest('nav')) try { x.click(); } catch (e) {} } }); await sleep(500); }
const c = await page.evaluate(() => { const e = document.querySelector('[data-cpm="mvp1432"]'); if (!e) return null;
  const lum = c => { const m = c.match(/[\d.]+/g); const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return { L: .2126 * f(+m[0]) + .7152 * f(+m[1]) + .0722 * f(+m[2]), a: m[3] !== undefined ? +m[3] : 1 }; };
  let bg = null; for (let x = e; x; x = x.parentElement) { const l = lum(getComputedStyle(x).backgroundColor); if (l.a > 0.9) { bg = l; break; } }
  const fg = lum(getComputedStyle(e).color); return +(((Math.max(fg.L, bg.L) + .05) / (Math.min(fg.L, bg.L) + .05)).toFixed(2)); });
await b.close(); srv.close();
const ok = c != null && c >= 4.5;
console.log(`«MVP Stagione»: contrasto ${c} → ${ok ? 'ok' : 'NO'}`); console.log(`[${ROSSO ? 'rosso' : 'verde'}] mvp-1432: ${ok ? 'VERDE' : 'ROSSO'}`);
process.exit(ROSSO ? (ok ? 1 : 0) : (ok ? 0 : 1));
