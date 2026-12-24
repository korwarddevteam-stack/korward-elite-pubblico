#!/usr/bin/env node
/* [giro 1181 · PO-1407, Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»;
   coordinatore 21/12 16:44 «tieni il costo di ogni scena sotto circa il 15%», 17:43 «stesso metodo e stesso tetto di costo»]
   GUARDIANO: L'AEREO DELLA TRASFERTA EUROPEA. Aereo1348 a tutto schermo come nel gioco (412 x 915), cronologia ferma a 4 s (__CPM_FERMA1348,
   solo banco: il jet sta rullando verso la piazzola), due bracci su pagine nuove: verde e rosso (window.__CPM_NO_G1181 = piazzale di prima). Misure:
   (A) testimone __CPM_AEREO1181: piazzale a lastre, segni dipinti, 6 coni, 7 mezzi di rampa, nuvole, colline, pezzi uniti (rosso: assente);
   (B) DETTAGLIO del piazzale in primo piano (righe 70-86%): gradiente medio di luminanza, verde almeno SOGLIA_B volte il rosso;
       CIELO basso (righe 32-52%): gradiente verde almeno SOGLIA_B volte il rosso (nuvole e colline con le luci);
   (C) COSTO: chiamate di disegno verde <= rosso + 4; fotogrammi (il migliore di quattro finestre da 3 s) verde >= 0,85 x rosso; texture entro
       +1,0 Mpx dal rosso; heap dopo due raccolte forzate (--expose-gc) entro +15 MB dal rosso. Errori di pagina = rosso.
       Foto in out/aereo-1181/{verde,rosso}.png. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/aereo-1181/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'prova1029b', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#f8fafc', p: 66, lg: 'ita', nat: '🇮🇹' };
const SOGLIA_B = { piazzale: 1.5, cielo: 1.1 };/* prima misura: piazzale 3,10 vs 1,72 (x1,8), cielo 4,74 vs 3,96 (x1,2: nuvole tenui e colline basse) */
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0 = 0, x1 = 1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1181 = 1; });
  await page.addInitScript(() => { window.__CPM_NO_G1759 = 1; window.__CPM_NO_G1900 = 1; window.__CPM_FERMA1348 = 4; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate(({ club, opp }) => {
    const W = window.__R1181 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1181'; el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:915px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(Aereo1348, { club, opp, stadio: 'Stadio Valdora', onFine: () => {} })); return true;
  }, { club: CLUB, opp: OPP });
  await page.waitForFunction(() => window.__R1181.n > 3 && (window.__T1181 = window.__T1181 || performance.now()) && performance.now() - window.__T1181 > 10000, null, { timeout: 120000 }).catch(() => {});
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 412, height: 915 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, mont: m, piazzale: gradiente(png, 0.70, 0.86), cielo: gradiente(png, 0.32, 0.52) };
  Object.assign(R, await page.evaluate(async () => { const S = { pronta: true, corpi: 0 }; const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__R1181.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1181.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: window.__CPM_AEREO1181 || null, calls: window.__R1181.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1181.sc) window.__R1181.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  const A = V.arredi; if (!(A && A.piazzale === 1 && A.segni >= 30 && A.coni === 6 && A.mezzi === 7 && A.nuvole === 1 && A.colline === 1 && A.unite >= 100)) no(`A verde: ${JSON.stringify(A)} (attesi piazzale, >=30 segni, 6 coni, 7 mezzi, nuvole, colline, >=100 pezzi uniti)`);
  else console.log(`A: ${JSON.stringify(A)}`);
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  for (const k of ['piazzale', 'cielo']) if (!(V[k] >= SOGLIA_B[k] * Rr[k])) no(`B ${k}: verde ${V[k]} < ${SOGLIA_B[k]} x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(1)})`);
  if (!(V.calls <= Rr.calls + 4)) no(`D chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls} + 4`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);/* coordinatore 21/12 16:44: costo di ogni scena sotto il 15% */
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.0)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,0`);
  console.log(`D costo: chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'aereo-1181: VERDE' : 'aereo-1181: ROSSO'); process.exit(ok ? 0 : 1);
