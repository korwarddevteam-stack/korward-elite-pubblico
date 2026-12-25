/* Giro 2294 / PO-2521 — fra il prato e la tribuna c'e' cemento a ogni ora, non un verde quasi nero.
   Camera fissa sulle panchine: i raggi trovano i punti visibili del terreno oltre il prato (y -0,06) e se ne legge il colore disegnato.
   Verde: mediana della saturazione <= 0,35. Rosso: __CPM_NO_G2294 di giorno, >= 0,6. Meno di 40 punti = non giudicato = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function braccio(tod, rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod, tpl: 'storico_it', vw: 760, vh: 420, init: rosso ? { __CPM_NO_G2294: 1 } : {}, installCdnRoutes, sleep });
  const r = await page.evaluate(() => {
    const { scene, camera, renderer } = window.__CPM3D, c = camera.clone(); c.fov = 30; c.position.set(-10, 14, 8); c.lookAt(0, 0, -36); c.updateProjectionMatrix(); c.updateMatrixWorld(true);
    renderer.render(scene, c); const gl = renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, px = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, px);
    const L = [], rc = new THREE.Raycaster(), S = [], Y = []; scene.traverseVisible(o => { if (o.isMesh && !o.isSkinnedMesh) L.push(o); });
    for (let j = 0; j < 60; j++) for (let i = 0; i < 80; i++) { const u = (i + .5) / 80, v = (j + .5) / 60; rc.setFromCamera({ x: u * 2 - 1, y: v * 2 - 1 }, c); const h = rc.intersectObjects(L, false)[0];
      if (!h || Math.abs(h.point.y + .06) > .004 || h.point.z > -35.05) continue; const k = 4 * (Math.floor(v * H) * W + Math.floor(u * W)), a = [px[k], px[k + 1], px[k + 2]], M = Math.max(...a); S.push(M ? (M - Math.min(...a)) / M : 0); Y.push(M); }
    const med = q => q.sort((x, y) => x - y)[q.length >> 1]; return { punti: S.length, sat: +(med(S) ?? -1).toFixed(3), luce: med(Y) }; });
  await ctx.close(); return { ...r, errori: errs.length };
}
const [g, n, r] = await Promise.all([braccio('day'), braccio('night'), braccio('day', true)]); await b.close(); srv.close();
console.log('giorno', JSON.stringify(g), '\nnotte', JSON.stringify(n), '\nrosso', JSON.stringify(r));
const ok = q => q.punti >= 40 && q.sat <= .35 && !q.errori, v = ok(g) && ok(n), x = r.punti >= 40 && r.sat >= .6;
console.log(v && x ? 'VERDE: cemento fra prato e tribuna, di giorno e di notte; braccio rosso visto rosso' : `ROSSO: verde=${v} rosso visto=${x}`); process.exit(v && x ? 0 : 1);
