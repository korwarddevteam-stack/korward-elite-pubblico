#!/usr/bin/env node
/* [giro 1774 · PO-2001, Antonio 24/12 «migliora tutti i dettagli 3D»] GUARDIANO: IL RITIRO DA VICINO. Ritiro aperto dal percorso vero (apriRitiro del giro 489),
   384 x 758 (telefono di Antonio), corpi accesi, di giorno, verde e rosso (window.__CPM_NO_G1774) alternati due volte (V-R-R-V): per i fotogrammi si tiene il giro
   migliore. Misure, 4 s dopo la rivelazione dei volti:
   (A) testimone __CPM_RIT1774: abeti, chiome, colline, nuvole, sagome, striscione col nome (rosso: assente);
   (B) sulla foto: gradiente medio di luminanza sugli alberi; COLLINE verdi e non turchesi (rosso meno blu dei punti: verde > 0, rosso < -10);
   (C) COSTO: chiamate <= rosso + 8, fotogrammi >= 0,85 x rosso, trame entro +1,0 Mpx, heap dopo raccolta entro +15 MB;
   (D) la PANCA della foto non sta in porta durante i tiri (rosso: c'e'). Foto in out/ritiro-1774/. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, clicca } from './misura-489.mjs';
const OUT = new URL('./out/ritiro-1774/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0, x1) {
  const { width: w, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = y0; y < y1 - 1; y++) for (let x = x0; x < x1 - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(rosso, tiri) {
  const { ctx, page, err, ok } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_NO_G1797: true, __CPM_NO_G2413: true,/* [giro 2417] ritiro del club medio: nel grande la tribuna coperta sta davanti agli alberi misurati qui */ __CPM_NO_G1911: true,/* [giro 1911] paesaggio fisso «collina»: la stagione 6 del salvataggio e' Pineta Alta, quasi solo abeti, e (A) conta le chiome delle latifoglie */ ...(rosso ? { __CPM_NO_G1774: 1 } : {}) }, { viewport: { width: 384, height: 758 } });
  const s = await attendiPronta(page);
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => { const W = window.__W1774 = { n: 0 }; const r = window.__R1182; if (!r) return; const Or = r.render.bind(r); r.render = function (sc, c) { W.n++; if (sc && sc.isScene) W.sc = sc; const x = Or(sc, c); W.calls = Math.max(W.calls || 0, r.info.render.calls);/* [giro 3390] il massimo di tutto il giro: un fotogramma solo cadeva in due momenti diversi della ripresa (corpi dentro o fuori quadro) e dava 167 contro 145; nello stesso istante sono 171 contro 167 */ return x; }; });
  await sleep(4000);
  const box = await page.evaluate(() => { const c = document.querySelector('[data-cpm=ritiro489] canvas') || [...document.querySelectorAll('canvas')].sort((a, b) => b.clientWidth * b.clientHeight - a.clientWidth * a.clientHeight)[0]; if (!c) return null; const r = c.getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }; });
  const f = `${OUT}${rosso ? 'rosso' : 'verde'}.png`; await page.screenshot({ path: f });
  const png = PNG.sync.read(fs.readFileSync(f)); const R = { rosso, ok, pronta: !!(s && s.pronta), box };
  if (box) { const Y = k => Math.round(box.y + box.h * k), X = k => Math.round(box.x + box.w * k);
    R.alberi = gradiente(png, Y(0.14), Y(0.42), X(0), X(0.36)); let q = 0, m = 0; for (let y = Y(0.30); y < Y(0.34); y++)/* [giro 3390] la ripresa d'apertura inquadra piu' in alto: a 0,20-0,26 c'era il cielo, le colline stanno a 0,30-0,34 */ for (let x = X(0.66); x < X(0.76); x++) { const i = (y * png.width + x) * 4; q += png.data[i] - png.data[i + 2]; m++; } R.rossoBlu = +(q / m).toFixed(1); }
  Object.assign(R, await page.evaluate(async () => { const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__W1774.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__W1774.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti */
    return { arredi: window.__CPM_RIT1774 || null, calls: window.__W1774.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null,
      mpx: (() => { const tx = new Set(); let px = 0; if (window.__W1774.sc) window.__W1774.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  if (tiri) { for (let k = 0; k < 9; k++) { if (await page.evaluate(() => (window.__CPM_R518 || {}).scena) === 'tiri') { R.tiri = 1; break; } await clicca(page, '^Avanti'); await sleep(1800); }
    R.panca = await page.evaluate(() => { const S = (window.__CPM_R481_DBG || {}).S; return S && S.panca ? S.panca.visible : null; }); await page.screenshot({ path: f.replace('.png', '-tiri.png') }); }
  R.pe = err; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false, true), Rr = await braccio(true, true), R2 = await braccio(true), V2 = await braccio(false);
  for (const x of [V, Rr, R2, V2]) { if (!x.ok || !x.pronta || !x.box) no('ritiro non aperto'); if (x.pe.length) no('errori di pagina: ' + x.pe[0]); }
  const A = V.arredi; if (!(A && A.abeti > 30 && A.chiome > 30 && A.colline >= 10 && A.nuvole >= 8 && A.sagome === 5 && /^FORZA .{3,}/.test(A.striscione))) no(`A verde: ${JSON.stringify(A)}`); else console.log(`A: ${JSON.stringify(A)}`);
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  if (!(V.alberi >= 1.25 * Rr.alberi)) no(`B alberi: verde ${V.alberi} < 1,25 x rosso ${Rr.alberi}`); else console.log(`B alberi: ${V.alberi} contro ${Rr.alberi}`);
  if (!(V.rossoBlu > 0 && Rr.rossoBlu < -10)) no(`B colline rosso meno blu: ${V.rossoBlu} contro ${Rr.rossoBlu}`); else console.log(`B colline rosso meno blu: ${V.rossoBlu} contro ${Rr.rossoBlu}`);
  if (!V.tiri || !Rr.tiri) no('D scena dei tiri non raggiunta (non giudicato)'); if (V.panca !== false || Rr.panca !== true) no(`D panca in porta: verde ${V.panca}, rosso ${Rr.panca}`); else console.log('D panca fuori dalla porta durante i tiri; nel rosso e\' dentro');
  for (const [x, y] of [[V, V2], [Rr, R2]]) x.calls = Math.max(x.calls, y.calls);
  const fv = Math.max(V.fps, V2.fps), fr = Math.max(Rr.fps, R2.fps), hv = Math.min(V.heapMB, V2.heapMB), hr = Math.min(Rr.heapMB, R2.heapMB);
  if (!(V.calls <= Rr.calls + 8)) no(`C chiamate ${V.calls} > ${Rr.calls} + 8`); if (!(fv >= 0.85 * fr)) no(`C fotogrammi ${fv} < 0,85 x ${fr}`);
  if (!(hv <= hr + 15)) no(`C heap ${hv} > ${hr} + 15 MB`); if (!(V.mpx <= Rr.mpx + 1.0)) no(`C trame ${V.mpx} > ${Rr.mpx} + 1,0 Mpx`);
  console.log(`C: chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${fv} vs ${fr} · trame ${V.mpx} vs ${Rr.mpx} Mpx · heap ${hv} vs ${hr} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'ritiro-1774: VERDE' : 'ritiro-1774: ROSSO'); process.exit(ok ? 0 : 1);
