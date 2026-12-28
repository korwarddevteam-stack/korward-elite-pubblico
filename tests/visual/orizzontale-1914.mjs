#!/usr/bin/env node
/* [giro 1914 · PO-2141] GUARDIANO: LE SCENE FUORI PARTITA IN ORIZZONTALE. _oriz1914 (src/16, dentro il disegno di _velo1029) stringe
   l'ottica di una scena che dichiara scene.userData.oriz1914 quando lo schermo e' piu' largo che alto, e solo per quel disegno.
   Giudica nella pagina vera (banco, ?cpmtest=1):
   A  in verticale nulla cambia: aspetto 0,45 · 0,507 (telefono di Antonio) · 0,5625 · 0,695 · 1,0 → nessuna correzione;
   B  in orizzontale (aspetto 2,22 e 1,44 col campo largo oltre il tetto) il campo largo dopo la correzione e' il tetto della scena,
      entro 0,1 gradi; sotto il tetto nulla cambia;
   C  dopo il disegno l'ottica torna quella di prima (le regie delle scene scrivono cam.fov a ogni passo): disegno vero su una tela;
   D  le cinque scene dichiarano il loro tetto (gala 75, impegni 72, autografi 60, infermeria 58).
   Rosso: CPM_ROSSO=1 arma __CPM_NO_G1914 (deve uscire rosso su B e C). Le foto e i numeri per scena li da' la sonda inquadra-1914. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const b = await launchBrowser(); const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
if (ROSSO) await page.addInitScript(() => { window.__CPM_NO_G1914 = true; });
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
const o = await page.evaluate(() => { const out = { A: [], B: [], C: null };
  const sc = new THREE.Scene(); sc.userData.oriz1914 = 66; const hf = c => 2 * Math.atan(Math.tan(c.fov * Math.PI / 360) * c.aspect) * 180 / Math.PI;
  for (const a of [0.45, 384 / 758, 0.5625, 0.695, 1.0]) { const c = new THREE.PerspectiveCamera(48, a, 0.1, 100); out.A.push(_oriz1914(sc, c) === null && c.fov === 48); }
  for (const [a, f] of [[915 / 412, 40], [1180 / 820, 48], [1180 / 820, 30]]) { const c = new THREE.PerspectiveCamera(f, a, 0.1, 100); const prima = hf(c), r = _oriz1914(sc, c);
    out.B.push({ a: +a.toFixed(2), prima: +prima.toFixed(1), dopo: +hf(c).toFixed(1), corretto: r !== null, sotto: prima <= 66 }); }
  const cv = document.createElement('canvas'); cv.width = 300; cv.height = 135; const r = new THREE.WebGLRenderer({ canvas: cv });
  const c = new THREE.PerspectiveCamera(40, 300 / 135, 0.1, 100); const m0 = c.projectionMatrix.elements.slice(); let visto = null;
  const s2 = new THREE.Scene(); s2.userData.oriz1914 = 66; s2.userData.noVelo1029 = true; s2.onBeforeRender = (rr, sc2, cam) => { visto = cam.fov; };
  s2.add(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial())); r.render(s2, c);
  out.C = { durante: visto && +visto.toFixed(1), dopo: c.fov, matriceUguale: c.projectionMatrix.elements.every((v, i) => Math.abs(v - m0[i]) < 1e-9) }; r.dispose(); return out; });
const src = fs.readFileSync(new URL('../../src/16-scene-3d-cerimonie.jsx', import.meta.url), 'utf8');
const tetti = (src.match(/oriz1914=\d+/g) || []).map(x => +x.split('=')[1]).sort((a, b) => a - b).join(',');
const err = [];
if (!o.A.every(Boolean)) err.push('A: in verticale l\'ottica cambia ' + JSON.stringify(o.A));
for (const x of o.B) { if (x.sotto ? x.corretto : !(x.corretto && Math.abs(x.dopo - 66) < 0.1)) err.push('B: aspetto ' + x.a + ' campo ' + x.prima + ' -> ' + x.dopo); }
if (!(o.C.durante && Math.abs(o.C.durante - 40) > 1 && o.C.dopo === 40 && o.C.matriceUguale)) err.push('C: durante il disegno ' + o.C.durante + ', dopo ' + o.C.dopo + ', matrice uguale ' + o.C.matriceUguale);
/* [giro 3394] sei scene: la valutazione col preparatore (giro 2576, 58) e la quinta arrivata dopo (72) */ if (tetti !== '58,58,60,72,72,75') err.push('D: tetti delle scene ' + tetti);
console.log('A', JSON.stringify(o.A), '· B', JSON.stringify(o.B), '· C', JSON.stringify(o.C), '· D', tetti);
await ctx.close(); await b.close(); srv.close();
console.log(err.length ? '❌ ' + err.join(' · ') : '✅ verde'); console.log('braccio ' + (ROSSO ? 'ROSSO (__CPM_NO_G1914)' : 'verde'));
if (ROSSO) { const visto = err.some(e => e.startsWith('B')) && err.some(e => e.startsWith('C')); console.log(visto ? 'rosso visto' : '❌ rosso NON visto'); process.exit(visto ? 0 : 1); }
process.exit(err.length ? 1 : 0);
