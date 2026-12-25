#!/usr/bin/env node
/* [giro 1884 · PO-2111, giro 2012 · PO-2239] GUARDIANO: chi sta seduto nello spogliatoio tiene le mani sulle cosce, e il pantaloncino non e' un tubo aperto.
   Orologio a passi, spogliatoio a 4,4 s (a 3,4 due compagni stanno ancora portando le mani giu: si misurava il gesto a meta): per i seduti non chini la pelle vera di ogni mano contro la quota della coscia sotto (decimo piu' basso dei vertici),
   e la distanza media dell'orlo del pantaloncino dall'asse anca-ginocchio. Rossi __CPM_NO_G1884 (mani a mezz'aria) e __CPM_NO_G2012 (orlo largo). */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, B = window.__B80; if (!P.s || !B) return; const n = window.__N84 = (window.__N84 || 0) + 1; if (n !== 126) return; const T = THREE, out = [], p = o => o.getWorldPosition(new T.Vector3()); P.s.updateMatrixWorld(true);
  const corpi = new Set(); P.s.traverseVisible(o => { if (o.isSkinnedMesh && /^HyperShorts/.test(o.material.name || '')) { let a = o; while (a.parent && !a.userData.g2012 && !a.userData.m1884 && a.parent !== P.s) a = a.parent; corpi.add(a); } });
  for (const av of corpi) { const O = {}; av.traverse(o => { if (o.isBone && !O[o.name]) O[o.name] = o; }); if (!O.thigh_l || !O.head || !O.pelvis) continue; if (p(O.pelvis).y - p(O.calf_l).y > 0.2) continue; const chino = p(O.head).y - p(O.pelvis).y < 0.45, r = { chino, h: +(p(O.head).y - p(O.pelvis).y).toFixed(2), mani: [], orlo: 0 };
    if (!chino) { const q = _coscia1884(av); for (const l of ['l', 'r']) { const m = _pelleMano1882(av, l, null, q); r.mani.push(Math.round(1000 * Math.min(9, m.q10))); } }
    const V = _verti1884(av, /^HyperShorts/); let s = 0, k = 0; for (let i = 0; i < V.length; i += 3) { const v = new T.Vector3(V[i], V[i + 1], V[i + 2]); let best = 9, bt = 0; for (const l of ['l', 'r']) { const h = p(O['thigh_' + l]), d = p(O['calf_' + l]).sub(h), L = d.length(); d.normalize(); const t = v.clone().sub(h).dot(d), rr = v.distanceTo(h.clone().addScaledVector(d, t)); if (rr < best) { best = rr; bt = t / L; } } if (bt > 0.55) { s += best; k++; } }
    r.orlo = Math.round(1000 * s / Math.max(1, k)); out.push(r); }
  B.g1884 = out; }
const srv = await startServer(), b = await launchBrowser(); const [V, X] = await Promise.all([[], ['__CPM_NO_G1884', '__CPM_NO_G2012']].map((flag, i) => apri(b, srv.address().port, 'spogliatoio', { sec: 4.4, dsf: 2, foto: [4.3], flag, conta: `(${conto})()`, eti: '-g1884' + 'vr'[i] }))); await b.close(); srv.close();
let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); }; const [v, x] = [V, X].map(r => { const f = r.g1884 || [], m = f.flatMap(q => q.mani); return { corpi: f.length, mani: m.length, alta: Math.max(0, ...m), bassa: Math.min(0, ...m), orlo: Math.round(f.reduce((a, q) => a + q.orlo, 0) / Math.max(1, f.length)) }; });
if (process.env.CPM_DETT) console.log(JSON.stringify([V.g1884, X.g1884]));
console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(x)} (mm)`); for (const r of [V, X]) if (r.pe && r.pe.length) no('errori di pagina ' + r.pe);
if (v.corpi < 4 || x.corpi < 4 || v.mani < 6) no('non misurato'); else { if (v.alta > 20) no(`una mano a ${v.alta} mm dalla coscia`); if (v.bassa < -8) no(`una mano dentro la coscia di ${-v.bassa} mm`); if (x.alta <= 20 && x.bassa >= -8) no("il rosso delle mani non e' rosso"); if (!(v.orlo <= x.orlo - 12)) no(`orlo ${v.orlo} contro ${x.orlo}`); }
console.log(`mani-cosce-1884: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
