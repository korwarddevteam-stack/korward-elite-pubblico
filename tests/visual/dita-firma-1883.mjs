#!/usr/bin/env node
/* [giro 1883 · PO-2110] GUARDIANO: le dita della mano che firma non si arrotolano su se stesse. Orologio a passi, firma fino a 4,5 s: per medio, anulare e
   mignolo l'angolo fra il palmo e l'ultima falange (oltre 90° il dito, che nella posa di partenza e' gia' piegato, rientra in se' e nel palmo: nel primo piano escono i pezzi) e la distanza fra
   le punte vicine. Rosso __CPM_NO_G1883. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, B = window.__B80; if (!P.s || !B) return; const n = window.__N83 = (window.__N83 || 0) + 1; if (n % 5) return; const T = THREE; let pen = null, mano = null; const p = o => o.getWorldPosition(new T.Vector3());
  P.s.updateMatrixWorld(true); P.s.traverseVisible(o => { if (!pen && o.isGroup && o.children.length === 3 && o.children[0].geometry && o.children[0].geometry.parameters && Math.abs(o.children[0].geometry.parameters.height - 0.13) < 1e-6) pen = o; }); if (!pen) return;
  let dm = 0.25; P.s.traverse(o => { if (o.isBone && o.name === 'hand_r') { const d = p(o).distanceTo(p(pen)); if (d < dm) { dm = d; mano = o; } } }); if (!mano) return; const G = {}; mano.traverse(o => { G[o.name] = o; });
  const r = { piega: 0, punte: 9 }, F = ['middle', 'ring', 'pinky']; for (const d of F) { const [a, b, c] = [1, 2, 3].map(i => G[`${d}_0${i}_r`]); if (!a || !b || !c) return; const m = p(mano), k = G['middle_01_r'], pal = p(k).sub(m), v = p(c).sub(p(b)); r.piega = Math.max(r.piega, pal.angleTo(v) * 57.3); }
  r.punte = Math.min(p(G.middle_03_r).distanceTo(p(G.ring_03_r)), p(G.ring_03_r).distanceTo(p(G.pinky_03_r))); (B.g1883 = B.g1883 || []).push(r); }
const srv = await startServer(), b = await launchBrowser(); const [V, X] = await Promise.all([[], ['__CPM_NO_G1883']].map((flag, i) => apri(b, srv.address().port, 'firma', { sec: 4.5, dsf: 2, foto: [2.5, 3.4, 4.4], flag, conta: `(${conto})()`, eti: '-g1883' + 'vr'[i] }))); await b.close(); srv.close();
let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); }; const [v, x] = [V, X].map(r => { const f = r.g1883 || []; return { n: f.length, piega: Math.round(Math.max(0, ...f.map(q => q.piega))), punteMm: Math.round(1000 * Math.min(9, ...f.map(q => q.punte))) }; });
console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(x)}`); for (const r of [V, X]) if (r.pe && r.pe.length) no('errori di pagina ' + r.pe);
const MAX = 90; if (v.n < 10 || x.n < 10) no('non misurato'); else { if (v.piega > MAX) no(`dita piegate di ${v.piega}°`); if (v.punteMm < 12) no(`punte a ${v.punteMm} mm`); if (x.piega <= MAX) no(`il rosso non e' rosso (${x.piega}°)`); }
console.log(`dita-firma-1883: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
