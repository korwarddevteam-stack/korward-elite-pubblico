#!/usr/bin/env node
/* [giro 2050 · PO-2277] GUARDIANO: mani e vestiti nella fila degli autografi.
   D · dita: nessuna falange della sinistra dell'eroe esce dalla faccia della cartolina (quota sopra il foglio sotto zero; col rosso i polpastrelli lo bucano);
   P · penna: sottile (sotto 1,4 cm) e l'asta passa a meno di 4,5 cm dalla nocca dell'indice, nell'incavo col pollice (col rosso e' un cilindro da 1,8 cm staccato dalla mano);
   B · riga del petto: sotto la riga del maglione e della felpa la trama ha un colore solo (col rosso una punta scende lungo la cucitura);
   M · manica: dal gomito al polso di giubbotti, felpe e maglioni un colore solo (col rosso c'e' il nastro chiaro della tuta).
   Servono due istanti del verde e uno del rosso con l'eroe che firma; su un banco carico la scena puo' aprirsi gia' alla foto di gruppo (niente cartolina):
   allora si riapre, fino a sei volte, e se non basta e' «non misurata» = rosso. Rosso __CPM_NO_G2050. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), R = {};
const leggi = () => { const s = window.__P1610.s, V3 = () => new THREE.Vector3(); s.updateMatrixWorld(true); const F = s.getObjectByName('cartolina1719'), pen = s.getObjectByName('penna1719'), out = { petto: 0, manica: 0, np: 0, nm: 0 };
  const sc = new Set(), tele = new Set(), D = (d, o, m) => Math.hypot(d[o] - m[0], d[o + 1] - m[1], d[o + 2] - m[2]); s.traverse(m => { if (!m.isSkinnedMesh) return; sc.add(m.skeleton);
    const M = [].concat(m.material || [])[0]; if (!M || M.name !== 'HyperShirt' || !M.map || !M.map.image || !M.map.image.getContext || !(m.geometry.boundingBox || (m.geometry.computeBoundingBox(), m.geometry.boundingBox)) || m.geometry.boundingBox.max.x < 0.5 || tele.has(M.map.uuid)) return; tele.add(M.map.uuid);
    const P = m.geometry.attributes.position, U = m.geometry.attributes.uv, I = m.geometry.index, im = M.map.image, W = im.width, d = im.getContext('2d').getImageData(0, 0, W, W).data, Z = { petto: [], riga: [], fondo: [], manica: [] };
    for (let t = 0; t < I.count; t += 3) { const v = [0, 1, 2].map(j => I.getX(t + j)); const N = Math.min(...v.map(i => Math.abs(P.getX(i)))) < 0.1 && P.getZ(v[0]) > 0 ? 40 : 7;/* il petto si guarda fitto: la punta e' larga pochi pixel */ for (let a = 1; a < N - 1; a++) for (let c = 1; c < N - a; c++) { const w = [a / N, c / N, 1 - (a + c) / N], q = f => v.reduce((x, i, k) => x + f(i) * w[k], 0), x = q(i => P.getX(i)), y = q(i => P.getY(i)), z = q(i => P.getZ(i));
      const k = Math.abs(x) < 0.03 && z > 0 && y > 1.105 && y < 1.125 ? 'petto' : Math.abs(x) > 0.05 && Math.abs(x) < 0.1 && z > 0 && y > 1.205 && y < 1.24 ? 'riga' : Math.abs(x) > 0.05 && Math.abs(x) < 0.1 && z > 0 && y > 1.105 && y < 1.125 ? 'fondo' : Math.abs(x) > 0.40 && Math.abs(x) < 0.52 ? 'manica' : null; if (!k) continue; Z[k].push(4 * (Math.min(W - 1, Math.floor(q(i => U.getY(i)) * W)) * W + Math.min(W - 1, Math.floor(q(i => U.getX(i)) * W)))); } }
    const med = L => [0, 1, 2].map(j => { const a = L.map(o => d[o + j]).sort((x, z) => x - z); return a[a.length >> 1]; });
    for (const k of ['petto', 'manica']) { const L = Z[k]; if (L.length < 20) continue; const md = med(L), f = 100 * L.filter(o => D(d, o, md) > 70).length / L.length; if (k === 'petto' && (Z.riga.length < 20 || Z.fondo.length < 20 || Math.hypot(...med(Z.riga).map((c, j) => c - med(Z.fondo)[j])) < 70)) continue;/* solo chi ha la riga */ out[k] = Math.max(out[k], +f.toFixed(1)); out[k === 'petto' ? 'np' : 'nm']++; } });
  if (F && F.visible && pen && pen.visible) { const c = F.getWorldPosition(V3()), n = V3().set(0, 0, 1).applyQuaternion(F.quaternion), B = {}; let best = 9; for (const k of sc) { const h = k.bones.find(q => q.name === 'hand_l'); if (!h) continue; const d = h.getWorldPosition(V3()).distanceTo(c); if (d < best) { best = d; k.bones.forEach(q => { B[q.name] = q; }); } }
    let su = -9; for (const d of ['index', 'middle', 'ring', 'pinky']) { const a = B[d + '_02_l'].getWorldPosition(V3()), e = B[d + '_03_l'].getWorldPosition(V3()); for (const p of [a, e, e.clone().sub(a).multiplyScalar(0.95).add(e)]) su = Math.max(su, p.sub(c).dot(n) - 0.002); }
    pen.geometry.computeBoundingBox(); const bb = pen.geometry.boundingBox, ax = V3().set(0, 1, 0).applyQuaternion(pen.quaternion), i = B.index_01_r.getWorldPosition(V3()).sub(pen.position), al = Math.max(-0.07, Math.min(0.07, i.dot(ax)));
    out.dita = +(su * 1000).toFixed(1); out.largo = +((bb.max.x - bb.min.x) * 1000).toFixed(1); out.nocca = +(i.addScaledVector(ax, -al).length() * 1000).toFixed(1); }
  return out; };
