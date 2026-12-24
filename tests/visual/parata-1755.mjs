#!/usr/bin/env node
/* [giro 1755 · PO-1982, Antonio 24/12 00:28 «migliora tutti i dettagli 3D»] GUARDIANO: LA PARATA DA VICINO. Parata completa come la Fine Stagione,
   schermo del telefono di Antonio (384 x 758), corpi accesi. Bracci alternati due volte: verde e rosso (window.__CPM_NO_G1755).
   (A) testimone __CPM_PAR1755: 40 palazzi in non piu' di 14 disegni, muso con 3 pezzi, 4 cerchioni, luminarie, fuochi (rosso: assente);
   (B) FACCIATE: tre stili diversi e nessuna insegna allo specchio (per ogni vetrina la u cresce verso la destra di chi guarda dalla strada);
   (C) LUCE: luminosita' media di quattro fotogrammi verde >= 0,95 x rosso (la parata non torna buia);
   (D) COSTO: fotogrammi verde >= 0,85 x rosso (il migliore delle finestre dei due giri); trame entro +1,5 Mpx; heap entro +15 MB; nessun errore. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME ||= '/opt/pw-browsers/chromium';
const OUT = new URL('./out/parata-1755/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser({ args: ['--js-flags=--expose-gc'] });
const club = { id: 'atv', n: 'Atletico Valdora', a: 'ATV', p: 70, c: '#8a1c2b', c2: '#f2d14b', nat: '', lg: 'Lega A' };
async function braccio(rosso, giro) {
  const p = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(p);
  const pe = []; p.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  if (rosso) await p.addInitScript(() => { window.__CPM_NO_G1755 = 1; });
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded', timeout: 120000 });
  await p.waitForFunction(() => typeof window.__CPM_PARATA198_C === 'function', null, { timeout: 120000 });
  await p.evaluate(c => { document.body.innerHTML = '<div id="parata" style="position:fixed;inset:0"></div>';
    ReactDOM.createRoot(document.getElementById('parata')).render(React.createElement(window.__CPM_PARATA198_C, { club: c, euroWin: false, avatarId: 0, heroNum: 9, coachName: 'Mister Prova' })); }, club);
  await p.waitForFunction(() => { const P = window.__CPM_PARATA; return P && (P.cg23 || 0) >= 8 && P.g705 && P.g705.pronta && P.bimbi1163 != null; }, null, { timeout: 240000 });
  await sleep(3000); const fin = [], lum = [];
  for (let k = 0; k < 4; k++) {
    fin.push(await p.evaluate(async () => { let n = 0; const t0 = performance.now(); await new Promise(res => { const f = () => { n++; if (performance.now() - t0 < 3000) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); }); return +(n * 1000 / (performance.now() - t0)).toFixed(2); }));
    const f = new URL(`${rosso ? 'rosso' : 'verde'}-${k}.png`, OUT).pathname; await p.screenshot({ path: f }); const d = PNG.sync.read(fs.readFileSync(f)).data; let s = 0, n = 0; for (let i = 0; i < d.length; i += 16) { s += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; n++; } lum.push(s / n);
  }
  const info = await p.evaluate(() => { let sc = window.__CPM_PARATA.bus; while (sc.parent) sc = sc.parent; const tx = new Set(); let px = 0; sc.traverse(o => [].concat(o.material || []).forEach(m => { for (const k in m) if (m[k] && m[k].isTexture) tx.add(m[k]); })); tx.forEach(t => { if (t.image && t.image.width) px += t.image.width * t.image.height; });
    let specchio = 0, facce = 0, stili = 0; sc.traverse(o => { const im = o.isMesh && !Array.isArray(o.material) && o.material.map && o.material.map.image; if (!im) return; if (!o.isSkinnedMesh && o.material.isMeshBasicMaterial && im.width === 512 && im.height === 512 && o.geometry.index && o.geometry.index.count > 100) stili++;
      if (im.width === 512 && im.height === 128 && o.geometry.index) { const P = o.geometry.attributes.position, U = o.geometry.attributes.uv; for (let i = 0; i < P.count; i += 4) { if (Math.abs(P.getX(i) - P.getX(i + 1)) > 0.01) continue; const lato = Math.sign(P.getX(i)), dz = P.getZ(i + 1) - P.getZ(i), du = U.getX(i + 1) - U.getX(i); facce++; if (Math.sign(dz * du) !== lato) specchio++; } } });
    window.gc && window.gc(); return { w: window.__CPM_PAR1755 || null, stili, facce, specchio, mpx: +(px / 1e6).toFixed(2), heap: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1048576) : null }; });
  await p.close(); const R = { rosso, giro, ...info, fps: Math.max(...fin), fin, lum: +(lum.reduce((a, c) => a + c) / 4).toFixed(1), pe }; console.log(JSON.stringify(R)); return R;
}
let ok = true; const no = m => { ok = false; console.log('✗ ' + m); };
try {
  const V = await braccio(false, 1), K = await braccio(true, 1), V2 = await braccio(false, 2), K2 = await braccio(true, 2), W = V.w || {};
  for (const x of [V, K, V2, K2]) if (x.pe.length) no('errori di pagina: ' + x.pe[0]);
  if (!(W.palazzi === 40 && W.disegni <= 14 && W.muso === 3 && W.cerchi === 4 && W.luminarie > 100 && W.fuochi >= 3)) no('A verde: ' + JSON.stringify(V.w));
  if (K.w) no('A rosso: testimone presente');
  if (!(V.stili === 3 && V.facce >= 40 && V.specchio === 0)) no(`B facciate: ${V.stili} stili, ${V.specchio} insegne allo specchio su ${V.facce}`);
  const l = [Math.max(V.lum, V2.lum), Math.min(K.lum, K2.lum)]; if (!(l[0] >= 0.95 * l[1])) no(`C luce: verde ${l[0]} < 0,95 x rosso ${l[1]}`);
  const f = [Math.max(V.fps, V2.fps), Math.max(K.fps, K2.fps)]; if (!(f[0] >= 0.85 * f[1])) no(`D fotogrammi: verde ${f[0]} < 0,85 x rosso ${f[1]}`);
  if (!(V.mpx <= K.mpx + 1.5)) no(`D trame: verde ${V.mpx} > rosso ${K.mpx} + 1,5`);
  if (V.heap != null && V.heap > K.heap + 15) no(`D heap: verde ${V.heap} > rosso ${K.heap} + 15`);
  console.log(`fotogrammi/s ${f[0]} vs ${f[1]} · luce ${l[0]} vs ${l[1]} · trame ${V.mpx} vs ${K.mpx} Mpx · heap ${V.heap} vs ${K.heap} MB · insegne allo specchio ${V.specchio}/${V.facce}`);
} catch (e) { no('ERRORE ' + e.message); }
await b.close(); srv.close();
console.log(ok ? 'parata-1755: VERDE' : 'parata-1755: ROSSO'); process.exit(ok ? 0 : 1);
