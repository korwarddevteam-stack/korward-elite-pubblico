#!/usr/bin/env node
/* [giro 1756 · PO-1983, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»] GUARDIANO: ALBERI CON LE FOGLIE al bordo campo e agli autografi. Scene vere,
   corpi accesi, due bracci alternati due volte: verde e rosso (window.__CPM_NO_G1756 = le chiome a palla). CPM_SCENE=bordo|autografi ne gira una sola.
   (A) testimone __CPM_FRONDE1756 coi ciuffi (e la siepe agli autografi); nel rosso assente;
   (B) FOGLIE: nei pixel verdi della fascia delle chiome il gradiente medio e' almeno 1,5 volte il rosso; cielo degli autografi piu' luminoso;
   (C) COSTO: chiamate +4; fotogrammi (finestra migliore) >= 0,85 x rosso; trame fuori dai corpi +0,5 Mpx; heap +15 MB. Errori di pagina = rosso. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/alberi-1756/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  bordo: { comp: 'BordoCampoStage876', props: { coachName: 'Rinaldi' }, h: 349, chiome: [0, 0.27], minimo: 42, siepe: 0 },
  autografi: { comp: 'AutografiStage883', props: { avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }, h: 758, chiome: [0, 0.16], minimo: 22, siepe: 20 },
};
const quali = (process.env.CPM_SCENE || 'bordo,autografi').split(',');
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
function misura(png, y0, y1) {
  const { width: w, height: h, data: d } = png; const L = i => 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2], verde = i => d[i + 1] > d[i] * 1.15 && d[i + 1] > d[i + 2] * 1.15;
  let s = 0, n = 0, c = 0, nc = 0; for (let y = Math.floor(h * y0); y < Math.floor(h * y1) - 1; y++) for (let x = 0; x < w - 1; x++) { const i = (y * w + x) * 4, r = i + 4, g = i + w * 4;
    if (verde(i) && verde(r) && verde(g)) { s += Math.abs(L(r) - L(i)) + Math.abs(L(g) - L(i)); n++; } else if (d[i + 2] > d[i] && d[i + 2] > 110) { c += L(i); nc++; } }
  return { foglie: +(s / Math.max(1, n)).toFixed(2), pxVerdi: n, cielo: +(c / Math.max(1, nc)).toFixed(1) };
}
async function braccio(nome, rosso) {
  const S = SCENE[nome]; const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_NO_G1901 = 1; });/* [giro 1901] qui si giudicano le sole foglie: la seconda passata la misura bordo-1901 */
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1756 = 1; });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  await page.evaluate(({ S, club }) => {
    const W = window.__R1756 = { n: 0 }; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { W.n++; if (s && s.isScene) W.sc = s; const x = Or(s, c); W.calls = rr.info.render.calls; return x; }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.style.cssText = `position:fixed;left:0;top:0;width:384px;height:${S.h}px;background:#000;overflow:hidden`;
    document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement((0, eval)(S.comp), { club, ...S.props }));
  }, { S, club: CLUB });
  await page.waitForFunction(bordo => { if (window.__R1756.n < 4) return false; if (bordo) return window.__CPM_BC876W && window.__CPM_BC876W.pronta && window.__CPM_BC876W.t > 9;
    const v = window.__CPM_VELO1029, s = window.__CPM_AUT883; return s && s.pronta && s.corpi > 0 && v && v.velate > 0 && v.rivelate >= v.velate; }, nome === 'bordo', { timeout: 120000 }).catch(() => pe.push('scena non pronta'));
  await sleep(1500);
  const f = new URL(`${nome}-${rosso ? 'rosso' : 'verde'}.png`, OUT).pathname; await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 384, height: S.h } });
  const R = { nome, rosso, ...misura(PNG.sync.read(fs.readFileSync(f)), ...S.chiome) };
  Object.assign(R, await page.evaluate(async () => { const W = window.__R1756, fin = []; for (let k = 0; k < 3; k++) { const n0 = W.n, t0 = performance.now(); await new Promise(r => setTimeout(r, 2500)); fin.push((W.n - n0) / (performance.now() - t0) * 1000); }
    if (window.gc) { window.gc(); window.gc(); } const tx = new Set(); let px = 0;
    W.sc.traverse(o => { let cp = false; for (let q = o; q; q = q.parent) if (q.isSkinnedMesh || (q.userData && q.userData.chi240)) cp = true; if (o.isMesh && !cp) [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); }); }); tx.forEach(t => { const im = t.image; if (im && im.width) px += im.width * im.height; });
    return { fronde: window.__CPM_FRONDE1756 || null, calls: W.calls, fps: +Math.max(...fin).toFixed(2), heapMB: Math.round(performance.memory.usedJSHeapSize / 1048576), mpx: +(px / 1e6).toFixed(2) }; }));
  R.pe = pe; await ctx.close(); console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  for (const nome of quali) { const S = SCENE[nome];
    const V = await braccio(nome, false), R = await braccio(nome, true), V2 = await braccio(nome, false), R2 = await braccio(nome, true); V.fps = Math.max(V.fps, V2.fps); R.fps = Math.max(R.fps, R2.fps);
    for (const x of [V, R, V2, R2]) if (x.pe.length) no(`${nome}: ${x.pe[0]}`);
    if (!(V.fronde && V.fronde.chiome >= S.minimo && V.fronde.cespugli >= S.siepe)) no(`A ${nome}: ${JSON.stringify(V.fronde)}`); if (R.fronde) no(`A ${nome} rosso: testimone presente`);
    if (V.pxVerdi < 1500 || R.pxVerdi < 1500) no(`B ${nome}: non giudicato, pixel di chioma ${V.pxVerdi}/${R.pxVerdi}`);
    if (!(V.foglie >= 1.5 * R.foglie)) no(`B ${nome}: foglie ${V.foglie} < 1,5 x ${R.foglie}`);
    if (nome === 'autografi' && !(V.cielo > R.cielo + 5)) no(`B cielo ${V.cielo} non piu' chiaro di ${R.cielo}`);
    if (!(V.calls <= R.calls + 4)) no(`C ${nome}: chiamate ${V.calls} > ${R.calls} + 4`);
    if (!(V.fps >= 0.85 * R.fps)) no(`C ${nome}: fotogrammi ${V.fps} < 0,85 x ${R.fps}`);
    if (!(V.mpx <= R.mpx + 0.5)) no(`C ${nome}: trame ${V.mpx} > ${R.mpx} + 0,5`); if (V.heapMB > R.heapMB + 15) no(`C ${nome}: heap ${V.heapMB} > ${R.heapMB} + 15`);
    console.log(`${nome}: foglie ${V.foglie} vs ${R.foglie} · cielo ${V.cielo} vs ${R.cielo} · chiamate ${V.calls} vs ${R.calls} · fotogrammi/s ${V.fps} vs ${R.fps} · trame ${V.mpx} vs ${R.mpx} Mpx · heap ${V.heapMB} vs ${R.heapMB} MB`); }
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close(); console.log(ok ? 'alberi-1756: VERDE' : 'alberi-1756: ROSSO'); process.exit(ok ? 0 : 1);