await Promise.all(['verde', 'rosso'].map(async br => { const T = R[br] = [], vuoi = br === 'verde' ? 2 : 1; for (const sec of [0.4, 0.9, 0.3, 0.6, 0.2, 0.5]) { if (T.filter(x => x.dita !== undefined).length >= vuoi) break; const b2 = { newContext: async a => { const c = await b.newContext(a), cl = c.close.bind(c); c.close = async () => { T.push(await c.pages()[0].evaluate(leggi).catch(e => ({ err: String(e).slice(0, 200) }))); await cl(); }; return c; } };
  await apri(b2, srv.address().port, 'autografi', { sec, flag: br === 'rosso' ? ['__CPM_NO_G2050'] : [], eti: '-g2050' + br + sec }); } }));
await b.close(); srv.close(); for (const k in R) console.log(k + ' ' + JSON.stringify(R[k])); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
const M = (L, k) => Math.max(...L.map(x => x[k]).filter(x => x !== undefined)), v = R.verde, r = R.rosso;
if ([...v, ...r].some(x => x.err || !x.np || !x.nm) || v.filter(x => x.dita !== undefined).length < 2 || !r.some(x => x.dita !== undefined)) no('non misurata'); else {
  if (M(v, 'dita') > 0) no(`le dita bucano la cartolina di ${M(v, 'dita')} mm`); if (M(v, 'largo') > 14 || M(v, 'nocca') > 45) no('penna grossa o staccata dalla mano'); if (M(v, 'petto') > 0.8) no('punta sotto la riga del petto'); if (M(v, 'manica') > 1) no('nastro sulla manica');
  if (!(M(r, 'dita') > 1)) no('il rosso non buca la cartolina'); if (!(M(r, 'largo') > 14)) no('il rosso non ha la penna grossa'); if (!(M(r, 'petto') > 1.5)) no('il rosso non ha la punta'); if (!(M(r, 'manica') > 4)) no('il rosso non ha il nastro'); }
console.log(`prese-2050: ${ok ? 'PASS (verde VERDE, rosso cade)' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
