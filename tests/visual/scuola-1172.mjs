#!/usr/bin/env node
/* [giro 1172 · PO-1398, Antonio 21/12 14:27 «alle scene 3D aumenta e migliora i dettagli, devono essere di qualità, credibili e realistici»]
   GUARDIANO: LA SCUOLA CALCIO SI GIOCA IN UN CAMPETTO VERO. La scena ImpegnoStage863 (tipo «scuola») montata da sola a tutto schermo come
   nel gioco (412 x 915), corpi accesi, due bracci su pagine nuove: verde e rosso (window.__CPM_NO_G1172 = coni verdi e prato piatto di prima).
   Misure a 10 s (la camera e' arrivata):
   (A) testimone __CPM_IMP863.scuola1172: oggetti aggiunti (verde >= 20, rosso 0);
   (B) DETTAGLIO nella fascia degli alberi (righe 22-38%: chiome a ciuffi, casetta, rete) e sul prato davanti (righe 72-98%: fili d'erba,
       scaletta, dischetti, palloni): gradiente medio di luminanza, verde almeno 1,6 volte il rosso;
   (C) i corpi ci sono tutti come nel rosso;
   (D) COSTO: chiamate di disegno (al massimo 6 in piu' del rosso) e triangoli (al massimo 21.000 in piu'), giro 3370; fotogrammi mai sotto 0,70 x rosso; texture
       entro +1,0 Mpx dal rosso; heap dopo due raccolte forzate (--expose-gc) entro +15 MB dal rosso. Errori di pagina = rosso.
       Foto in out/scuola-1172/{verde,rosso}.png. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/scuola-1172/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const PROVA = process.env.CPM_ROSSO1172 || '';/* [giro 3370] prova del rosso del punto D: 'triangoli' = una maglia della scena disegnata due volte · 'chiamate' = otto oggetti in piu' */
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function gradiente(png, y0, y1, x0 = 0, x1 = 1) {
  const { width: w, height: h, data: d } = png; const L = (x, y) => { const i = (y * w + x) * 4; return 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; };
  let s = 0, n = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = Math.floor(w * x0); x < Math.floor(w * x1) - 1; x++) { const l = L(x, y); s += Math.abs(L(x + 1, y) - l) + Math.abs(L(x, y + 1) - l); n++; }
  return +(s / n).toFixed(2);
}
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_NO_G1770 = 1; });/* il giro 1770 ha il suo guardiano */
  await page.addInitScript(() => { window.__CPM_NO_G2447 = 1; });/* [giro 2447] il costo degli arredi si confronta dalla camera su cui e' tarato: da vicino il braccio spoglio corre di piu' e il rapporto cambia senza che il verde rallenti */
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1172 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const m = await page.evaluate((club) => {
    const W = window.__R1172 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const z = Or(s, c); if (s === W.sc && rr.info.render.calls > 5) { W.dis = rr.info.render.calls; W.tri = rr.info.render.triangles; } return z; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.id = 'banco1172'; el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:915px;background:#000;overflow:hidden';
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(ImpegnoStage863, { tipo: 'scuola', club, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 })); return true;
  }, CLUB);
  await page.waitForFunction(() => window.__CPM_IMP863 && window.__CPM_IMP863.pronta && performance.now() - window.__CPM_IMP863.t0 > 10000, null, { timeout: 120000 }).catch(() => {});
  if (!rosso && PROVA) await page.evaluate(q => { const s = window.__R1172.sc; if (q === 'triangoli') { let k = null; s.traverseVisible(o => { if (o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh) { const g = o.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / 3; if (n > 3000 && n < 9000 && (!k || n > k[1])) k = [o, n]; } }); s.add(k[0].clone()); } else for (let i = 0; i < 8; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), new THREE.MeshBasicMaterial()); m.position.set(-1 + i * 0.25, 0.1, 0); m.frustumCulled = false; s.add(m); } }, PROVA);
  const f = new URL(rosso ? 'rosso.png' : 'verde.png', OUT).pathname;
  await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 412, height: 915 } });
  const png = PNG.sync.read(fs.readFileSync(f));
  const R = { rosso, mont: m, alberi: gradiente(png, 0.22, 0.38), prato: gradiente(png, 0.72, 0.98) };
  Object.assign(R, await page.evaluate(async () => { const S = window.__CPM_IMP863 || {}; const fin = []; for (let k = 0; k < 4; k++) { const n0 = window.__R1172.n; await new Promise(r => setTimeout(r, 3000)); fin.push((window.__R1172.n - n0) / 3); }/* [1172b] il migliore di quattro finestre: il banco condiviso rallenta a scatti, il costo vero e' quello senza disturbi */
    return { dis: window.__R1172.dis, tri: window.__R1172.tri, pronta: !!S.pronta, corpi: S.corpi, clip: S.clip, arredi: S.scuola1172, fps: +Math.max(...fin).toFixed(1), fin: fin.map(v => +v.toFixed(1)), heapMB: (window.gc && (window.gc(), window.gc()), performance.memory) ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null, mpx: (() => { const tx = new Set(); let px = 0; if (window.__R1172.sc) window.__R1172.sc.traverse(o => { if (o.isMesh) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; }); return +(px / 1e6).toFixed(2); })() }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false), Rr = await braccio(true);
  if (V.pe.length || Rr.pe.length) no('errori di pagina: ' + (V.pe[0] || Rr.pe[0]));
  if (!V.pronta || !Rr.pronta || !(V.corpi >= 1)) no('scena non pronta (non giudicato)');
  if (!(V.arredi >= 20)) no(`A verde: arredi ${JSON.stringify(V.arredi)} < 20`);
  if (Rr.arredi !== 0) no(`A rosso: arredi ${JSON.stringify(Rr.arredi)} (atteso 0)`);
    for (const k of ['alberi', 'prato']) if (!(V[k] >= 1.6 * Rr[k])) no(`B ${k}: verde ${V[k]} < 1,6 x rosso ${Rr[k]}`); else console.log(`B ${k}: verde ${V[k]} rosso ${Rr[k]} (x${(V[k] / Math.max(0.01, Rr[k])).toFixed(1)})`);
  if (V.corpi !== Rr.corpi) no(`C corpi: verde ${V.corpi} rosso ${Rr.corpi}`);
  /* [giro 3370, PO-3597] il costo si giudica su cio' che la scena disegna, uguale a ogni giro: chiamate e triangoli in piu' degli arredi (misurati 1 e 18.763). I fotogrammi al secondo ballavano sul filo:
     stessa scena, stesso banco, rapporto da 0,77 a 0,86 in otto giri, uguale sulla versione di ieri; sotto 0,70 resta un rosso, cioe' un rallentamento vero. */
  if (!(V.dis > 5 && Rr.dis > 5 && V.tri > 1000 && Rr.tri > 1000)) no('D disegno non giudicato'); else { if (V.dis > Rr.dis + 6) no(`D chiamate: verde ${V.dis} > rosso ${Rr.dis} + 6`); if (V.tri > Rr.tri + 21000) no(`D triangoli: verde ${V.tri} > rosso ${Rr.tri} + 21000`); }
  if (!(V.fps >= 0.70 * Rr.fps)) no(`D fotogrammi: verde ${V.fps} < 0,70 x rosso ${Rr.fps}`);
  if (V.heapMB != null && Rr.heapMB != null && V.heapMB > Rr.heapMB + 15) no(`D heap dopo la raccolta: verde ${V.heapMB} MB > rosso ${Rr.heapMB} + 15`);
  if (!(V.mpx <= Rr.mpx + 1.0)) no(`D texture: verde ${V.mpx} Mpx > rosso ${Rr.mpx} + 1,0`);
  console.log(`D costo: chiamate ${V.dis} vs ${Rr.dis} · triangoli ${V.tri} vs ${Rr.tri} · fotogrammi/s ${V.fps} vs ${Rr.fps} · texture ${V.mpx} vs ${Rr.mpx} Mpx · heap ${V.heapMB} vs ${Rr.heapMB} MB`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'scuola-1172: VERDE' : 'scuola-1172: ROSSO'); process.exit(ok ? 0 : 1);
