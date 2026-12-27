/* [giro 3226 · PO-3453] npm run presentatori-3226 — Notte dei Premi: i due presentatori si preparano a scena aperta senza fermare lo schermo.
   Due bracci sulla scena vera (GalaStage3D, processore x4): verde e rosso __CPM_NO_G3226. Giudizi:
   1) il compito piu' lungo dopo i primi quattro disegni (l'apertura, sotto la schermata d'attesa, non conta) e fino a 1,2 s dopo l'entrata del primo presentatore:
      verde <= 700 ms, rosso >= 1000 ms e almeno 2,5 volte il verde (misurato 1334-2051 contro 298-330);
   2) stesse persone: impronta di ogni trama e di ogni forma dei due corpi identica nei due bracci (il calcolo a fette non cambia un punto). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), ris = {};
async function braccio(rosso) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 } }), p = await x.newPage(); await installCdnRoutes(x); const err = []; p.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await p.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1 }); if (r) window.__CPM_NO_G3226 = 1; }, rosso);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await p.waitForFunction(() => typeof GalaStage3D === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 60000 });
  /* indice dei volti e modelli gia' scaricati, come a fine stagione */
  await p.evaluate(() => Promise.all([voltiPronti225(8000, false), loadGLB('./assets/actor-presenter.glb'), loadGLB('./assets/actor-presenter-f.glb')]));
  const cd = await x.newCDPSession(p); await cd.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await p.evaluate(() => {
    document.getElementById('root').style.display = 'none'; document.getElementById('ld')?.style.setProperty('display', 'none', 'important');
    window.__L = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__L.push([e.startTime, e.duration]))).observe({ entryTypes: ['longtask'] });
    const R = THREE.WebGLRenderer; let n = 0; THREE.WebGLRenderer = function (o) { const r = new R(o), f = r.render; r.render = function (s, c) { const z = f.call(r, s, c); if (s && s.isScene) { n++; if (n === 4) window.__da = performance.now(); if (!window.__a) { let k = 0; s.traverseVisible(o => { if (o.isSkinnedMesh) k = 1; }); if (k) { window.__a = performance.now(); window.__S = s; } } } return z; }; return r; };
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#112;overflow:hidden'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(GalaStage3D, { beat: 0, act: 0, heroWins: false, seed: 7 }));
  });
  await p.waitForFunction(() => window.__a, null, { timeout: 80000 }); await sleep(1500); await cd.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await sleep(1500);
  const q = await p.evaluate(() => {
    const H = d => { let h = 2166136261; for (let i = 0; i < d.length; i++)h = Math.imul(h ^ d[i], 16777619) >>> 0; return h.toString(16); }, V = [];
    window.__S.traverse(o => { if (!o.isSkinnedMesh) return; const A = o.geometry.attributes, v = [o.name, A.position.count]; for (const k of ['position', 'normal', 'uv']) v.push(H(new Uint8Array(A[k].array.buffer, A[k].array.byteOffset, A[k].array.byteLength)));
      for (const m of [].concat(o.material)) { const im = m.map && m.map.image; if (!im) { v.push('-'); continue; } let d = im.data; if (!d) { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); d = g.getImageData(0, 0, c.width, c.height).data; } v.push(m.name, m.visible, H(d)); } V.push(v.join(':')); });
    const da = window.__da, a = window.__a, L = window.__L.filter(e => e[0] + e[1] > da && e[0] < a + 1200);
    return { attesa: Math.round(a - da), max: Math.round(Math.max(0, ...L.map(e => e[1]))), oltre: L.filter(e => e[1] > 700).map(e => Math.round(e[1])), V, fig: window.__CPM_FIG948 && window.__CPM_FIG948() };
  });
  q.err = err; await x.close(); return q;
}
for (const r of [false, true]) ris[r ? 'rosso' : 'verde'] = await braccio(r);
await b.close(); srv.close();
const { verde: v, rosso: r } = ris, ko = [];
for (const k of ['verde', 'rosso']) console.log(`  ${k}: compito piu' lungo ${ris[k].max} ms · oltre 700 ms [${ris[k].oltre}] · presentatori in scena dopo ${ris[k].attesa} ms · pezzi di corpo ${ris[k].V.length}${ris[k].err.length ? ' · errori ' + ris[k].err : ''}`);
if (v.err.length) ko.push('errori in pagina'); if (v.V.length < 4 || !(v.fig && v.fig.presentatore && v.fig.presentatrice)) ko.push('non giudicato: presentatori mancanti');
if (v.max > 700) ko.push(`verde: lo schermo si ferma ${v.max} ms`); if (r.max < 1000 || r.max < 2.5 * v.max) ko.push(`il rosso non separa (${r.max} ms)`);
const diversi = v.V.filter((q, i) => q !== r.V[i]); if (diversi.length || v.V.length !== r.V.length) ko.push('i presentatori non sono gli stessi: ' + diversi.slice(0, 2).join(' | ')); else console.log('  trame e forme identiche nei due bracci');
console.log(ko.length ? '❌ presentatori-3226: ' + ko.join(' · ') : '✅ presentatori-3226'); process.exit(ko.length ? 1 : 0);
