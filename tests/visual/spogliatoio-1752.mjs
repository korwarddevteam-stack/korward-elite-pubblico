#!/usr/bin/env node
/* [giro 1752 · PO-1979, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»]
   GUARDIANO: LO SPOGLIATOIO DA VICINO. Spogliatoio854 (derby) a 384 x 758, corpi accesi, cronologia ferma a 1 s (la stanza dalla porta, stessa posa nei
   due bracci); verde e rosso (window.__CPM_NO_G1752 = stanza del 1177), piu' il verde che disegna due volte.
   (A) testimone __CPM_SPOG1752: 11 sportelli, almeno 40 pezzi di legno venati, almeno 15 teli a pieghe, ombre e isola (rosso: assente);
   (B) DETTAGLIO: gradiente medio di luminanza sul soffitto (righe 10-30%) e sugli armadietti (righe 38-50%), verde >= soglia x rosso;
   (C) OMBRA: il pavimento sotto la panca (fra gli armadietti e il tappeto, righe 59-60%, colonne 65-71%) piu' scuro del rosso;
   (D) COSTO come nel 1177: disegno (mediana) verde <= rosso / 0,85 e il doppio deve superarlo; chiamate <= +8; texture <= +1,6 Mpx; heap <= +15 MB. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/spogliatoio-1752/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SOGLIA_B = { soffitto: 1.2, armadi: 1.15 };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0 = 0, x1 = 1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
function luce(png, y0, y1, x0, x1) { const { width: w, height: h, data: d } = png; let s = 0, n = 0; for (let y = Math.floor(h * y0); y < h * y1; y++) for (let x = Math.floor(w * x0); x < w * x1; x++) { const i = (y * w + x) * 4; s += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; n++; } return +(s / n).toFixed(1); }
async function braccio(rosso, doppio = false) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1752 = 1; });
  if (doppio) await page.addInitScript(() => { window.__DOPPIO1422 = 1; });
  await page.addInitScript(() => { window.__CPM_FERMA854 = 1; window.__CPM_NO_G1895 = 1; window.__CPM_NO_G1896 = 1; });/* i giri 1895-1896 hanno il loro guardiano (ombre-1895) */
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate((club) => {
    const W = window.__R1752 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene && s.children.length > 20) W.sc = s; const t0 = performance.now(); const x = Or(s, c); if (window.__DOPPIO1422) Or(s, c); if (W.mis) { const g = rr.getContext(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, W.px || (W.px = new Uint8Array(4))); W.ms.push(performance.now() - t0); } W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1752'; el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:758px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(Spogliatoio854, { club, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby', compagni: ['Marin','Bertelli','Costa','Ruggeri','Sala','Donadel','Pinto','Moretti','Villa','Greco'].map((n, i) => ({ name: 'A. ' + n, num: [1, 2, 3, 4, 5, 6, 7, 8, 10, 11][i] })) })); return true;
  }, CLUB);
  await page.waitForFunction(() => window.__CPM_G854 && window.__CPM_G854.pronta && window.__CPM_G854.tScena >= 1 && window.__R1752.n > 3, null, { timeout: 120000 });
  /* [giro 2415] si aspetta che il velo nero si alzi, non tre secondi: sul banco carico la foto era nera e il guardiano rosso senza motivo */
  /* [riparato dopo il 3334] il velo di oggi non e' nero ma un disegno di stadio: si chiede al gioco se e' ancora su */
  await page.waitForFunction(() => !_veloAttivo1029(), null, { timeout: 60000, polling: 300 }); await sleep(1500);
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 384, height: 758 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, mont: m, soffitto: gradiente(png, 0.10, 0.30), armadi: gradiente(png, 0.38, 0.50), ombra: luce(png, 0.59, 0.602, 0.65, 0.71) };
  Object.assign(R, await page.evaluate(async () => { const S = { pronta: true, corpi: 0 }; const fin = [];
    /* [giro 1422 · PO-1649] COSTO DEL DISEGNO: 3 s di assestamento, poi 12 s in cui ogni disegno e' seguito dalla lettura di un pixel (aspetta che la scheda grafica abbia
       finito); la mediana in ms e' il costo della scena. Il conteggio dei fotogrammi resta stampato ma non giudica: col Chrome 161 del runner le
       finestre da 3 s ballano del 40% (verde 5 -> 8,3, rosso 5,7 -> 11,7 nella stessa corsa) e il migliore di quattro prendeva i picchi. */
    const W = window.__R1752; await new Promise(r => setTimeout(r, 3000)); W.ms = []; W.mis = 1; await new Promise(r => setTimeout(r, 8000)); W.mis = 0; const ms = W.ms.slice().sort((a, b) => a - b);
    S.msDis = ms.length ? +ms[ms.length >> 1].toFixed(1) : null; S.nDis = ms.length; for (let k = 0; k < 2; k++) { const n0 = window.__R1752.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1752.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { msDis: S.msDis, nDis: S.nDis, pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: window.__CPM_SPOG1752 || null, calls: window.__R1752.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1752.sc) window.__R1752.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  /* due passate alternate, si tiene il disegno piu' veloce di ogni braccio: il rumore del banco puo' solo allungare un disegno (stesso codice 80 e 95 ms) */
  const V = await braccio(false), Rr = await braccio(true), V2 = await braccio(false), R2 = await braccio(true), Dp = await braccio(false, true);
  V.msDis = Math.min(V.msDis, V2.msDis); Rr.msDis = Math.min(Rr.msDis, R2.msDis);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  const w = V.arredi; if (!(w && w.sportelli === 11 && w.legni >= 40 && w.pieghe >= 15 && w.ombre && w.isola)) no(`A verde: ${JSON.stringify(w)}`);
  if (!(V.ombra <= Rr.ombra * 0.85)) no(`C ombra sotto la panca: verde ${V.ombra} > 0,85 x rosso ${Rr.ombra}`); else console.log(`C ombra: verde ${V.ombra} rosso ${Rr.ombra}`);
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  for (const k of ['soffitto', 'armadi']) if (!(V[k] >= SOGLIA_B[k] * Rr[k])) no(`B ${k}: verde ${V[k]} < ${SOGLIA_B[k]} x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(1)})`);
  if (!(V.calls <= Rr.calls + 8)) no(`D chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls} + 8`);
  /* coordinatore 21/12 16:44: costo di ogni scena sotto il 15%. Dal giro 1422 si giudica sul costo del disegno (verde <= rosso / 0,85, stesso tetto),
     e un terzo braccio, il verde che disegna DUE volte ogni fotogramma, deve uscire rosso: e' la prova che la misura vede un costo. */
  if (!(V.nDis >= 10 && Rr.nDis >= 10 && Dp.nDis >= 10)) no(`D disegni misurati troppo pochi: ${V.nDis} / ${Rr.nDis} / ${Dp.nDis}`);
  if (!(V.msDis <= Rr.msDis / 0.85)) no(`D disegno: verde ${V.msDis} ms > rosso ${Rr.msDis} / 0,85`);
  if (!(Dp.msDis > Rr.msDis / 0.85)) no(`D la misura non vede il costo: verde col disegno doppio ${Dp.msDis} ms <= rosso ${Rr.msDis} / 0,85`);
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.6)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,6`);
  console.log(`D costo: disegno ${V.msDis} vs ${Rr.msDis} ms (doppio ${Dp.msDis}) · chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'spogliatoio-1752: VERDE' : 'spogliatoio-1752: ROSSO'); process.exit(ok ? 0 : 1);
