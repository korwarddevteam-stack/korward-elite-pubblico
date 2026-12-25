#!/usr/bin/env node
/* [giro 2417 · PO-2644] GUARDIANO: IL RITIRO CAMBIA COL CLUB. La scena vera del ritiro (idea «campo») nel suo riquadro sul telefono di Antonio
   (356 x 205), corpi accesi, di giorno: club piccolo (p 45), medio (p 70), grande (p 88) e il rosso (window.__CPM_NO_G2413 col piccolo).
   (A) testimone: livello giusto, col rosso il ritiro e' uno solo; (B) pochi curiosi nel piccolo, tribuna solo negli altri due; prato di colore
   diverso (scarto medio punto per punto del disegno del campo: gli scacchi del grande si perdono in una media sola); medio e rosso identici; (C) COSTO: chiamate e triangoli non oltre il ritiro di prima (+4 e +3%), un
   disegno non oltre il 15% in piu'. CPM_FOTO=1 = solo foto (CPM_MODI=arrivo,vivo,…; CPM_TOD=day|dusk). Foto in out/ritiro-2417/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/ritiro-2417/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CL = p => ({ id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p, lg: 'ita', nat: '🇮🇹' });
const FOTO = !!process.env.CPM_FOTO, MODI = (process.env.CPM_MODI || 'coni').split(','), TOD = process.env.CPM_TOD || 'day';
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
async function braccio(nome, p, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 260 }, deviceScaleFactor: FOTO ? 2 : 1 }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(([r, t]) => { if (r) window.__CPM_NO_G2413 = 1; window.__CPM_TOD = t; }, [rosso, TOD]);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160))); page.on('console', m => { if (/ritiro\d+/.test(m.text())) pe.push(m.text().slice(0, 160)); });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  await page.evaluate(({ props, modi }) => {
    const W = window.__R2417 = { n: 0 }, Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o), Or = rr.render.bind(rr); rr.render = function (s, c) { const x = Or(s, c); if (s && s.isScene && s.getObjectByName('arredi518')) { W.n++; W.sc = s; W.cam = c; W.rr = rr; W.or = Or; W.calls = rr.info.render.calls; W.tri = rr.info.render.triangles; } return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:221px;background:#000;overflow:hidden';
    document.body.appendChild(el); const root = ReactDOM.createRoot(el), C = eval('RitiroStage481'); window.__modo = m => root.render(React.createElement(C, { ...props, modo: m })); window.__modo(modi[0]);
  }, { props: { club: CL(p), avatarId: 3, idea: 'campo', stagione: 1, heroNum: 9, plan: { hotel: 'Hotel Belvedere', sponsor: 'Aurora Bike', loc: { n: 'Valdora' } } }, modi: MODI });
  const R = { nome };
  for (const m of MODI) {
    await page.evaluate(m => window.__modo(m), m);
    await page.waitForFunction(() => window.__CPM_R481 && window.__CPM_R481.corpi > 10 && window.__CPM_R518 && window.__CPM_R518.g701.tifosi > 0, null, { timeout: 70000 });
    await page.waitForFunction(n => window.__R2417.n > n, await page.evaluate(() => window.__R2417.n + 14), { timeout: 60000 });
    if (FOTO) await page.locator('div >> nth=-1').page().screenshot({ path: new URL(`${nome}-${m}.png`, OUT).pathname, clip: { x: 0, y: 0, width: 384, height: 221 } });
  }
  Object.assign(R, await page.evaluate(async () => {
    const W = window.__R2417, s = W.sc, g = W.rr.getContext(), px = new Uint8Array(4), T = [], m = s.userData._campo1182.material.map.image, d = m.getContext('2d').getImageData(20, 200, 400, 380).data, col = [0, 0, 0];
    for (let i = 0; i < d.length; i += 4) for (let k = 0; k < 3; k++) col[k] += d[i + k];
    for (let j = 0; j < 8; j++) { const t0 = performance.now(); W.or(W.sc, W.cam); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); T.push(performance.now() - t0); await new Promise(r => setTimeout(r, 30)); }
    return { liv: window.__CPM_R481.g2417, calls: W.calls, tri: W.tri, ms: +Math.min(...T).toFixed(1), punti: (() => { const o = []; for (let y = 0; y < 380; y += 10) for (let x = 0; x < 400; x += 10) { const i = (y * 400 + x) * 4; o.push([d[i], d[i + 1], d[i + 2]]); } return o; })(), prato: col.map(v => Math.round(v / (d.length / 4))), ogg: window.__CPM_R518.oggetti, tifosi: window.__CPM_R518.g701.tifosi };
  }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify({ ...R, punti: undefined })); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); }, dist = (a, c) => Math.round(Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]));
const B = [['piccolo', 45], ['medio', 70], ['grande', 88], ['prima', 45, true]].filter(x => !process.env.CPM_SOLO || process.env.CPM_SOLO.split(',').includes(x[0]));
try {
  const R = {}; if (FOTO) await Promise.all(B.map(async x => { R[x[0]] = await braccio(...x); })); else for (const x of B) R[x[0]] = await braccio(...x);
  for (const x of Object.values(R)) if (x.pe.length) no(`${x.nome}: errore di pagina ${x.pe[0]}`);
  if (!FOTO) {
    ['piccolo', 'medio', 'grande'].forEach((n, i) => { if (!R[n].liv || R[n].liv.liv !== i) no(`A ${n}: livello ${JSON.stringify(R[n].liv)} (atteso ${i})`); });
    if (!R.prima.liv || R.prima.liv.liv !== 1) no(`A rosso: ${JSON.stringify(R.prima.liv)} (atteso il ritiro di prima)`);
    if (!(R.piccolo.tifosi <= 8 && !R.piccolo.ogg.tribuna)) no(`B piccolo: ${R.piccolo.tifosi} curiosi, tribuna ${R.piccolo.ogg.tribuna}`);
    for (const n of ['medio', 'grande', 'prima']) if (R[n].tifosi < 18 || !R[n].ogg.tribuna) no(`B ${n}: ${R[n].tifosi} tifosi, tribuna ${R[n].ogg.tribuna}`);
    for (const [a, c] of [['piccolo', 'medio'], ['grande', 'medio']]) { const d = Math.round(R[a].punti.reduce((q, v, i) => q + dist(v, R[c].punti[i]), 0) / R[a].punti.length); console.log(`B prato ${a}/${c} scarto ${d}`); if (d < 10) no(`B prato: ${a} e ${c} si somigliano (scarto ${d}, atteso 10)`); }
    if (dist(R.medio.prato, R.prima.prato) > 1 || R.medio.tri !== R.prima.tri) console.log('nota: medio/prima ' + R.medio.tri + '/' + R.prima.tri);
    if (dist(R.medio.prato, R.prima.prato) > 1) no('B: il medio non e\' piu\' il ritiro di prima');
    for (const x of [...B].reverse()) { const r = await braccio(...x); R[x[0]].ms = Math.min(R[x[0]].ms, r.ms); }
    for (const n of ['piccolo', 'medio', 'grande']) { const v = R[n], q = R.prima; if (v.calls > q.calls + 4) no(`C ${n}: chiamate ${v.calls} contro ${q.calls}`); if (v.tri > q.tri * 1.03) no(`C ${n}: triangoli ${v.tri} contro ${q.tri}`); if (v.ms > q.ms * 1.15) no(`C ${n}: ${v.ms} ms contro ${q.ms}`); }
    console.log('C: ' + B.map(([n]) => `${n} ${R[n].calls} ch ${R[n].tri} tri ${R[n].ms} ms`).join(' · '));
  }
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'ritiro-2417: VERDE' : 'ritiro-2417: ROSSO'); process.exit(ok ? 0 : 1);
