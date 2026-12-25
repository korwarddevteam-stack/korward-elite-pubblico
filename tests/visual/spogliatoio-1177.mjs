#!/usr/bin/env node
/* [giro 1177 · PO-1403, Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»;
   coordinatore 21/12 16:44 «tieni il costo di ogni scena sotto circa il 15%», 17:43 «stesso metodo e stesso tetto di costo»]
   GUARDIANO: LO SPOGLIATOIO COME UNO VERO. Spogliatoio854 (derby, la stanza dalla porta) a tutto schermo come nel gioco (412 x 915), corpi
   accesi, due bracci su pagine nuove: verde e rosso (window.__CPM_NO_G1177 = stanza di prima). Misure a 10 s:
   (A) testimone __CPM_SPOG1177: 11 sacche, almeno 18 scarpini, almeno 60 pezzi fermi uniti (rosso: assente);
   (B) DETTAGLIO nella fascia di mezzo (a 10 s e' il mister davanti al muro della porta: televisore, quadro del club, palloni; righe 38-56%)
       e sul pavimento col tappeto (righe 60-85%): gradiente medio di luminanza, verde almeno
       SOGLIA_B volte il rosso;
   (C) COSTO: chiamate di disegno verde <= rosso + 6; disegno (mediana di 12 s dopo 3 di assestamento, ms) verde <= rosso / 0,85, e il verde che disegna due volte deve superarlo (giro 1422; prima: il migliore di quattro
       finestre di fotogrammi da 3 s, ancora stampato); texture entro
       +1,0 Mpx dal rosso; heap dopo due raccolte forzate (--expose-gc) entro +15 MB dal rosso. Errori di pagina = rosso.
       Foto in out/spogliatoio-1177/{verde,rosso}.png. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/spogliatoio-1177/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SOGLIA_B = { parete: 1.4, pavimento: 1.8 };/* prima misura: parete 7,82 vs 4,68 (x1,7), pavimento col tappeto 6,74 vs 2,59 (x2,6) */
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0 = 0, x1 = 1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(rosso, doppio = false) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_NO_G1752 = 1; window.__CPM_NO_G1895 = 1; window.__CPM_NO_G1896 = 1; });/* il giro 1752 ha il suo guardiano (spogliatoio-1752): qui si giudica solo il 1177 */
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1177 = 1; });
  if (doppio) await page.addInitScript(() => { window.__DOPPIO1422 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate((club) => {
    const W = window.__R1177 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const t0 = performance.now(); const x = Or(s, c); if (window.__DOPPIO1422) Or(s, c); if (W.mis) { const g = rr.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, W.px || (W.px = new Uint8Array(4))); W.ms.push(performance.now() - t0); } W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1177'; el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:915px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(Spogliatoio854, { club, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' })); return true;
  }, CLUB);
  await page.waitForFunction(() => window.__R1177.n > 3, null, { timeout: 120000 }).catch(() => {});
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  /* [giro 2218] la foto si fa quando il velo d'apertura si e' alzato, non dopo 10 s di orologio: sul banco lento era tutta nera (parete 0) nei due bracci */
  const scatta = async () => { await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 412, height: 915 } }); return PNG.sync.read(fs.readFileSync(f)); };
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.rivelate > 0; }, null, { timeout: 60000 }).catch(() => {}); await sleep(1500);
  const png = await scatta();
  const R = { rosso, mont: m, parete: gradiente(png, 0.38, 0.56), pavimento: gradiente(png, 0.60, 0.85) };
  Object.assign(R, await page.evaluate(async () => { const S = { pronta: true, corpi: 0 }; const fin = [];
    /* [giro 1422 · PO-1649] COSTO DEL DISEGNO: 3 s di assestamento, poi 12 s in cui ogni disegno e' seguito dalla lettura di un pixel (aspetta che la scheda grafica abbia
       finito); la mediana in ms e' il costo della scena. Il conteggio dei fotogrammi resta stampato ma non giudica: col Chrome 161 del runner le
       finestre da 3 s ballano del 40% (verde 5 -> 8,3, rosso 5,7 -> 11,7 nella stessa corsa) e il migliore di quattro prendeva i picchi. */
    const W = window.__R1177; await new Promise(r => setTimeout(r, 3000)); W.ms = []; W.mis = 1; await new Promise(r => setTimeout(r, 12000)); W.mis = 0; const ms = W.ms.slice().sort((a, b) => a - b);
    S.msDis = ms.length ? +ms[ms.length >> 1].toFixed(1) : null; S.nDis = ms.length; for (let k = 0; k < 4; k++) { const n0 = window.__R1177.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1177.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { msDis: S.msDis, nDis: S.nDis, pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: window.__CPM_SPOG1177 || null, calls: window.__R1177.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1177.sc) window.__R1177.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true), Dp = await braccio(false, true);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  if (!(V.arredi && V.arredi.borse === 11 && V.arredi.scarpini >= 18 && V.arredi.unite >= 60)) no(`A verde: ${JSON.stringify(V.arredi)} (attese 11 sacche, >= 18 scarpini, >= 60 pezzi uniti)`);
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  for (const x of [V, Rr]) if (x.parete < 1) no(`B non giudicato: foto nera nel braccio ${x.rosso ? 'rosso' : 'verde'}`);
  for (const k of ['parete', 'pavimento']) if (!(V[k] >= SOGLIA_B[k] * Rr[k])) no(`B ${k}: verde ${V[k]} < ${SOGLIA_B[k]} x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(1)})`);
  if (!(V.calls <= Rr.calls + 6)) no(`D chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls} + 6`);
  /* coordinatore 21/12 16:44: costo di ogni scena sotto il 15%. Dal giro 1422 si giudica sul costo del disegno (verde <= rosso / 0,85, stesso tetto),
     e un terzo braccio, il verde che disegna DUE volte ogni fotogramma, deve uscire rosso: e' la prova che la misura vede un costo. */
  if (!(V.nDis >= 10 && Rr.nDis >= 10 && Dp.nDis >= 10)) no(`D disegni misurati troppo pochi: ${V.nDis} / ${Rr.nDis} / ${Dp.nDis}`);
  if (!(V.msDis <= Rr.msDis / 0.85)) no(`D disegno: verde ${V.msDis} ms > rosso ${Rr.msDis} / 0,85`);
  if (!(Dp.msDis > Rr.msDis / 0.85)) no(`D la misura non vede il costo: verde col disegno doppio ${Dp.msDis} ms <= rosso ${Rr.msDis} / 0,85`);
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.0)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,0`);
  console.log(`D costo: disegno ${V.msDis} vs ${Rr.msDis} ms (doppio ${Dp.msDis}) · chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'spogliatoio-1177: VERDE' : 'spogliatoio-1177: ROSSO'); process.exit(ok ? 0 : 1);
