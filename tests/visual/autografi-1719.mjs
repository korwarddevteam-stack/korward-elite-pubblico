#!/usr/bin/env node
/* [giro 1719 · PO-1946] GUARDIANO: agli autografi l'eroe firma davvero e nella foto non ha piu' la penna nella maglia. Orologio a passi, 10 s di
   scena, ogni fotogramma. FIRMA: la cartolina c'e', la penna sta fra pollice e indice (<= 4 cm), la sua punta scrive sul foglio (<= 2 cm nel
   40% dei fotogrammi: fra una firma e l'altra la mano si alza), la cartolina poggia sulla mano sinistra (<= 14 cm dalle nocche), i due polsi stanno davanti al petto (>= 14 cm). FOTO: niente penna,
   ogni mano dell'eroe dietro un tifoso accanto (<= 25 cm dal suo collo o dalla sua spalla), testa mai china (<= 0,55 rad dell'asse del capo).
   In piu' nessuno scatto: un polso non corre oltre 1 m/s dentro una fase (giro 2346: fra una firma e l'altra la penna torna indietro
   piano; col rosso __CPM_NO_G2346 la mano salta di 7,8 cm in un fotogramma, oltre 1,8 m/s).
   Giro 2347: il cartoncino non torna mai bianco in mano all'eroe (dedica, poi firma sulla riga sotto); col rosso __CPM_NO_G2347 si
   cancella a scena aperta. Gli stessi fotogrammi del rosso 2346 portano anche questo. Rosso __CPM_NO_G1719: niente cartolina, penna ancora in mano nella foto. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, S = P && P.s; if (!S || !window.__B80) return; const R = window.__B80.F1719 = window.__B80.F1719 || []; const T = THREE;
  if (!window.__E1719) { let e = null; const altri = []; S.traverse(o => { if (o.isBone && o.name === 'pelvis') { let p = o; while (p.parent && p.parent !== S) p = p.parent; const B = {}; p.traverse(x => { if (x.isBone) B[x.name] = x; }); if (Math.abs(p.position.x) < 0.02 && p.position.z > 0.1 && p.position.z < 0.5) e = { p, B }; else altri.push(B); } }); if (!e) return; window.__E1719 = { e, altri }; }
  const { e, altri } = window.__E1719, B = e.B, w = o => o.getWorldPosition(new T.Vector3()); S.updateMatrixWorld(true); const q = e.p.getWorldQuaternion(new T.Quaternion()).normalize(), av = new T.Vector3(0, 0, 1).applyQuaternion(q);
  let pen = null, car = null; S.traverseVisible(o => { if (o.name === 'penna1719') pen = o; if (o.name === 'cartolina1719') car = o; });
  const hl = w(B.hand_l), hr = w(B.hand_r), pet = w(B.spine_03), r = { foto: e.p.position.z < 0.2, pen: !!pen, car: !!car, hl: hl.toArray(), hr: hr.toArray(), av: Math.min(hl.clone().sub(pet).dot(av), hr.clone().sub(pet).dot(av)) };
  if (pen && car) { const piz = w(B.index_03_r).lerp(w(B.thumb_03_r), 0.5), g = new T.Box3().setFromBufferAttribute((pen.geometry || pen.children[0].geometry).attributes.position), a = pen.localToWorld(new T.Vector3(0, g.min.y, 0)), b = pen.localToWorld(new T.Vector3(0, g.max.y, 0));
    r.piz = new T.Line3(a, b).closestPointToPoint(piz, true, new T.Vector3()).distanceTo(piz); r.punta = Math.min(...[a, b].map(x => { const l = car.worldToLocal(x.clone()); return Math.hypot(Math.max(0, Math.abs(l.x) - 0.075), Math.max(0, Math.abs(l.y) - 0.105), l.z); })); r.car1 = w(car).distanceTo(w(B.middle_01_l)); }
  if (r.foto) { const d = h => { let m = 9; for (const x of altri) for (const n of ['neck_01', 'upperarm_l', 'upperarm_r']) if (x[n]) m = Math.min(m, w(x[n]).distanceTo(h)); return m; }; r.dl = d(hl); r.dr = d(hr); const c = new T.Vector3(1, 0, 0).applyQuaternion(B.head.getWorldQuaternion(new T.Quaternion()).normalize()); r.capo = Math.atan2(c.dot(av), c.y); }
  r.bianco = (window.__CPM_AUT883 && window.__CPM_AUT883.f1719 || {}).bianco2347 || 0; R.push(r); }
const srv = await startServer(), b = await launchBrowser(); const [V, X, Y] = await Promise.all([[], ['__CPM_NO_G1719'], ['__CPM_NO_G2346', '__CPM_NO_G2347']].map((flag, i) => apri(b, srv.address().port, 'autografi', { sec: i === 2 ? 7 : 10, flag, conta: `(${conto})()`, eti: '-g1719' + 'vrs'[i] }))); await b.close(); srv.close();
let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); }, mx = (a, k) => +Math.max(...a.map(r => r[k])).toFixed(3), med = (a, k) => +[...a].map(r => r[k]).sort((x, y) => x - y)[a.length >> 1].toFixed(3);
const f = V.F1719 || [], fi = f.filter(r => !r.foto), fo = f.filter(r => r.foto), x = X.F1719 || [], xfi = x.filter(r => !r.foto), xfo = x.filter(r => r.foto);
if (fi.length < 60 || fo.length < 60 || xfi.length < 60 || xfo.length < 60) no(`fotogrammi non bastano: ${[fi, fo, xfi, xfo].map(a => a.length)}`); else {
  const corsa = f => { let vel = 0; for (let i = 1; i < f.length; i++) if (f[i].foto === f[i - 1].foto) for (const k of ['hl', 'hr']) vel = Math.max(vel, Math.hypot(...f[i][k].map((v, j) => v - f[i - 1][k][j])) * 30); return vel; }, vel = corsa(f), velR = corsa((Y.F1719 || []).filter(r => !r.foto));
  const m = { cartolina: fi.every(r => r.car && r.pen), presa: mx(fi, 'piz'), punta: +[...fi].map(r => r.punta).sort((a, b) => a - b)[Math.floor(fi.length * 0.4)].toFixed(3), mano: mx(fi, 'car1'), avanti: +Math.min(...fi.map(r => r.av)).toFixed(3), penFoto: fo.some(r => r.pen || r.car), spalle: Math.max(mx(fo, 'dl'), mx(fo, 'dr')), capo: mx(fo, 'capo'), vel: +vel.toFixed(2) }; console.log('verde ' + JSON.stringify(m));
  if (!m.cartolina) no('manca la cartolina o la penna mentre firma'); if (!(m.presa <= 0.04)) no(`penna a ${m.presa} m dalle dita`); if (!(m.punta <= 0.02)) no(`punta a ${m.punta} m dal foglio`); if (!(m.mano <= 0.14)) no(`cartolina a ${m.mano} m dalla mano`); if (!(m.avanti >= 0.14)) no(`polsi a ${m.avanti} m dal petto`);
  if (m.penFoto) no('penna o cartolina nella foto'); if (!(m.spalle <= 0.25)) no(`mano a ${m.spalle} m dal tifoso accanto`); if (!(m.capo <= 0.55)) no(`testa china ${m.capo} rad`); if (!(m.vel <= 1)) no(`polso a ${m.vel} m/s`);
  console.log(`rosso 2346: polso a ${velR.toFixed(2)} m/s`); if (!(velR >= 1.8)) no('il rosso 2346 non salta');
  const bi = a => Math.max(0, ...a.map(r => r.bianco)), biR = bi(Y.F1719 || []); console.log(`cartoncino tornato bianco: verde ${bi(f)} volte · rosso 2347 ${biR}`); if (bi(f)) no('il cartoncino si cancella in mano'); if (!biR) no('il rosso 2347 non cancella');
  console.log(`rosso cartolina ${xfi.some(r => r.car)} · penna nella foto ${xfo.every(r => r.pen)} · mani dai tifosi ${Math.max(med(xfo, 'dl'), med(xfo, 'dr'))} m`); if (xfi.some(r => r.car) || !xfo.every(r => r.pen)) no('il rosso non e\' rosso'); }
for (const r of [V, X, Y]) if (r.pe && r.pe.length) no('errori di pagina ' + r.pe);
console.log(`autografi-1719: ${ok ? 'PASS' : 'ROSSO'} (verde ${ok ? 'VERDE' : 'no'})`); process.exit(ok ? 0 : 1);
