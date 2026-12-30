#!/usr/bin/env node
/* [giro 1758 · PO-1985, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»] GUARDIANO: LA SERATA DA VICINO. PresentationStage3D (384 x 758), corpi accesi,
   la squadra schierata (beat 1) con l'orologio delle fiamme fermo (__CPM_T1758), poi il chiamato (beat 2); due bracci alternati due volte: verde e rosso
   (window.__CPM_NO_G1758).
   (A) testimone __CPM_PRES1758: passerella, lampadine, 9 cannoni, 22 fasci, nuvole, luna (rosso: assente);
   (B) FIAMME: pixel arancio-gialli luminosi dietro la fila; PASSERELLA: colore del club sotto i piedi del chiamato (rosso: erba);
       CIELO: fasci = pixel che superano la mediana della riga;
   (C) COSTO (beat 2): chiamate +7; fotogrammi >= 0,85 x rosso (il migliore); trame +1,5 Mpx; heap +15 MB. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/presentazione-1758/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 84, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function conta(png, x0, x1, y0, y1, f) { const { width: w, height: h, data: d } = png; let n = 0, t = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1); y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1); x++) { const i = (y * w + x) * 4; if (f(d, i, w)) n++; t++; } return +(100 * n / t).toFixed(2); }
const lum = (d, i) => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
async function braccio(rosso, vecchia) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1758 = 1; });
  if (vecchia) await page.addInitScript(() => { window.__CPM_NO_G3773 = 1; });
  await page.addInitScript(() => { window.__CPM_T1758 = 0.95; window.__CPM_NO_G2449 = 1; /* la camera ravvicinata del giro 2449 lascia le fiamme fuori dal quadro della fila: qui si giudicano le fiamme */ window.__CPM_TEMA2559 = 'fuochi'; /* [giro 2559] cannoni e fasci solo nella festa dei fuochi di un club grande */ });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate((club) => {
    const W = window.__R1758 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1758'; el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:758px;background:#000;overflow:hidden';
    document.body.appendChild(el); const rt = ReactDOM.createRoot(el); window.__beat = b => rt.render(React.createElement(PresentationStage3D, { club, beat: b, total: 6, seed: 7, avatarId: 3, heroNum: 9 })); window.__beat(1); return true;
  }, CLUB);
  await page.waitForFunction(() => { /* [giro 3925] l'attesa parte quando il velo d'attesa si alza: sul banco carico la foto cadeva sul velo; quattro bastano, il velo non c'e' piu' */ if (window.__R1758.n < 4 || (typeof _veloAttivo1029 === 'function' && _veloAttivo1029()) || (typeof _TIENI1521 !== 'undefined' && _TIENI1521)) { window.__T1758 = 0; return false; } window.__T1758 = window.__T1758 || performance.now(); return performance.now() - window.__T1758 > 4000; }, null, { timeout: 120000 }).catch(() => {});
  const foto = async n => { const f = new URL(`${n}-${rosso ? 'rosso' : 'verde'}.png`, OUT).pathname; await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 384, height: 758 } }); return PNG.sync.read(fs.readFileSync(f)); };
  const p1 = await foto('fila'); await page.evaluate(() => { delete window.__CPM_T1758; window.__beat(2); }); await sleep(6000); const p2 = await foto('chiamato');
  const R = { rosso, mont: m, fiamme: conta(p1, 0, 0.75, 0.36, 0.64/* 2559: la base dei cannoni e' piu' bassa nel quadro */, (d, i) => d[i] > 235 && d[i + 1] > 100 && d[i + 2] < 0.45 * d[i + 1]), club: conta(p2, 0.1, 0.9, 0.68, 0.8, (d, i) => d[i] > 1.7 * d[i + 1]), erba: conta(p2, 0.1, 0.9, 0.68, 0.8, (d, i) => d[i + 1] > 1.12 * d[i]), fasci: conta(p1, 0, 0.8, 0.02, 0.14, (d, i, w) => { const c = Math.floor(i / 4 / w); return lum(d, i) > 24 + Math.min(lum(d, (c * w + 170) * 4), lum(d, (c * w + 20) * 4), lum(d, (c * w + 120) * 4)); }) };
  Object.assign(R, await page.evaluate(async () => { const S = { pronta: true, corpi: 0 }; const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__R1758.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1758.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: window.__CPM_PRES1758 || null, calls: window.__R1758.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1758.sc) window.__R1758.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true); const V2 = await braccio(false), R2 = await braccio(true); V.fps = Math.max(V.fps, V2.fps);
  /* [giro 3773] le chiamate di disegno si contano con l'inquadratura del giro 1758: quella nuova ha in quadro la squadra (4 corpi x 8 pezzi) e piu' tribuna, e il conto direbbe quello, non gli arredi.
     Limite invariato; il costo della scena nuova lo giudicano presentazione-3773 e presentazione-2559, i fotogrammi al secondo qui sotto */
  const V3 = await braccio(false, true); Rr.fps = Math.max(Rr.fps, R2.fps);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  const A = V.arredi || {}; if (!(A.passerella && A.lampadine > 40 && A.cannoni === 9 && A.fasci === 22 && A.nuvole && A.luna)) no(`A verde: ${JSON.stringify(V.arredi)}`); else console.log('A ' + JSON.stringify(A));
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  if (!(V.fiamme > 0.5 && Rr.fiamme < 0.1)) no(`B fiamme: verde ${V.fiamme}% rosso ${Rr.fiamme}%`);
  if (!(V.club > 40 && Rr.club < 5 && Rr.erba > 60)) no(`B passerella: verde ${V.club}% rosso ${Rr.club}% (erba ${Rr.erba}%)`);
  if (!(V.fasci > 1.5 && V.fasci > 3 * Rr.fasci + 1)/* 2559: nella fascia alta entra anche il bordo della copertura, uguale nei due bracci */) no(`B fasci: verde ${V.fasci}% rosso ${Rr.fasci}%`);
  console.log(`B fiamme ${V.fiamme} vs ${Rr.fiamme}% · passerella ${V.club} vs ${Rr.club}% · fasci ${V.fasci} vs ${Rr.fasci}%`);
  if (!(V3.calls <= Rr.calls + 9 /* 2559: +2, il costo intero lo giudica presentazione-2559 */)) no(`D chiamate di disegno: verde ${V3.calls} > rosso ${Rr.calls}`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);/* coordinatore 21/12 16:44: costo di ogni scena sotto il 15% */
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.5)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,5`);
  console.log(`D costo: chiamate ${V3.calls} (scena nuova ${V.calls}) vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'presentazione-1758: VERDE' : 'presentazione-1758: ROSSO'); process.exit(ok ? 0 : 1);
