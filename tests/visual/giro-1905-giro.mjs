/* [giro 1905] sonda di collaudo: percorre tutte le pagine del ritiro dal percorso vero, foto 384x758 coi corpi accesi per ogni scena. */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, clicca } from './misura-489.mjs';
const OUT = process.env.OUT || '/tmp/rit/'; const TOD = process.env.CPM_TOD || 'day'; const TAG = process.env.TAG || 'p';
const srv = await startServer(); const b = await launchBrowser();
const extra = process.env.W ? JSON.parse(process.env.W) : {};
const { ctx, page, err, ok } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: TOD, ...extra }, { viewport: { width: 384, height: 758 } });
await attendiPronta(page); console.log('aperto', ok);
await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
const visti = [];
for (let k = 0; k < 14; k++) {
  await sleep(+process.env.ATT || 5000);
  const m = await page.evaluate(() => { const d = document.querySelector('[data-cpm=ritiro489]'); return d ? d.getAttribute('data-modo') : null; });
  const sc = await page.evaluate(() => (window.__CPM_R518 || {}).scena || null);
  const tag = await page.evaluate((TUTTI) => { const D = window.__CPM_R481_DBG; if (!D || !D.cam) return null; const T = window.THREE; const cam = D.cam; cam.updateMatrixWorld(true); const out = [];
    for (const u of D.uomini) { if (!u.av.visible) continue; const b = new T.Box3().setFromObject(u.av); let x0 = 9, x1 = -9, y0 = 9, y1 = -9, die = false;
      for (const X of [b.min.x, b.max.x]) for (const Y of [b.min.y, b.max.y]) for (const Z of [b.min.z, b.max.z]) { const v = new T.Vector3(X, Y, Z).project(cam); if (v.z > 1) die = true; x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
      if (die) continue; const h = (y1 - y0) / 2, w = x1 - x0; if (x1 < -1 || x0 > 1 || y1 < -1 || y0 > 1) continue;
      const fuori = (Math.max(0, -1 - x0) + Math.max(0, x1 - 1)) / Math.max(w, 1e-6), fuoriY = (Math.max(0, -1 - y0) + Math.max(0, y1 - 1)) / Math.max(y1 - y0, 1e-6);
      if (TUTTI ? h > 0.12 : (h > 0.22 && (fuori > 0.12 || fuoriY > 0.12))) out.push({ h: +h.toFixed(2), fx: +fuori.toFixed(2), fy: +fuoriY.toFixed(2), slot: u.o && u.o.slot }); }
    return out; }, !!process.env.TUTTI);
  const f = `${OUT}${TAG}-${TOD}-${k}-${m || 'x'}-${sc || 'x'}.png`; await page.screenshot({ path: f }); visti.push(`${k}:${m}/${sc}` + (tag && tag.length ? ' TAGLIATI ' + JSON.stringify(tag) : ''));
  if (!(await clicca(page, '^Avanti'))) { console.log('fine pagine'); break; }
}
console.log(visti.join(' '), 'errori', err.slice(0, 3));
await ctx.close(); await b.close(); srv.close();
