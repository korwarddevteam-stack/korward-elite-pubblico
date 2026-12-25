/* Giro 2296 / PO-2523 — il tabellone di casa e' uno solo e niente gli passa davanti. In partita, vista da telefono:
   vela = nessun raggio da cinque punti del campo ai nove punti del tabellone incontra l'arco, nessun cavo nella sua larghezza;
   ferro = il tabellino sta al centro del pannello su tralicci (stessa quota, dentro la sagoma, davanti). Rosso: __CPM_NO_G2296. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function braccio(tpl, rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: 'day', tpl, vw: 384, vh: 758, init: rosso ? { __CPM_NO_G2296: 1 } : {}, installCdnRoutes, sleep });
  const r = await page.evaluate(() => {
    const s = window.__CPM3D.scene, J = window.__CPM_JUMBO458, V = THREE.Vector3, o = {}; if (!J) return { manca: 'tabellone' }; s.updateMatrixWorld(true);
    s.traverse(m => { const k = m.userData && m.userData.s1239; if (k) o[k] = m; }); const out = {};
    if (o.arco) { const rc = new THREE.Raycaster(); out.coperti = 0;
      for (const p of [[0, 8, 0], [-20, 5, 10], [-40, 12, -8], [10, 4, 14], [20, 3, -6]]) for (const u of [-.48, 0, .48]) for (const v of [-.48, 0, .48]) { const da = new V(...p), d = new V(J.x, J.y + v * J.h, J.z + u * J.w).sub(da); rc.far = d.length(); rc.set(da, d.normalize()); const h = []; THREE.Mesh.prototype.raycast.call(o.arco, rc, h); if (h.length) out.coperti++; }
      const P = o.cavi && o.cavi.geometry.attributes.position; out.cavi = 0; if (P) for (let i = 0; i < P.count; i++) if (Math.abs(P.getZ(i)) < J.w / 2) out.cavi++; }
    if (o.tabellone) { const q = o.tabellone, g = q.geometry.parameters; out.dy = +Math.abs(q.position.y - J.y).toFixed(2); out.dentro = J.w <= g.depth && J.h <= g.height; out.davanti = +(q.position.x - g.width / 2 - J.x).toFixed(2); }
    return out; });
  await ctx.close(); return { ...r, errori: errs.length };
}
const [v, f, vr, fr] = await Promise.all([braccio('vela'), braccio('ferro'), braccio('vela', 1), braccio('ferro', 1)]); await b.close(); srv.close();
console.log('vela', JSON.stringify(v), 'rosso', JSON.stringify(vr), '\nferro', JSON.stringify(f), 'rosso', JSON.stringify(fr));
const okV = q => q.coperti === 0 && q.cavi === 0, okF = q => q.dy < .1 && q.dentro && q.davanti > .4 && q.davanti < 1.2;
const ok = okV(v) && okF(f) && !v.errori && !f.errori, x = vr.coperti > 0 && vr.cavi > 0 && fr.dy > .5;
console.log(ok && x ? 'VERDE: un tabellone solo, niente davanti; braccio rosso visto rosso' : `ROSSO: verde=${ok} rosso visto=${x}`); process.exit(ok && x ? 0 : 1);
