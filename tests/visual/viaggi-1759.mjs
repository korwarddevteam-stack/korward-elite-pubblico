#!/usr/bin/env node
/* [giro 1759 · PO-1986, Antonio 24/12 «migliora tutti i dettagli 3D»] GUARDIANO: I VIAGGI. Pullman1020 e Aereo1348 a tutto schermo a 384 x 758 (telefono di
   Antonio), cronologia ferma a 4 s, verde e rosso (window.__CPM_NO_G1759) alternati due volte (V-R-R-V): per i fotogrammi si tiene il giro migliore. Misure:
   (A) testimone __CPM_V1759: abeti a palchi, lastre del tetto, 5 siepi, stelle · luci del raccordo, due aerei in sosta, giunti della fusoliera (rosso: assente);
   (B) sulla foto: DETTAGLIO (gradiente medio di luminanza) nella siepe in primo piano e nella copertura (pullman), nel cielo e nella zebratura (aereo);
   (C) COSTO: chiamate <= rosso + 9; fotogrammi verde >= 0,85 x rosso; trame entro +0,6 Mpx; heap dopo raccolta entro +15 MB. Foto in out/viaggi-1759/. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/viaggi-1759/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
/* zone in frazioni del quadro (y0, y1, x0, x1) e rapporto minimo verde/rosso del gradiente */
const SCENE = {
  pullman: { nome: 'Pullman1020', ferma: '__CPM_FERMA1020', zone: { siepe: [0.67, 0.735, 0.0, 0.12, 2.0], tetto: [0.31, 0.345, 0.0, 0.45, 1.5] },
    A: w => w.scena === 'pullman' && w.abeti > 20 && w.lastre === 1 && w.siepi === 5 && w.stelle > 500 },
  aereo: { nome: 'Aereo1348', ferma: '__CPM_FERMA1348', zone: { zebratura: [0.665, 0.735, 0.06, 0.55, 1.5], cielo: [0.10, 0.30, 0.05, 0.65, 1.5] },
    A: w => w.scena === 'aereo' && w.luci > 20 && w.sosta === 2 && w.pannelli === 1 && w.stelle > 500 },
};
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0, x1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(k, rosso) {
  const S = SCENE[k], ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(({ rosso, f }) => { window.__CPM_NO_G1900 = 1; /* le zone di questa foto sono quelle dell'inquadratura di allora: la seconda passata la misura viaggi-1900 */ if (rosso) window.__CPM_NO_G1759 = 1; window[f] = 4; }, { rosso, f: S.ferma });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(600);
  await page.evaluate(({ club, opp, nome }) => {
    const W = window.__R1759 = { n: 0, s: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o), Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:758px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(nome === 'Pullman1020' ? Pullman1020 : Aereo1348, { club, opp, stadio: 'Stadio Valdora', onFine: () => {} }));
  }, { club: CLUB, opp: OPP, nome: S.nome });
  await page.waitForFunction(() => { const G = window.__CPM_G1020 || window.__CPM_G1348; return G && G.tScena >= 3.99 && ++window.__R1759.s > 8; }, null, { timeout: 90000, polling: 200 }).catch(() => {});
  const f = new URL(`${k}-${rosso ? 'rosso' : 'verde'}.png`, OUT).pathname; await page.screenshot({ path: f }); const png = PNG.sync.read(fs.readFileSync(f)), R = { k, rosso, z: {} };
  for (const [n, z] of Object.entries(S.zone)) R.z[n] = gradiente(png, ...z.slice(0, 4));
  Object.assign(R, await page.evaluate(async () => { const fin = []; for (let j = 0; j < 4; j++) { const n0 = window.__R1759.n, t0 = performance.now(); await new Promise(r => setTimeout(r, 2500)); fin.push((window.__R1759.n - n0) / ((performance.now() - t0) / 1000)); }
    const tx = new Set(); let px = 0; window.__R1759.sc.traverse(o => { for (const m of [].concat(o.material || [])) for (const q of ['map', 'emissiveMap', 'alphaMap', 'roughnessMap', 'normalMap']) { const t = m[q]; if (t && t.image && !tx.has(t)) { tx.add(t); px += (t.image.width || 0) * (t.image.height || 0); } } });
    if (window.gc) { window.gc(); window.gc(); }
    return { W: window.__CPM_V1759 || null, calls: window.__R1759.calls, fps: +Math.max(...fin).toFixed(1), mpx: +(px / 1e6).toFixed(2), heap: Math.round(performance.memory.usedJSHeapSize / 1048576) }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  for (const k of (process.env.CPM_SOLO ? [process.env.CPM_SOLO] : Object.keys(SCENE))) {
    const S = SCENE[k], V = await braccio(k, false), R = await braccio(k, true), R2 = await braccio(k, true), V2 = await braccio(k, false);
    for (const x of [V, R, R2, V2]) if (x.pe.length) no(`${k} errori di pagina: ${x.pe[0]}`);
    if (!V.W || !S.A(V.W)) no(`A ${k} verde: ${JSON.stringify(V.W)}`); if (R.W) no(`A ${k} rosso: testimone presente`);
    for (const [n, z] of Object.entries(S.zone)) { const r = V.z[n] / Math.max(0.01, R.z[n]); if (!(r >= z[4])) no(`B ${k} ${n}: verde ${V.z[n]} < ${z[4]} x rosso ${R.z[n]}`); else console.log(`B ${k} ${n}: ${V.z[n]} contro ${R.z[n]} (x${r.toFixed(1)})`); }
    const fv = Math.max(V.fps, V2.fps), fr = Math.max(R.fps, R2.fps), hv = Math.min(V.heap, V2.heap), hr = Math.min(R.heap, R2.heap);
    if (!(V.calls <= R.calls + 9)) no(`C ${k} chiamate ${V.calls} > ${R.calls} + 9`); if (!(fv >= 0.85 * fr)) no(`C ${k} fotogrammi ${fv} < 0,85 x ${fr}`);
    if (!(V.mpx <= R.mpx + 0.6)) no(`C ${k} trame ${V.mpx} > ${R.mpx} + 0,6 Mpx`); if (!(hv <= hr + 15)) no(`C ${k} heap ${hv} > ${hr} + 15 MB`);
    console.log(`C ${k}: chiamate ${V.calls} vs ${R.calls} · fotogrammi/s ${fv} vs ${fr} · trame ${V.mpx} vs ${R.mpx} Mpx · heap ${hv} vs ${hr} MB`);
  }
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'viaggi-1759: VERDE' : 'viaggi-1759: ROSSO'); process.exit(ok ? 0 : 1);
