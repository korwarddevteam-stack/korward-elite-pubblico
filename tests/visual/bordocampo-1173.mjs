#!/usr/bin/env node
/* [giro 1173 · PO-1399, Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»;
   coordinatore 21/12 16:44 «tieni il costo di ogni scena sotto circa il 15%»]
   GUARDIANO: IL BORDO CAMPO HA UNA PANCHINA VERA. La scena BordoCampoStage876 montata da sola nel suo riquadro del gioco (412 x 421, il 46%
   dei 915 del telefono), corpi accesi, due bracci su pagine nuove: verde e rosso (window.__CPM_NO_G1173 = sedili a scatola, vetro senza
   telaio, prato a macchie, sacca a palla, palazzina a scatola). Misure a 10 s (la camera e' arrivata):
   (A) testimone __CPM_BC876W.bordo1173: 6 sedili a guscio e almeno 40 pezzi aggiunti (rosso: assente);
   (B) DETTAGLIO sulla panchina (righe 48-80%, colonne 35-100%: sedili, profili, borracce) e sul prato davanti (righe 88-99%, colonne 42-100%: senza le scarpe del mister): gradiente medio
       di luminanza, verde almeno SOGLIA_B volte il rosso;
   (C) i corpi ci sono tutti come nel rosso;
   (D) COSTO: chiamate di disegno verde <= rosso; fotogrammi (il migliore di quattro finestre da 3 s) verde >= 0,85 x rosso; texture entro
       +1,0 Mpx dal rosso; heap dopo due raccolte forzate (--expose-gc) entro +15 MB dal rosso. Errori di pagina = rosso.
       Foto in out/bordocampo-1173/{verde,rosso}.png. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/bordocampo-1173/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SOGLIA_B = { panchina: 2.0, prato: 2.0 };/* prima misura: panchina 9,96 vs 3,39 (x2,9), prato 6,84 vs 2,39 (x2,9) */
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0 = 0, x1 = 1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_NO_G1756 = 1; window.__CPM_NO_G1901 = 1; });/* [giro 1756] le foglie vere si giudicano in alberi-1756 */
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1173 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate((club) => {
    const W = window.__R1173 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1173'; el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:421px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(BordoCampoStage876, { club, coachName: 'Rinaldi' })); return true;
  }, CLUB);
  await page.waitForFunction(() => window.__CPM_BC876W && window.__CPM_BC876W.pronta && window.__CPM_BC876W.t > 9, null, { timeout: 120000 }).catch(() => {});
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 412, height: 421 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, mont: m, panchina: gradiente(png, 0.48, 0.80, 0.35, 1), prato: gradiente(png, 0.88, 0.99, 0.42, 1)/* [giro 3161] solo erba: le scarpe del mister (bianche e nere, uguali nei due bracci) alzavano anche il rosso */ };
  Object.assign(R, await page.evaluate(async () => { const S = window.__CPM_BC876W || {}; const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__R1173.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1173.n - n0) / 3); }/* il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: S.bordo1173 || null, calls: window.__R1173.calls, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1173.sc) window.__R1173.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  if (!V.pronta || !Rr.pronta || !(V.corpi >= 1)) no('scena non pronta (non giudicato)');
  if (!(V.arredi && V.arredi.sedili === 6 && V.arredi.pezzi >= 40)) no(`A verde: ${JSON.stringify(V.arredi)} (attesi 6 sedili e >= 40 pezzi)`);
  if (Rr.arredi) no(`A rosso: ${JSON.stringify(Rr.arredi)} (atteso assente)`);
  for (const k of ['panchina', 'prato']) if (!(V[k] >= SOGLIA_B[k] * Rr[k])) no(`B ${k}: verde ${V[k]} < ${SOGLIA_B[k]} x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(1)})`);
  if (V.corpi !== Rr.corpi) no(`C corpi: verde ${V.corpi} rosso ${Rr.corpi}`);
  if (!(V.calls <= Rr.calls)) no(`D chiamate di disegno: verde ${V.calls} > rosso ${Rr.calls}`);
  if (!(V.fps >= 0.85 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,85 x rosso ${Rr.fps}`);/* coordinatore 21/12 16:44: costo di ogni scena sotto il 15% */
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.0)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,0`);
  console.log(`D costo: chiamate ${V.calls} vs ${Rr.calls} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'bordocampo-1173: VERDE' : 'bordocampo-1173: ROSSO'); process.exit(ok ? 0 : 1);
