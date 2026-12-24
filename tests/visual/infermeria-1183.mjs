#!/usr/bin/env node
/* [giro 1183 · PO-1409, Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»;
   coordinatore 21/12 16:44 «tieni il costo di ogni scena sotto circa il 15%», 17:43 «stesso metodo e stesso tetto di costo»]
   GUARDIANO: L'INFERMERIA (visite mediche). InfermeriaStage1018 a tutto schermo come nel gioco (412 x 915), corpi accesi, foto 4 s dopo la
   rivelazione dei volti, due bracci su pagine nuove: verde e rosso (window.__CPM_NO_G1183 = l'infermeria di prima). Misure:
   (A) testimone __CPM_INF1183: pavimento in vinile, controsoffitto, lettino, parete, oggetti per terra, pezzi uniti (rosso: assente);
   (B) DETTAGLIO del pavimento in primo piano (righe 76-96%): gradiente medio di luminanza, verde almeno SOGLIA_B volte il rosso;
       CONTROSOFFITTO (righe 1-18%): gradiente verde almeno SOGLIA_B volte il rosso (fibra minerale);
   (C) COSTO: chiamate di disegno verde <= rosso + 4; fotogrammi (il migliore di quattro finestre da 3 s) verde >= 0,85 x rosso; texture entro
       +1,0 Mpx dal rosso; heap dopo due raccolte forzate (--expose-gc) entro +15 MB dal rosso. Errori di pagina = rosso.
       Foto in out/infermeria-1183/{verde,rosso}.png. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/infermeria-1183/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SOGLIA_B = { pavimento: 1.8, soffitto: 1.8 };/* prima misura: pavimento 2,16 vs 0,78 (x2,8), soffitto 3,37 vs 1,26 (x2,7) */
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0 = 0, x1 = 1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_NO_G1753 = 1; });/* il giro 1753 ha il suo guardiano (infermeria-1753): qui si giudica solo il 1183 */
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1183 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate(({ club, opp }) => {
    const W = window.__R1183 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1183'; el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:915px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(InfermeriaStage1018, { tipo: 'visita', club, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9 })); return true;
  }, { club: CLUB });
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_INF1018; return window.__R1183.n > 3 && s && s.pronta && (!v || v.rivelate >= v.velate); }, null, { timeout: 120000 }).catch(() => {});
  await sleep(4000);
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 412, height: 915 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, mont: m, pavimento: gradiente(png, 0.76, 0.96), soffitto: gradiente(png, 0.01, 0.18) };
  Object.assign(R, await page.evaluate(async () => { const S = window.__CPM_INF1018 || {}; const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__R1183.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1183.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: window.__CPM_INF1183 || null, calls: window.__R1183.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1183.sc) window.__R1183.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  const A = V.arredi; if (!(A && A.pavimento === 1 && A.soffitto === 1 && A.lettino === 1 && A.parete === 1 && A.terra === 1 && A.unite >= 20)) no(`A verde: ${JSON.stringify(A)} (attesi pavimento, soffitto, lettino, parete, terra, >=20 pezzi uniti)`);
  else console.log(`A: ${JSON.stringify(A)}`);
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  for (const k of ['pavimento', 'soffitto']) if (!(V[k] >= SOGLIA_B[k] * Rr[k])) no(`B ${k}: verde ${V[k]} < ${SOGLIA_B[k]} x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(1)})`);
  if (!(V.calls <= Rr.calls + 4)) no(`D chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls} + 4`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);/* coordinatore 21/12 16:44: costo di ogni scena sotto il 15% */
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.0)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,0`);
  console.log(`D costo: chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'infermeria-1183: VERDE' : 'infermeria-1183: ROSSO'); process.exit(ok ? 0 : 1);
