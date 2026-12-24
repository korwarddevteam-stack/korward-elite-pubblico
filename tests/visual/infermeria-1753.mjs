#!/usr/bin/env node
/* [giro 1753 · PO-1980, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»]
   GUARDIANO: L'INFERMERIA DA VICINO. InfermeriaStage1018 (visite mediche) nel riquadro vero del telefono (384 x 500: la scena occupa il 66% di 758), corpi
   accesi; due bracci (rosso window.__CPM_NO_G1753 = la stanza del 1183), due passate alternate, si tiene la migliore. Misure:
   (A) testimone __CPM_INF1753: lastra, pavimento, ombre, soffitto, mobili, mensola (rosso: assente);
   (B) DETTAGLIO: gradiente medio di luminanza sulla lastra e sul pavimento davanti, verde >= soglia x rosso;
   (C) SOFFITTO: luminanza media delle righe 2-8% almeno 1,15 volte il rosso (era marrone);
   (D) COSTO: chiamate <= rosso + 8; fotogrammi >= 0,85 x rosso; texture <= +1,2 Mpx; heap <= +15 MB. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/infermeria-1753/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SOGLIA_B = { lastra: 1.3, pavimento: 1.5 };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0 = 0, x1 = 1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
function luce(png, y0, y1, x0, x1) { const { width: w, height: h, data: d } = png; let s = 0, n = 0; for (let y = Math.floor(h * y0); y < h * y1; y++) for (let x = Math.floor(w * x0); x < w * x1; x++) { const i = (y * w + x) * 4; s += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; n++; } return +(s / n).toFixed(1); }
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 500 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1753 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate(({ club, opp }) => {
    const W = window.__R1753 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1753'; el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:500px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(InfermeriaStage1018, { tipo: 'visita', club, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 })); return true;
  }, { club: CLUB });
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_INF1018; return window.__R1753.n > 3 && s && s.pronta && (!v || v.rivelate >= v.velate); }, null, { timeout: 120000 }).catch(() => {});
  await sleep(4000);
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 384, height: 500 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, mont: m, pavimento: gradiente(png, 0.82, 0.98), lastra: gradiente(png, 0.24, 0.35, 0.185, 0.305), soffitto: luce(png, 0.02, 0.08, 0.1, 0.9) };
  Object.assign(R, await page.evaluate(async () => { const S = window.__CPM_INF1018 || {}; const fin = []; for (let k = 0; k < 2; k++) { const n0 = window.__R1753.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1753.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: window.__CPM_INF1753 || null, calls: window.__R1753.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1753.sc) window.__R1753.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true), V2 = await braccio(false), R2 = await braccio(true); V.fps = Math.max(V.fps, V2.fps); Rr.fps = Math.max(Rr.fps, R2.fps);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  const A = V.arredi; if (!(A && ['lastra', 'pavimento', 'ombre', 'soffitto', 'mobili', 'mensola'].every(k => A[k] === 1))) no(`A verde: ${JSON.stringify(A)}`); else console.log(`A: ${JSON.stringify(A)}`);
  if (!(V.soffitto >= 1.15 * Rr.soffitto)) no(`C soffitto: verde ${V.soffitto} < 1,15 x rosso ${Rr.soffitto}`); else console.log(`C soffitto: luminanza verde ${V.soffitto} rosso ${Rr.soffitto}`);
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  for (const k of ['lastra', 'pavimento']) if (!(V[k] >= SOGLIA_B[k] * Rr[k])) no(`B ${k}: verde ${V[k]} < ${SOGLIA_B[k]} x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(1)})`);
  if (!(V.calls <= Rr.calls + 8)) no(`D chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls} + 8`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);/* coordinatore 21/12 16:44: costo di ogni scena sotto il 15% */
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.2)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,2`);
  console.log(`D costo: chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'infermeria-1753: VERDE' : 'infermeria-1753: ROSSO'); process.exit(ok ? 0 : 1);
