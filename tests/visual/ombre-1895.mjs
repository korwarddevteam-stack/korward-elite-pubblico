#!/usr/bin/env node
/* [giri 1895-1896 · PO-2122-2123] OMBRE A TERRA E SPOGLIATOIO SENZA MURI NUDI, a 384x758 coi corpi accesi. In ogni scena, sullo STESSO fotogramma fermo, si disegna
   due volte: col velo dell'ombra e senza; si contano i punti dello schermo che il velo scurisce (di 12 su 255 o piu'). Verde: almeno lo 0,25% dello schermo in
   ogni scena, coi corpi nella sagoma, e niente di piu' chiaro (i punti che cambiano da soli fra due disegni uguali, luci e coriandoli della serata, non si contano); muri e oggetti dello spogliatoio al loro posto. Rosso (CPM_ROSSO=1): zero ovunque. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', chi = (process.env.CPM_SCENE || 'spogliatoio,infermeria,ospedale,spot,scuola,bordocampo,autografi,gala,presentazione').split(',');
const srv = await startServer(), b = await launchBrowser(), righe = []; const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function prova(n) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) { window.__CPM_NO_G1895 = 1; window.__CPM_NO_G1896 = 1; } }, ROSSO);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
  await page.evaluate(([c, p, h]) => { const Or = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r); r.render = (s, k) => { if (s.isScene && k.isPerspectiveCamera) window.__SC = [s, k, r, R]; return R(s, k); }; return r; };
    const C = (0, eval)(c); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = `position:fixed;left:0;right:0;top:0;height:${h < 800 ? h : 758}px;background:#000`; document.body.appendChild(el); const f = () => {};
    ReactDOM.createRoot(el).render(React.createElement(C, { ...p, onDone: f, onClose: f, onFine: f, onChiudi: f })); }, Z[n]);
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000 }).catch(() => {});
  /* si aspettano i corpi e qualche decina di fotogrammi: la sagoma si aggiorna mentre arrivano */
  await page.waitForFunction(() => { let k = 0; window.__SC && window.__SC[0].traverse(o => { if (o.isSkinnedMesh) k++; }); return k > 0; }, null, { timeout: 60000 }).catch(() => {}); await sleep(5000);
  let max = { p: -1 }; for (let g = 0; g < 4; g++) { const m = await page.evaluate(() => { const [s, k, r, R] = window.__SC; let v = null; s.traverse(o => { if (o.name === 'velo1895') v = o; }); if (!v) return { p: 0, su: 0, corpi: 0 };
      const G = r.getContext(), w = G.drawingBufferWidth, h = G.drawingBufferHeight, A = new Uint8Array(w * h * 4), B = new Uint8Array(w * h * 4), D = new Uint8Array(w * h * 4); R(s, k); G.readPixels(0, 0, w, h, G.RGBA, G.UNSIGNED_BYTE, A); v.visible = false; R(s, k); G.readPixels(0, 0, w, h, G.RGBA, G.UNSIGNED_BYTE, B); v.visible = true; R(s, k); G.readPixels(0, 0, w, h, G.RGBA, G.UNSIGNED_BYTE, D);
      let giu = 0, su = 0, mossi = 0; for (let i = 0; i < A.length; i += 4) { if (Math.abs(A[i] - D[i]) + Math.abs(A[i + 1] - D[i + 1]) + Math.abs(A[i + 2] - D[i + 2]) > 6) { mossi++; continue; } const d = (B[i] + B[i + 1] + B[i + 2] - A[i] - A[i + 1] - A[i + 2]) / 3; if (d >= 12) giu++; if (d <= -12) su++; }
      const T = Object.values(window.__CPM_LUCE1895 || {})[0] || {}; return { p: giu / (w * h) * 100, su: su / (w * h) * 100, mossi: mossi / (w * h) * 100, corpi: T.corpi || 0 }; }); if (m.p > max.p) max = m; await sleep(900); }
  const sp = n === 'spogliatoio' ? await page.evaluate(() => window.__CPM_SPOG1896 || null) : null;
  righe.push({ n, ...max, ok: max.p >= 0.25 && max.su < 0.05 + (max.mossi || 0) * 0.05 && max.corpi > 0 && (n !== 'spogliatoio' || (sp && sp.muri === 2 && sp.oggetti === 3)), zero: max.p === 0 && !sp }); await page.close();
}
const coda = [...chi]; await Promise.all([0, 1].map(async () => { while (coda.length) { const n = coda.shift(); try { await prova(n); } catch (e) { righe.push({ n, ok: false, zero: false, err: String(e.message).slice(0, 140) }); } } }));
await b.close(); srv.close();
for (const r of righe) console.log(`${r.ok ? 'ok ' : 'NO '} ${r.n}: ${r.err || `ombra sul ${r.p.toFixed(2)}% dello schermo, piu' chiaro ${r.su.toFixed(2)}%, da soli ${(r.mossi || 0).toFixed(2)}%, corpi nella sagoma ${r.corpi}`}`);
const passa = righe.length === chi.length && righe.every(r => ROSSO ? r.zero : r.ok);
console.log(`[${ROSSO ? 'rosso' : 'verde'}] ombre-1895 → ${passa ? (ROSSO ? 'il rosso separa' : 'VERDE') : 'ROSSO'}`); process.exit(passa ? 0 : 1);
