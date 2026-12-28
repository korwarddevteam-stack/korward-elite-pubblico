#!/usr/bin/env node
/* [giro 1819 · PO-2046] GUARDIANO: la penna della firma non trapassa la mano. Orologio a passi, firma del contratto fino a 6 s: ogni 6 fotogrammi un
   raggio lungo l'asta (dalla cima a 1 cm dalla punta) contro la pelle vera del corpo. Conta le volte che l'asta passa dentro il DORSO (la meta'
   alta: fra le dita la penna tocca, ed e' giusto); la punta resta vicina alle dita. Rosso __CPM_NO_G1819: l'asta entra dal palmo ed esce dal dorso. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, B = window.__B80; if (!P.s || !B) return; const n = window.__N19 = (window.__N19 || 0) + 1; if (n % 6) return; const T = THREE, S = P.s;
  if (!window.__E19) { let pen = null; S.traverse(o => { if (!pen && o.isGroup && o.children.length === 3 && o.children[0].geometry && o.children[0].geometry.parameters && Math.abs(o.children[0].geometry.parameters.height - 0.13) < 1e-6) pen = o; }); if (pen) window.__E19 = { pen }; }
  const E = window.__E19; if (!E || !E.pen.visible) return; S.updateMatrixWorld(true); const giu = E.pen.localToWorld(new T.Vector3(0, 0.01, 0)), su = E.pen.localToWorld(new T.Vector3(0, 0.13, 0)), meta = E.pen.localToWorld(new T.Vector3(0, 0.065, 0));
  const R = new T.Raycaster(); R.far = su.distanceTo(meta); R.ray.origin.copy(su); R.ray.direction.copy(giu).sub(su).normalize(); let tocchi = 0, dita = 9;
  S.traverseVisible(o => { if (o.isBone && /^(index|thumb)_03_r$/.test(o.name)) dita = Math.min(dita, new T.Line3(giu, su).closestPointToPoint(o.getWorldPosition(new T.Vector3()), true, new T.Vector3()).distanceTo(o.getWorldPosition(new T.Vector3())));
    if (o.isSkinnedMesh && /00000001001|00000001002/.test(o.name)) { const s = o.material.side; o.material.side = T.DoubleSide; if (o.geometry.boundingSphere === null) o.geometry.computeBoundingSphere(); const bs = o.geometry.boundingSphere, r0 = bs.radius, bb = o.geometry.boundingBox; o.geometry.boundingBox = null; bs.radius = 1e6; tocchi += R.intersectObject(o, false).length; bs.radius = r0; o.geometry.boundingBox = bb; o.material.side = s; } });
  (B.F19 = B.F19 || []).push({ tocchi, dita }); }
const srv = await startServer(), b = await launchBrowser(); const [V, X] = await Promise.all([[], ['__CPM_NO_G1819']].map((flag, i) => apri(b, srv.address().port, 'firma', { sec: 6, flag, conta: `(${conto})()`, eti: '-g1819' + 'vr'[i] }))); await b.close(); srv.close();
let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); }; const M = [V, X].map(r => { const f = r.F19 || []; return { n: f.length, dentro: f.filter(x => x.tocchi > 0).length, dita: +Math.max(0, ...f.map(x => x.dita)).toFixed(3) }; }), [v, x] = M;
console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(x)}`); if (v.n < 10 || x.n < 10) no('non misurato'); else { if (v.dentro) no(`la penna trapassa il dorso in ${v.dentro} momenti su ${v.n}`); if (!(v.dita <= 0.025)) no(`penna a ${v.dita} m dalle dita`); /* [giro 3395] il rosso si giudica mentre firma (ultimi 12 campioni): prima di appoggiare la penna l'asta e' libera in tutti e due i bracci */ const fine = (X.F19 || []).slice(-12).filter(q => q.tocchi > 0).length; if (!(fine >= 8)) no(`il rosso non e' rosso (${fine}/12)`); }
for (const r of [V, X]) if (r.pe && r.pe.length) no('errori di pagina ' + r.pe);
console.log(`penna-firma-1819: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
