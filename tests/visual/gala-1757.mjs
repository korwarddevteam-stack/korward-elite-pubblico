#!/usr/bin/env node
/* [giro 1757 · PO-1984, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»] GUARDIANO: IL GALA' DA VICINO. GalaStage3D in campo largo (senza coriandoli davanti) (384 x 758), corpi
   accesi, due bracci alternati due volte: verde e rosso (window.__CPM_NO_G1757).
   (A) testimone __CPM_GALA1757: sipario, fondale, moquette, vasi, lampadine, fasci, busta (rosso: assente);
   (B) SIPARIO: ai lati del fondale i pixel sono rossi (velluto) nel verde, grigi nel rosso; FONDALE: pixel d'oro (alloro e scritta) almeno 3 volte il rosso;
   (C) MOQUETTE: niente puntini chiari in fila (pixel che superano di 22 la media dei vicini), nel rosso ce ne sono;
   (D) COSTO: chiamate +12 al massimo; fotogrammi >= 0,85 x rosso (il migliore); trame +1,5 Mpx; heap +15 MB. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/gala-1757/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function conta(png, x0, x1, y0, y1, f) { const { width: w, height: h, data: d } = png; let n = 0, t = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1); y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1); x++) { const i = (y * w + x) * 4; if (f(d, i, w)) n++; t++; } return +(100 * n / t).toFixed(2); }
const lum = (d, i) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1757 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate((club) => {
    const W = window.__R1757 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1757'; el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:758px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(GalaStage3D, { beat: 0, heroWins: false, avatarId: 3, seed: 7, act: 0 })); return true;
  }, CLUB);
  await page.waitForFunction(() => window.__R1757.n > 3 && (window.__T1757 = window.__T1757 || performance.now()) && performance.now() - window.__T1757 > 9000, null, { timeout: 120000 }).catch(() => {});
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 384, height: 758 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, mont: m, velluto: conta(png, 0.14, 0.86, 0.09, 0.17, (d, i) => d[i] > 12 && d[i] > 2 * d[i + 1] && d[i] > 1.5 * d[i + 2]), oro: conta(png, 0.2, 0.8, 0.2, 0.52, (d, i) => d[i] > 150 && d[i + 1] > 110 && d[i + 2] < 0.62 * d[i]), punti: conta(png, 0.05, 0.95, 0.68, 0.76, (d, i, w) => lum(d, i) > 22 + (lum(d, i - 32) + lum(d, i + 32) + lum(d, i - 9 * w * 4) + lum(d, i + 9 * w * 4)) / 4) };
  Object.assign(R, await page.evaluate(async () => { const S = { pronta: true, corpi: 0 }; const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__R1757.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1757.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: window.__CPM_GALA1757 || null, calls: window.__R1757.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1757.sc) window.__R1757.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true); const V2 = await braccio(false), R2 = await braccio(true); V.fps = Math.max(V.fps, V2.fps); Rr.fps = Math.max(Rr.fps, R2.fps);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  const A = V.arredi || {}; if (!(A.sipario && A.fondale && A.moquette && A.vasi === 2 && A.lampadine >= 40 && A.fasci === 3 && A.busta)) no(`A verde: ${JSON.stringify(V.arredi)}`); else console.log('A ' + JSON.stringify(A));
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  if (!(V.velluto > 35 && Rr.velluto < 5)) no(`B sipario: verde ${V.velluto}% rosso ${Rr.velluto}% (attesi > 35 e < 5)`);
  if (!(V.oro > 2 && V.oro >= 3 * Rr.oro)) no(`B fondale: oro verde ${V.oro}% rosso ${Rr.oro}%`);
  if (!(V.punti < 0.02 && Rr.punti > 0.03)) no(`C moquette: puntini verde ${V.punti}% rosso ${Rr.punti}%`);
  console.log(`B/C velluto ${V.velluto} vs ${Rr.velluto}% · oro ${V.oro} vs ${Rr.oro}% · puntini ${V.punti} vs ${Rr.punti}%`);
  if (!(V.calls <= Rr.calls + 12)) no(`D chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls}`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);/* coordinatore 21/12 16:44: costo di ogni scena sotto il 15% */
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.5)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,5`);
  console.log(`D costo: chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'gala-1757: VERDE' : 'gala-1757: ROSSO'); process.exit(ok ? 0 : 1);
