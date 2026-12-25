#!/usr/bin/env node
/* [giro 1754 · PO-1981, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»] GUARDIANO: L'UFFICIO DELLA FIRMA DA VICINO. Stessa messa in scena di
   firma-1754 (412 x 915, 0,2 s di regia), due bracci: verde e rosso (window.__CPM_NO_G1754).
   (A) testimone __CPM_FIRMA1754: almeno 30 legni venati, lampada, pallone, gagliardetto, tappeto, pianta (rosso: assente);
   (B) DETTAGLIO: fianco del cassetto (legno) e tappeto, gradiente medio verde almeno SOGLIA_B volte il rosso;
   (C) MANIGLIE: nel riquadro del cassetto alto ci sono pixel d'ottone chiaro (rosso: nessuno, erano nere);
   (D) COSTO: chiamate +6 al massimo; fotogrammi >= 0,85 x rosso (bracci alternati due volte, il migliore); trame +1,0 Mpx; heap +15 MB. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/firma-1754/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SOGLIA_B = { legno: 1.5, tappeto: 1.5 };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0 = 0, x1 = 1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
function ottone(png) { const { width: w, height: h, data: d } = png; let n = 0; for (let y = Math.floor(h * 0.7); y < Math.floor(h * 0.78); y++) for (let x = Math.floor(w * 0.55); x < Math.floor(w * 0.8); x++) { const i = (y * w + x) * 4; if (d[i] > 120 && d[i + 1] > 90 && d[i + 2] < d[i] * 0.65) n++; } return n; }
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_NO_G2446 = 1; });/* [giro 2446] i riquadri di cassetto e tappeto valgono dalla camera di prima */
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1754 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate((club) => {
    const W = window.__R1178 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1178'; el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:915px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(FirmaStage1019, { club, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 })); return true;
  }, CLUB);
  await page.waitForFunction(() => window.__R1178.n > 3 && window.__CPM_F1019 && window.__CPM_F1019.t >= 0.2, null, { timeout: 120000 }).catch(() => {});
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 412, height: 915 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, mont: m, legno: gradiente(png, 0.66, 0.69, 0.53, 0.86), tappeto: gradiente(png, 0.93, 0.99, 0.02, 0.48), ottone: ottone(png) };
  Object.assign(R, await page.evaluate(async () => { const S = { pronta: true, corpi: 0 }; const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__R1178.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1178.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: window.__CPM_FIRMA1754 || null, calls: window.__R1178.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1178.sc) window.__R1178.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true); const V2 = await braccio(false), R2 = await braccio(true); V.fps = Math.max(V.fps, V2.fps); Rr.fps = Math.max(Rr.fps, R2.fps);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  const A = V.arredi || {}; if (!(A.legni >= 30 && A.lampada && A.pallone && A.gagliardetto && A.tappeto && A.pianta)) no(`A verde: ${JSON.stringify(V.arredi)}`); else console.log('A ' + JSON.stringify(A));
  if (!(V.ottone > 40 && Rr.ottone < 10)) no(`C maniglie: verde ${V.ottone} rosso ${Rr.ottone} (attesi > 40 e < 10)`); else console.log(`C maniglie: verde ${V.ottone} px, rosso ${Rr.ottone}`);
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  for (const k of ['legno', 'tappeto']) if (!(V[k] >= SOGLIA_B[k] * Rr[k])) no(`B ${k}: verde ${V[k]} < ${SOGLIA_B[k]} x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(1)})`);
  if (!(V.calls <= Rr.calls + 6)) no(`D chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls}`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);/* coordinatore 21/12 16:44: costo di ogni scena sotto il 15% */
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.0)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,0`);
  console.log(`D costo: chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'firma-1754: VERDE' : 'firma-1754: ROSSO'); process.exit(ok ? 0 : 1);
