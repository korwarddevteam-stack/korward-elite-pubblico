#!/usr/bin/env node
/* [giro 1182 · PO-1408, Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»;
   coordinatore 21/12 16:44 «tieni il costo di ogni scena sotto circa il 15%», 17:43 «stesso metodo e stesso tetto di costo»]
   GUARDIANO: IL RITIRO. Ritiro aperto dal percorso vero (apriRitiro del giro 489, corpi accesi, 412 x 915, tramonto fisso), due bracci su
   pagine nuove: verde e rosso (window.__CPM_NO_G1182 = il ritiro di prima). Misure, foto 4 s dopo la rivelazione dei volti:
   (A) testimone __CPM_RIT1182: fili d'erba nel campo e nel prato, area di porta consumata, rete parapalloni, due torri faro, nuvole,
       colline a bosco, albergo coi balconi (rosso: assente);
   (B) DETTAGLIO: CIELO in alto nel riquadro (nuvole e torre faro) e COLLINE (bosco): gradiente medio di luminanza, verde almeno SOGLIA_B
       volte il rosso;
   (C) COSTO: chiamate di disegno verde <= rosso + 8; fotogrammi (il migliore di quattro finestre da 3 s) verde >= 0,85 x rosso; texture
       entro +1,0 Mpx dal rosso; heap dopo due raccolte forzate (--expose-gc) entro +15 MB dal rosso. Errori di pagina = rosso.
       Foto in out/ritiro-1182/{verde,rosso}.png. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta } from './misura-489.mjs';
const OUT = new URL('./out/ritiro-1182/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const SOGLIA_B = { cielo: 1.1, colline: 1.1 };
const srv = await startServer(); const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0, x1) {
  const { width: w, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = y0; y < y1 - 1; y++) for (let x = x0; x < x1 - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(rosso) {
  const { ctx, page, err, ok } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: 'dusk', __CPM_NO_G1774: 1,/* il giro 1774 ridisegna colline e nuvole: qui si giudica il 1182 da solo */ ...(rosso ? { __CPM_NO_G1182: 1 } : {}) }, { viewport: { width: 412, height: 915 } });
  const s = await attendiPronta(page);
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => { const W = window.__W1182 = { n: 0 }; const r = window.__R1182; if (!r) return; const Or = r.render.bind(r); r.render = function (sc, c) { W.n++; if (sc && sc.isScene) W.sc = sc; const x = Or(sc, c); W.calls = Math.max(W.calls || 0, r.info.render.calls);/* [giro 3340] il PICCO della finestra: la ripresa si muove e l'ultimo fotogramma dei due bracci non e' lo stesso istante (160 contro 147; nello stesso istante 185 contro 180) */ return x; }; });
  await sleep(4000);
  const box = await page.evaluate(() => { const c = document.querySelector('[data-cpm=ritiro489] canvas') || [...document.querySelectorAll('canvas')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0]; if (!c) return null; const r = c.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; });
  const f = `${OUT}${rosso ? 'rosso' : 'verde'}.png`; await page.screenshot({ path: f });
  const png = PNG.sync.read(fs.readFileSync(f)); const R = { rosso, ok, pronta: !!(s && s.pronta), box };
  if (box) { const Y = k => Math.round(box.y + box.h * k), X = k => Math.round(box.x + box.w * k);
    R.cielo = gradiente(png, Y(0.02), Y(0.22), X(0.02), X(0.98)); R.colline = gradiente(png, Y(0.22), Y(0.38), X(0.25), X(0.98)); }
  Object.assign(R, await page.evaluate(async () => { const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__W1182.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__W1182.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti */
    return { arredi: window.__CPM_RIT1182 || null, calls: window.__W1182.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
      mpx: (() => { const tx = new Set(); let px = 0; if (window.__W1182.sc) window.__W1182.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = err; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true);
  if (!V.ok || !V.pronta || !V.box) no('ritiro non aperto');
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  const A = V.arredi; if (!(A && A.erba === 1 && A.prato === 1 && A.consumo === 1 && A.rete === 1 && A.fari === 2 && A.nuvole >= 20 && A.colline >= 5 && A.albergo === 1)) no(`A verde: ${JSON.stringify(A)}`);
  else console.log(`A: ${JSON.stringify(A)}`);
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  for (const k of ['cielo', 'colline']) if (!(V[k] >= SOGLIA_B[k] * Rr[k])) no(`B ${k}: verde ${V[k]} < ${SOGLIA_B[k]} x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(1)})`);
  if (!(V.calls <= Rr.calls + 8)) no(`C chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls} + 8`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`C fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);/* coordinatore 21/12 16:44: costo di ogni scena sotto il 15% */
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`C heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.0)) no(`C texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,0`);
  console.log(`C costo: chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'ritiro-1182: VERDE' : 'ritiro-1182: ROSSO'); process.exit(ok ? 0 : 1);
