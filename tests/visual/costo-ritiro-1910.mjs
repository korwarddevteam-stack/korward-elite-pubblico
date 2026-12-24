#!/usr/bin/env node
/* [giro 1910 · PO-2137] SONDA (non guardiano): COSTO delle scene del ritiro, prima e dopo i giri 1905-1908. Due bracci sulla stessa macchina:
   «dopo» = gioco com'e', «prima» = rossi __CPM_NO_G1905..1908 accesi (panca a blocco, niente pullman, niente test atletici, niente pettorine, niente cuciture del 1910).
   Per ogni scena del racconto vero: chiamate e triangoli per fotogramma, geometrie e trame vive, programmi, fotogrammi disegnati in 3 s
   (banco software: solo confronto fra bracci), heap JS. Uso: node costo-ritiro-1910.mjs (CPM_GIRI=2 per ripetere e mediare). */
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, clicca } from './misura-489.mjs';
const ROSSO = { __CPM_NO_G1905: true, __CPM_NO_G1906: true, __CPM_NO_G1907: true, __CPM_NO_G1908: true, __CPM_NO_G1910: true };
const GIRI = +(process.env.CPM_GIRI || 1);
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const { ctx, page } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: 'day', ...(rosso ? ROSSO : {}) }, { viewport: { width: 384, height: 758 } });
  await attendiPronta(page); await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
  const out = {};
  for (let k = 0; k < 14; k++) {
    await sleep(1500); const sc = await page.evaluate(() => (window.__CPM_R518 || {}).scena || null);
    if (sc && !out[sc]) out[sc] = await page.evaluate(async () => { const D = window.__CPM_R481_DBG; if (!D) return null; const r = D.renderer, i = r.info;
      const f0 = i.render.frame; const t0 = performance.now(); await new Promise(z => setTimeout(z, 3000)); const fps = (i.render.frame - f0) / ((performance.now() - t0) / 1000);
      let ogg = 0; D.scene.traverse(() => ogg++);
      return { calls: i.render.calls, tri: i.render.triangles, geo: i.memory.geometries, tex: i.memory.textures, prog: (i.programs || []).length, ogg, fps: +fps.toFixed(2), heap: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null }; });
    const prima = sc; if (!(await clicca(page, '^Avanti'))) break;
    await page.waitForFunction(p => ((window.__CPM_R518 || {}).scena || null) !== p, prima, { timeout: 5000 }).catch(() => {}); await sleep(500);
  }
  await ctx.close(); return out;
}
const T = { prima: [], dopo: [] };
for (let g = 0; g < GIRI; g++) { T.prima.push(await braccio(true)); T.dopo.push(await braccio(false)); }
const med = (a) => { a = a.filter(x => x != null).sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : null; };
const scene = [...new Set([...T.prima, ...T.dopo].flatMap(o => Object.keys(o)))];
console.log('scena'.padEnd(12), 'campo'.padEnd(6), 'prima'.padStart(9), 'dopo'.padStart(9));
for (const s of scene) for (const c of ['calls', 'tri', 'geo', 'tex', 'prog', 'ogg', 'fps', 'heap']) {
  const p = med(T.prima.map(o => o[s] && o[s][c])), d = med(T.dopo.map(o => o[s] && o[s][c]));
  console.log(s.padEnd(12), c.padEnd(6), String(p).padStart(9), String(d).padStart(9), p && d && p !== d ? ((d - p) / p * 100).toFixed(0) + '%' : '');
}
await b.close(); srv.close();
