#!/usr/bin/env node
/* [giro 3574 · PO-3801] GUARDIANO — LE PERSONE VESTITE USANO LA STESSA MASCHERA DELLA STOFFA.
   La maschera dice dove c'e' stoffa (li' la pelle non si tinge) e non dipende dal colore: prima ogni persona ne portava tre sue alla scheda
   grafica (24 nella fila degli autografi, circa 30 MB). Due scene (autografi, firma), aperte due volte: la prima volta dipinte, la seconda
   (dopo la scrittura sul telefono, giro 3478) riprese. Nella stessa corsa il braccio __CPM_NO_G3574 fa da riferimento.
   VERDE: meno maschere distinte che persone; per ogni maglia la maschera ha gli STESSI punti del riferimento, alla prima e alla seconda
   apertura; meno immagini alla scheda grafica. CPM_ROSSO=1: tutti e due i bracci con la regola spenta, il guardiano deve fallire.
     CPM_CHROME=… node maschere-uniche-3574.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
const R = {}, errs = [];
async function scena(n, spento) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  p.on('pageerror', e => errs.push(n + ' ' + String(e.message).slice(0, 160)));
  try {
    await p.addInitScript(r => {
      Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_SCENE2569: 1, __CPM_UFFICIO862: 1, __CPM_DISCO3034: 1, __CPM_DISCO502: 1 }); if (r) window.__CPM_NO_G3574 = 1;
      const W = WebGL2RenderingContext.prototype, t = W.texImage2D; window.__U = 0; W.texImage2D = function () { const im = arguments[arguments.length - 1]; if (im && im.width > 0 && !ArrayBuffer.isView(im)) window.__U++; return t.apply(this, arguments); };
    }, spento);
    await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root')?.children.length > 0 && window.THREE, null, { timeout: 60000 });
    await p.evaluate(() => { const G = THREE.WebGLRenderer; window.__R = []; THREE.WebGLRenderer = function (o) { const r = new G(o); window.__R.push(r); return r; }; THREE.WebGLRenderer.prototype = G.prototype; document.getElementById('root').style.display = 'none'; });
    const o = [];
    for (let k = 0; k < 2; k++) {
      await p.evaluate(([comp, props]) => { window.__U = 0; window.__R.length = 0; const el = window.__el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el); window.__rt = ReactDOM.createRoot(el); window.__rt.render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, props)); }, SCENE[n]);
      await p.waitForFunction(() => window.__R.some(r => r.__velo1029 && r.__velo1029.fatto), null, { timeout: 60000 });
      /* la fila si completa anche dopo l'apertura: si aspetta che il numero di pezzi vestiti resti fermo per 2 s */
      for (let i = 0, pr = -1, f = 0; i < 40 && f < 4; i++) { const c = await p.evaluate(() => { const M = eval('_MASC573'); let c = 0; for (const r of window.__R) { const s = r.__velo1029 && r.__velo1029.u3398; if (s) s.traverse(q => { for (const mt of [].concat(q.material || [])) if (mt && mt.map && M.get(mt.map)) c++; }); } return c; }); f = c === pr ? f + 1 : 0; pr = c; await sleep(500); }
      o.push(await p.evaluate(() => {
        const M = eval('_MASC573'), imp = new Map(), fuori = [], ogg = new Set();
        const conto = m => { if (!imp.has(m)) { const c = m.image, D = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let a = 0x811c9dc5; for (let i = 0; i < D.length; i++) a = Math.imul(a ^ D[i], 0x01000193); imp.set(m, (a >>> 0).toString(36)); } return imp.get(m); };
        for (const r of window.__R) { const s = r.__velo1029 && r.__velo1029.u3398; if (!s) continue; s.traverse(q => { for (const mt of [].concat(q.material || [])) { const m = mt && mt.map && M.get(mt.map); if (m) { ogg.add(m); fuori.push(q.name.replace(/_\d+$/, '') + ':' + conto(m)); } } }); }
        const w = window.__CPM_W3478 || {}; return { maglie: fuori.sort(), oggetti: ogg.size, img: window.__U, riprese: w.riprese | 0 };
      }));
      await p.evaluate(() => { window.__rt.unmount(); window.__el.remove(); });
      if (!k) for (let i = 0; i < 24; i++) { await sleep(500); if (i > 8 && await p.evaluate(() => (window.__CPM_W3478.scritte | 0) >= (window.__CPM_W3478.dipinte | 0))) break; }
    }
    R[n + (spento ? '-rif' : '')] = o;
  } catch (e) { errs.push(n + ' ' + String(e.message).slice(0, 160)); }
  await x.close();
}
const Q = [['autografi', 0], ['autografi', 1], ['firma', 0], ['firma', 1]].map(([n, r]) => () => scena(n, r));
/* il riferimento di un braccio rosso e' identico al braccio in prova: si marca con la chiave, non con l'interruttore */
if (ROSSO) { Q.length = 0; Q.push(async () => { await scena('autografi', 1); }, async () => { await scena('firma', 1); }); }
await Promise.all([0, 1, 2].map(async () => { while (Q.length) await Q.shift()(); })); await b.close(); srv.close();
if (ROSSO) for (const n of ['autografi', 'firma']) R[n] = R[n + '-rif'];
let ko = 0, ciechi = 0;
console.log(`\n=== MASCHERE UNICHE 3574${ROSSO ? ' · BRACCIO ROSSO __CPM_NO_G3574' : ''} ===`);
for (const n of ['autografi', 'firma']) {
  const v = R[n], r = R[n + '-rif']; if (!v || !r) { ciechi++; console.log('  ' + n + ': non misurata'); continue; }
  for (let k = 0; k < 2; k++) {
    const a = v[k], c = r[k], uguali = a.maglie.length === c.maglie.length && a.maglie.every((s, i) => s === c.maglie[i]), diversi = new Set(a.maglie.map(s => s.split(':')[1])).size;
    if (a.maglie.length < 6) { ciechi++; console.log(`  ${n} ${k + 1}: solo ${a.maglie.length} pezzi vestiti`); continue; }
    const ok = uguali && a.oggetti <= diversi && a.oggetti < c.maglie.length; if (!ok) ko++;
    console.log(`  ${ok ? '✓' : '✗'} ${n}, apertura ${k + 1}${a.riprese ? ' (trame riprese dal telefono)' : ''}: ${a.maglie.length} pezzi vestiti, ${a.oggetti} maschere (${diversi} disegni diversi; senza regola ${c.oggetti}) · punti ${uguali ? 'identici' : 'DIVERSI'} · immagini alla scheda grafica ${a.img} (senza regola ${c.img})`);
  }
}
for (const e of errs.slice(0, 4)) console.log('  ⚠ ' + e);
if (ciechi) { console.log('\n❌ non giudicato'); process.exit(2); }
if (ROSSO) { if (ko) { console.log('\n✅ braccio rosso: senza la regola ogni persona porta le sue maschere e il guardiano fallisce'); process.exit(0); } console.log('\n❌ BRACCIO ROSSO VERDE: il guardiano non guarda'); process.exit(2); }
if (ko || errs.length) { console.log('\n❌ maschere doppie o diverse'); process.exit(2); }
console.log('\n✅ una maschera sola per ogni disegno, uguale punto per punto');
