/* Giro 2341 / PO-2568 — Antonio 25/12: «Il tabellone led negli stadi piccoli vola, valuta di toglierlo solo nei piccoli».
   In partita, nella scena vera: sotto i 12.000 posti nessun tabellone, nessuno schermo sulla Curva Nord, nessuna insegna luminosa col nome.
   Da 12.000 in su ci sono, e sotto ogni pannello non si vede il cielo: raggi orizzontali dal campo, fra il bordo basso e la cima della tribuna,
   devono incontrare qualcosa (base piena, copertura o posti). Rosso: __CPM_NO_G2341 (tabelloni nei piccoli e vuoto sotto quelli senza copertura). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function caso(tpl, cap, rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: 'day', tpl, vw: 384, vh: 758, init: { __CPM_STADIUM_CAP_FORCE: cap, ...(rosso ? { __CPM_NO_G2341: 1 } : {}) }, installCdnRoutes, sleep });
  const r = await page.evaluate(() => {
    const s = window.__CPM3D.scene, V = THREE.Vector3, rc = new THREE.Raycaster(), J = window.__CPM_JUMBO455, S = window.__CPM_JUMBO458; s.updateMatrixWorld(true);
    const nord = s.getObjectByName('schermo2295'), pan = [], solidi = []; let casa = null;
    s.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh) return; const p = o.geometry.parameters || {};
      if (o.geometry.type === 'PlaneGeometry' && p.width === 28 && p.height === 2.4) pan.push(o);
      else if (o !== nord && o.geometry.type === 'PlaneGeometry' && S && Math.abs(p.width - S.w) < .02 && Math.abs(p.height - S.h) < .02 && Math.abs(o.position.x - S.x) < .3) casa = o;
      if (!/folla|cielo|fondale/.test(o.name) && !(o.geometry.boundingSphere && o.geometry.boundingSphere.radius > 150)) solidi.push(o); });
    const largo = { casa, nord, ovest: pan[0], est: pan[1] }, vuoto = {};
    for (const [k, o] of Object.entries(largo)) { if (!o) continue; const p = o.geometry.parameters, n = new V(0, 0, 1).transformDirection(o.matrixWorld); let peggio = 0;
      /* si scende dal bordo basso: quanta altezza si attraversa guardando il cielo, prima di trovare la base o la tribuna */
      for (const u of [-.25, 0, .25]) { let cielo = 0; for (let d = k === 'casa' || k === 'nord' ? .5 : .1;/* il traversino del telaio non e' un appoggio */ d <= 4; d += .1) { const w = o.localToWorld(new V(u * p.width, -p.height / 2, 0)); w.y -= d; w.addScaledVector(n, 14);
          rc.set(w, n.clone().negate()); rc.far = 21; const h = []; for (const q of solidi) THREE.Mesh.prototype.raycast.call(q, rc, h); if (h.length) break; cielo += .1; }
        peggio = Math.max(peggio, cielo); }
      vuoto[k] = +peggio.toFixed(1); }
    return { cap: J && J.cap, tetto: J && J.sostegno458 && J.sostegno458.tetto, pannelli: Object.keys(largo).filter(k => largo[k]), vuoto };
  });
  await ctx.close(); return { tpl, ...r, errori: errs.length };
}
const righe = [], fai = async (...a) => { const r = await caso(...a); console.log(a[2] ? 'rosso' : 'verde', JSON.stringify(r)); righe.push(r); return r; };
let v = true, x = true;
for (const [t, c] of [['provincia', 3000], ['borgo', 3000], ['comunale', 9000]]) { const r = await fai(t, c, false); if (r.pannelli.length || r.errori || r.cap !== c) v = false; }
for (const [t, c] of [['comunale', 18000], ['catino', 18000], ['storico_it', 21000], ['sudamericano', 20000]]) { const r = await fai(t, c, false); if (!r.pannelli.includes('casa') || !r.pannelli.includes('ovest') || !r.pannelli.includes('est') || r.errori || Object.values(r.vuoto).some(q => q > .5)) v = false; }
{ const a = await fai('provincia', 3000, true), c = await fai('comunale', 18000, true); x = a.pannelli.includes('casa') && a.pannelli.includes('est') && Object.values(c.vuoto).some(q => q > .9); }
await b.close(); srv.close();
console.log(v && x ? 'VERDE: niente tabelloni luminosi negli stadi piccoli, negli altri poggiano su una base piena; braccio rosso visto rosso' : `ROSSO: verde=${v} rosso visto=${x}`); process.exit(v && x ? 0 : 1);
