#!/usr/bin/env node
/* [giro 1108] sonda fotografica: reparto pediatrico e scuola calcio col bambino vero, telefono 412x915. CPM_ROSSO=1 = corpo di prima. Foto in out/bimbo-1108/. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const ROSSO = process.env.CPM_ROSSO === '1';
const CASI = [['wi_ospedale', 'ospedale'], ['wi_giovani_accademia', 'scuola']];
const src = fs.readFileSync(new URL('./bimbi-1095-g.mjs', import.meta.url), 'utf8');
const SAVE = eval('(' + src.slice(src.indexOf('const SAVE = ') + 13, src.indexOf('} };', src.indexOf('const SAVE = ')) + 3) + ')');
const W = Object.assign({ __CPM_GLB: true, __CPM_IMPEGNI863: 1, __CPM_TIENI1095: 1, __CPM_G1234W: 1 }, ROSSO ? { __CPM_NO_G1108: true } : {});
fs.mkdirSync(new URL('./out/bimbo-1108/', import.meta.url), { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
await Promise.all(CASI.map(async ([id, tipo]) => {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); page.on('pageerror', e => console.log(tipo, 'ERR', String(e.message).slice(0, 200)));
  await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: SAVE, w: W });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 150000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 120000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 90000 });
  await page.evaluate(i => window.__CPM_CAREER.apriImpulso(i), id); await sleep(1500);
  await page.evaluate(() => { const c = [...document.querySelectorAll('button')].find(x => x.offsetParent && /Firmo|Ci vado con|Vado —|Lo pago io/.test(x.textContent || '')); if (c) c.click(); });
  const t0 = Date.now(); await page.waitForFunction(() => window.__CPM_IMP863 && window.__CPM_IMP863.pronta, null, { timeout: 150000 }); const tp = Date.now() - t0;
  await sleep(8000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('HeapProfiler.collectGarbage'); const hp = await page.evaluate(() => performance.memory.usedJSHeapSize / 1048576);
  console.log(tipo, 'pronta ms', tp, 'heap MB', hp.toFixed(1));
  for (const [nome, dt] of [['meta', 4500], ['fine', 9500]]) {
    await page.evaluate(d => { window.__CPM_IMP863.t0 = performance.now() - d; }, dt); await sleep(2500);
    await page.screenshot({ path: `out/bimbo-1108/${tipo}-${nome}${ROSSO ? '-rosso' : ''}.png` });
  }
  console.log(tipo, 'piloti', JSON.stringify(await page.evaluate(() => (window.__CPM_IMP863.rigs1108 || []).map(R => { let n = 0, v = 0; R.drv.traverse(o => { if (o.isMesh) { n++; if (o.visible) v++; } }); return [n, v, R.mesh.length, R.riaccesi]; }))));
  console.log(tipo, 'bimbi1108', await page.evaluate(() => window.__CPM_IMP863.bimbi1108 || 0));
  await ctx.close();
}));
await b.close(); srv.close();
