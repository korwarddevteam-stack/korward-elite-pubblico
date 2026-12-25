#!/usr/bin/env node
/* [giro 2416 · PO-2643] GUARDIANO: L'UFFICIO DEL MISTER E QUELLO DELLA FIRMA CAMBIANO COL CLUB. Le due scene nel loro riquadro vero sul telefono di
   Antonio (mister 384 x 318, firma 384 x 461), corpi accesi, fotografate allo stesso istante di scena: club piccolo (p 45), medio (p 70), grande (p 88)
   e il rosso (window.__CPM_NO_G2413 col piccolo).
   (A) testimone: livello giusto in ogni braccio, col rosso la stanza e' una sola; (B) le tre stanze si distinguono a colpo d'occhio (colore medio di
   pareti e scrivania); il medio e il rosso col piccolo sono la stessa stanza di prima; (C) COSTO: chiamate e triangoli non oltre la stanza di prima
   (+4 e +3%), un disegno non oltre il 15% in piu' (migliore di due giri in ordine rovesciato); (D) mani del mister sul piano come prima.
   CPM_FOTO=1 = solo foto. Foto in out/ufficio-2416/. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/ufficio-2416/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CL = p => ({ id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p, lg: 'ita', nat: '🇮🇹' });
const TR = [{ type: 'league', club: 'Atletico Valdora', season: 2 }, { type: 'cup', club: 'Atletico Valdora', season: 3 }];
const SCENE = {
  uff: { comp: 'UfficioStage862', h: 318, t: [9], w: '__CPM_UFF862', p: c => ({ club: c, coachName: 'Mister Conti', tema: 'fiducia' }), zone: { muro: [0.02, 0.10, 0.25, 0.65], scrivania: [0.86, 0.99, 0.05, 0.95] } },
  firma: { comp: 'FirmaStage1019', h: 461, t: [0.5, 7.6], w: '__CPM_F1019', p: c => ({ club: c, tipo: 'rinnovo', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9, trofei: TR }), zone: { muro: [0.02, 0.98, 0.0, 1.0], scrivania: [0.6, 0.95, 0.4, 0.95] } },
};
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
const media = (png, [y0, y1, x0, x1]) => { const { width: w, height: h, data: d } = png, s = [0, 0, 0]; let n = 0; for (let y = Math.floor(h * y0); y < h * y1 - 1; y++) for (let x = Math.floor(w * x0); x < w * x1 - 1; x++) { const i = (y * w + x) * 4; s[0] += d[i]; s[1] += d[i + 1]; s[2] += d[i + 2]; n++; } return s.map(v => Math.round(v / n)); };
const dist = (a, c) => Math.round(Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]));
async function braccio(k, nome, p, rosso, giro = 0) {
  const S = SCENE[k], ctx = await b.newContext({ viewport: { width: 384, height: S.h }, deviceScaleFactor: process.env.CPM_FOTO ? 2 : 1 }), page = await ctx.newPage(); await installCdnRoutes(page);
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G2413 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  await page.evaluate(({ comp, props, h }) => {
    const W = window.__R2416 = { n: 0 }, Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o), Or = rr.render.bind(rr); rr.render = function (s, c) { const x = Or(s, c); if (s && s.isScene && !s.userData.sagome1895) { W.n++; W.sc = s; W.cam = c; W.rr = rr; W.or = Or; W.calls = rr.info.render.calls; W.tri = rr.info.render.triangles; } return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.style.cssText = `position:fixed;left:0;top:0;width:384px;height:${h}px;background:#000;overflow:hidden`;
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(eval(comp), props));
  }, { comp: S.comp, props: S.p(CL(p)), h: S.h });
  const R = { k, nome, foto: [] };
  for (const t of S.t) {
    await page.waitForFunction(([w, t]) => window[w] && window[w].corpi > 0 && window[w].t > t, [S.w, t], { timeout: 60000 });
    const f = new URL(`${k}-${nome}-${t}.png`, OUT).pathname; await page.screenshot({ path: f });
    if (!R.z) { const png = PNG.sync.read(fs.readFileSync(f)); R.z = {}; for (const [n, z] of Object.entries(S.zone)) R.z[n] = media(png, z); }
  }
  Object.assign(R, await page.evaluate(async w => {
    const W = window.__R2416, s = window[w], g = W.rr.getContext(), px = new Uint8Array(4), T = [];
    for (let j = 0; j < 8; j++) { const t0 = performance.now(); W.or(W.sc, W.cam); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); T.push(performance.now() - t0); await new Promise(r => setTimeout(r, 30)); }
    return { liv: s.g2416 || null, calls: W.calls, tri: W.tri, ms: +Math.min(...T).toFixed(1), mani: s.mani1026 ? s.mani1026.min : null };
  }, S.w));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
const B = [['piccolo', 45], ['medio', 70], ['grande', 88], ['prima', 45, true]];
try {
  for (const k of (process.env.CPM_SOLO ? [process.env.CPM_SOLO] : Object.keys(SCENE))) {
    const R = {}; for (const x of B) R[x[0]] = await braccio(k, ...x);
    for (const x of Object.values(R)) if (x.pe.length) no(`${k} ${x.nome}: errore di pagina ${x.pe[0]}`);
    if (process.env.CPM_FOTO) continue;
    ['piccolo', 'medio', 'grande'].forEach((n, i) => { if (!R[n].liv || R[n].liv.liv !== i) no(`A ${k} ${n}: livello ${JSON.stringify(R[n].liv)} (atteso ${i})`); });
    if (!R.prima.liv || R.prima.liv.liv !== 1) no(`A ${k} rosso: ${JSON.stringify(R.prima.liv)} (attesa la stanza di prima)`);
    for (const [a, c] of [['piccolo', 'medio'], ['grande', 'medio'], ['piccolo', 'grande']]) { const d = Math.max(...Object.keys(R[a].z).map(z => dist(R[a].z[z], R[c].z[z]))); if (d < 16) no(`B ${k}: ${a} e ${c} si somigliano (scarto ${d}, atteso 16)`); else console.log(`B ${k}: ${a}/${c} scarto ${d}`); }
    { const d = Math.max(...Object.keys(R.medio.z).map(z => dist(R.medio.z[z], R.prima.z[z]))); if (d > 6) no(`B ${k}: il medio non e' piu' la stanza di prima (scarto ${d})`); }
    for (const x of [...B].reverse()) { const r = await braccio(k, ...x); R[x[0]].ms = Math.min(R[x[0]].ms, r.ms); }
    for (const n of ['piccolo', 'medio', 'grande']) { const v = R[n], q = R.prima; if (v.calls > q.calls + 4) no(`C ${k} ${n}: chiamate ${v.calls} contro ${q.calls}`); if (v.tri > q.tri * 1.03) no(`C ${k} ${n}: triangoli ${v.tri} contro ${q.tri}`); if (v.ms > q.ms * 1.15) no(`C ${k} ${n}: ${v.ms} ms contro ${q.ms}`); if (q.mani != null && Math.abs(v.mani - q.mani) > 0.01) no(`D ${k} ${n}: mani ${v.mani} contro ${q.mani}`); }
    console.log(`C ${k}: ` + B.map(([n]) => `${n} ${R[n].calls} ch ${R[n].tri} tri ${R[n].ms} ms`).join(' · '));
  }
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'ufficio-2416: VERDE' : 'ufficio-2416: ROSSO'); process.exit(ok ? 0 : 1);
