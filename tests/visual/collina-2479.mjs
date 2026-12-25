/* Giro 2479 / PO-2706 — la collina dietro la tribuna: crinale ondulato, prato dipinto, bosco misto nei verdi veri, coi piedi per terra. Il colore si legge dai
   pixel disegnati (camera di prova verso la collina), non dal materiale. Rosso: __CPM_NO_G2479 (piano dritto, coni color menta). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function prova(rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: 'day', tpl: 'collina', vw: 384, vh: 758, init: { __CPM_STADIUM_CAP_FORCE: 20000, ...(rosso ? { __CPM_NO_G2479: 1 } : {}) }, installCdnRoutes, sleep });
  const r = await page.evaluate(() => { const { scene, camera, renderer } = window.__CPM3D; scene.updateMatrixWorld(true); let colle = null; const alb = [], P = new THREE.Vector3(), M = new THREE.Matrix4();
    scene.traverse(o => { if (o.userData.s1239 === 'collina') colle = o; if (o.userData.s1239 === 'alberi') alb.push(o); });
    let tri = 0, n = 0, sospesi = 0; for (const o of alb) { const g = o.geometry; tri += (g.index ? g.index.count : g.attributes.position.count) / 3 * o.count; n += o.count; }
    if (colle.name === 'collina2479') { const rag = new THREE.Raycaster(); for (const o of alb) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, M); P.setFromMatrixPosition(M); rag.set(new THREE.Vector3(P.x, P.y + 40, P.z), new THREE.Vector3(0, -1, 0)); const h = []; THREE.Mesh.prototype.raycast.call(colle, rag, h); if (!h.length || P.y - h[0].point.y > .45 || h[0].point.y - P.y > 1.2) sospesi++; } }
    const p = colle.geometry.attributes.position, cima = []; if (colle.name === 'collina2479') for (let i = p.count - 31; i < p.count; i++) cima.push(p.getY(i));
    /* solo collina e alberi, luce della scena */
    const tieni = new Set([colle, ...alb]), nasc = []; scene.traverse(o => { if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && !tieni.has(o) && o.visible) { nasc.push(o); o.visible = false; } }); const sf = scene.background; scene.background = new THREE.Color(1, 0, 1);
    const c = camera.clone(); c.fov = 50; c.position.set(0, 24, -20); c.lookAt(0, 16, 75); c.updateProjectionMatrix(); c.updateMatrixWorld(true); renderer.render(scene, c);
    const gl = renderer.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, d = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, d); scene.background = sf; nasc.forEach(o => { o.visible = true; });
    let k = 0, pallidi = 0, sat = 0; for (let i = 0; i < d.length; i += 4) { const R = d[i], G = d[i + 1], B = d[i + 2]; if (R > 140 && B > 140 && G < 90) continue; k++; const mx = Math.max(R, G, B), mn = Math.min(R, G, B); sat += mx ? (mx - mn) / mx : 0; if (mx > 120 && (mx - mn) / mx < .33) pallidi++; }
    return { alberi: n, triangoli: Math.round(tri), sospesi, onda: cima.length ? +(Math.max(...cima) - Math.min(...cima)).toFixed(2) : 0, pixel: k, saturazione: +(sat / k).toFixed(3), pallidi: +(pallidi / k).toFixed(3) }; });
  await ctx.close(); return { ...r, errori: errs.length }; }
const [v, r] = await Promise.all([prova(false), prova(true)]); await b.close(); srv.close();
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = v.alberi >= 60 && v.triangoli < 4500 && v.sospesi === 0 && v.onda > 3 && v.pixel > 5000 && v.saturazione > .5 && v.pallidi < .05 && !v.errori, x = r.onda === 0 && r.pixel > 5000 && r.pallidi > .5;
console.log(ok && x ? '✅ VERDE: collina ondulata, bosco nei verdi veri e coi piedi per terra; braccio rosso visto rosso' : `❌ ROSSO: verde=${ok} rosso visto=${x}`); process.exit(ok && x ? 0 : 1);
