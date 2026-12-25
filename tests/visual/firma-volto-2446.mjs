#!/usr/bin/env node
/* [giro 2446 · PO-2673] GUARDIANO: ALLA FIRMA DEL CONTRATTO SI VEDE CHI FIRMA. Quadro da telefono (412x915), orologio a passi, corpi accesi. A ogni fotogramma proietta testa e mani.
   A. nella ripresa larga e nel primo piano (0,5-5,2 s) il viso dell'eroe e la mano che firma stanno dentro il quadro in almeno il 95% dei fotogrammi, viso girato verso la camera (<= 75 gradi);
   B. dopo la firma nel quadro c'e' il viso intero del presidente;
   C. alle spalle dell'eroe c'e' la parete (nessun fondo vuoto) e nella foto finale la parete non copre la camera (gli sta alle spalle: una faccia sola).
   Rosso __CPM_NO_G2446: l'eroe esce dal bordo e la parete manca. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, S = P && P.s, c = P && P.c; if (!S || !c || !window.__B80) return; const R = window.__B80.F2446 = window.__B80.F2446 || [], T = THREE; const O = [];
  S.traverseVisible(o => { if (o.isBone && o.name === 'pelvis') { let p = o; while (p.parent && p.parent !== S) p = p.parent; const B = {}; p.traverse(x => { if (x.isBone && !B[x.name]) B[x.name] = x; }); O.push({ p, B }); } });
  if (O.length < 2) return; S.updateMatrixWorld(true); c.updateMatrixWorld(true); O.sort((a, b) => b.p.position.z - a.p.position.z); const w = o => o.getWorldPosition(new T.Vector3());
  const dentro = (v, m) => { const q = v.clone().project(c); return q.z < 1 && Math.abs(q.x) <= m && Math.abs(q.y) <= m; };
  const viso = B => { const h = w(B.head), n = w(B.neck_01), cima = h.clone().addScaledVector(h.clone().sub(n), 2), ok = dentro(h, 0.92) && dentro(cima, 0.98); const s = w(B.upperarm_l).sub(w(B.upperarm_r)), av = s.cross(new T.Vector3(0, 1, 0)).normalize(), k = c.position.clone().sub(h).setY(0).normalize(); return { ok, ang: Math.round(Math.acos(Math.max(-1, Math.min(1, av.dot(k)))) * 57.3) }; };
  const e = viso(O[0].B), p = viso(O[1].B), par = S.getObjectByName('parete2446'); R.push({ t: P.t || 0, e, p, mano: dentro(w(O[0].B.hand_r), 0.97), par: !!par, cz: c.position.z, copre: !!par && c.position.z > 2.4 && new T.Raycaster(c.position.clone(), w(O[0].B.spine_03).sub(c.position).normalize(), 0, c.position.distanceTo(w(O[0].B.spine_03))).intersectObjects(par.children).length > 0 }); }
const srv = await startServer(), b = await launchBrowser(); const [V, X] = await Promise.all([[], ['__CPM_NO_G2446']].map((flag, i) => apri(b, srv.address().port, 'firma', { sec: 8.5, flag, conta: `(${conto})()`, foto: [3], eti: '-g2446' + 'vr'[i] }))); await b.close(); srv.close();
const giudica = r => { const F = (r.F2446 || []).map((f, i) => ({ ...f, s: i / 30 })), A = F.filter(f => f.s >= 0.5 && f.s <= 5.0), B = F.filter(f => f.s > 5 && f.cz > 1 && f.cz < 2), q = (a, g) => +(a.filter(g).length / Math.max(1, a.length)).toFixed(2); return { n: F.length, eroe: q(A, f => f.e.ok && f.mano), ang: Math.max(0, ...A.map(f => f.e.ang)), pres: q(B, f => f.p.ok), parete: F.every(f => f.par), copre: F.filter(f => f.copre).length, nfoto: F.filter(f => f.cz > 2.4).length, npres: B.length, pe: r.pe || [] }; };
const v = giudica(V), x = giudica(X); console.log('verde ' + JSON.stringify(v)); console.log('rosso ' + JSON.stringify(x));
let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
if (v.n < 200 || x.n < 200) no('non misurato'); else { if (v.eroe < 0.95) no(`viso e mano dell'eroe nel quadro ${v.eroe}`); if (v.ang > 75) no(`viso girato di ${v.ang} gradi`); if (v.pres < 0.95) no(`viso del presidente nel quadro ${v.pres}`); if (!v.parete) no('manca la parete'); if (v.copre || v.nfoto < 20) no(`la parete copre la foto finale in ${v.copre} fotogrammi su ${v.nfoto}`); if (v.npres < 8) no('presidente non misurato'); if (v.pe.length) no('errori ' + v.pe); if (x.eroe >= 0.5) no("il rosso non perde l'eroe"); if (x.parete) no('il rosso ha la parete'); }
console.log(ok ? '✅ firma-volto-2446' : '❌ firma-volto-2446'); process.exit(ok ? 0 : 1);
