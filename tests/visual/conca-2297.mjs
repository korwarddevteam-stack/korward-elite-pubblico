/* Giro 2297 / PO-2524 — stadio «catino»: la conca e' continua anche negli angoli. In partita, vista telefono: dal centro del campo
   dodici raggi per angolo, a 4-5 u sotto il coronamento, devono incontrare gradinata o muro (prima passavano nel cielo sotto una
   trave sospesa). Rosso: __CPM_NO_G2297. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: 'day', tpl: 'catino', vw: 384, vh: 758, init: rosso ? { __CPM_NO_G2297: 1 } : {}, installCdnRoutes, sleep });
  const r = await page.evaluate(() => {
    const s = window.__CPM3D.scene, V = THREE.Vector3; s.updateMatrixWorld(true); const im = s.getObjectByName('coronamento46'); if (!im) return { manca: 'coronamento' };
    const solidi = []; s.traverse(m => { if (m.isMesh && !m.isSkinnedMesh && !m.isInstancedMesh && m.visible && /Plane|Box|Shape/.test(m.geometry.type)) solidi.push(m); if (m.name === 'muri2297') solidi.push(m); });
    const M = new THREE.Matrix4(), p = new V(), q = new THREE.Quaternion(), k = new V(), seg = []; for (let i = 0; i < im.count; i++) { im.getMatrixAt(i, M); M.decompose(p, q, k); seg.push({ x: p.x, z: p.z, y: p.y }); }
    const alto = Math.min(...seg.map(o => o.y)), rc = new THREE.Raycaster(), da = new V(0, 6, 0); let liberi = 0, n = 0;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) for (let i = 0; i < 12; i++) { const t = (i + .5) / 12, a = new V(sx * (63 + 20 * t), alto - 5.5, sz * (71 - 29 * t)), d = a.clone().sub(da); rc.far = d.length() + 35; rc.near = 20; rc.set(da, d.normalize()); const h = []; for (const m of solidi) { (m.isInstancedMesh ? THREE.InstancedMesh : THREE.Mesh).prototype.raycast.call(m, rc, h); if (h.length) break; } n++; if (!h.length) liberi++; }
    return { alto: +alto.toFixed(1), raggi: n, liberi, pezzi: im.count }; });
  await ctx.close(); return { ...r, errori: errs.length };
}
const [v, r] = await Promise.all([braccio(0), braccio(1)]); await b.close(); srv.close();
console.log('verde', JSON.stringify(v), 'rosso', JSON.stringify(r));
const ok = v.raggi === 48 && v.liberi === 0 && !v.errori, x = r.liberi > 8;
console.log(ok && x ? 'VERDE: conca continua negli angoli; braccio rosso visto rosso' : `ROSSO: verde=${ok} rosso visto=${x}`); process.exit(ok && x ? 0 : 1);
