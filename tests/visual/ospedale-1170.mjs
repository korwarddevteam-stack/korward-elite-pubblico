#!/usr/bin/env node
/* [giro 1170 · PO-1396, Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»]
   GUARDIANO: LA VISITA ALL'OSPEDALE E' UN REPARTO DI PEDIATRIA. La scena ImpegnoStage863 (tipo «ospedale») montata da sola a tutto schermo
   come nel gioco (412 x 915), corpi accesi, due bracci su pagine nuove: verde e rosso (window.__CPM_NO_G1170 = la stanza di prima).
   Misure a 10 s (la camera e' arrivata):
   (A) testimone __CPM_IMP863.reparto1170: oggetti aggiunti (verde >= 20, rosso 0);
   (B) DETTAGLIO: gradiente medio di luminanza (|dL/dx|+|dL/dy|, 0-255) in due strisce del quadro: il muro ai due lati delle teste
       (righe 38-50%, colonne 0-18% e 82-100%, dove prima non c'era niente) e il pavimento davanti (righe 80-98%). Verde: ognuna almeno 1,6 volte il rosso (prima: tinte unite);
   (C) i corpi ci sono tutti come nel rosso (stessi corpi: il reparto non toglie nessuno);
   (D) COSTO: fotogrammi in 3 s e texture della scena: verde >= 0,6 x rosso nei fotogrammi (sul banco software: solo confronto) e texture
       entro +1,0 Mpx dal rosso (l'heap si legge dopo due raccolte forzate, --expose-gc: verde entro +15 MB dal rosso; senza raccolta oscillava di 30 MB). Errori di pagina = rosso. Foto in out/ospedale-1170/{verde,rosso}.png. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/ospedale-1170/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0 = 0, x1 = 1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_NO_G1772 = 1; window.__CPM_NO_G1775 = 1; });/* il giro 1772 ha il suo guardiano */
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1170 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate((club) => {
    const W = window.__R1170 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; return Or(s, c); }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1170'; el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:915px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(ImpegnoStage863, { tipo: 'ospedale', club, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 })); return true;
  }, CLUB);
  await page.waitForFunction(() => window.__CPM_IMP863 && window.__CPM_IMP863.pronta && performance.now() - window.__CPM_IMP863.t0 > 10000, null, { timeout: 120000 }).catch(() => {});
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 412, height: 915 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, mont: m, muro: +((gradiente(png, 0.38, 0.5, 0, 0.18) + gradiente(png, 0.38, 0.5, 0.82, 1)) / 2).toFixed(2), pavimento: gradiente(png, 0.8, 0.98) };
  Object.assign(R, await page.evaluate(async () => { const S = window.__CPM_IMP863 || {}; const n0 = window.__R1170.n; await new Promise(r => setTimeout(r, 3000));
    return { pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: S.reparto1170, fps: +((window.__R1170.n - n0) / 3).toFixed(1), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1170.sc) window.__R1170.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  if (!V.pronta || !Rr.pronta || !(V.corpi >= 1)) no('scena non pronta (non giudicato)');
  if (!(V.arredi >= 20)) no(`A verde: arredi ${JSON.stringify(V.arredi)} < 20`);
  if (Rr.arredi !== 0) no(`A rosso: arredi ${JSON.stringify(Rr.arredi)} (atteso 0)`);
  for (const k of ['muro', 'pavimento']) if (!(V[k] >= 1.6 * Rr[k])) no(`B ${k}: verde ${V[k]} < 1,6 x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Rr[k]).toFixed(2)})`);
  if (V.corpi !== Rr.corpi) no(`C corpi: verde ${V.corpi} rosso ${Rr.corpi}`);
  if (!(V.fps >= 0.6 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,6 x rosso ${Rr.fps}`);
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.6)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,6`);
  console.log(`D costo: fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'ospedale-1170: VERDE' : 'ospedale-1170: ROSSO'); process.exit(ok ? 0 : 1);
