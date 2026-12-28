#!/usr/bin/env node
/* [giro 3488 · PO-3715] GUARDIANO: finito un gesto, le mani di chi e' seduto nello spogliatoio scendono sulle cosce da sopra, senza passarci dentro.
   Orologio a passi (30 al secondo), spogliatoio fino a 5,4 s. Si seguono TUTTI i passi della discesa (il peso della posa va da 0 a 1), non un istante solo: la pelle vera di ogni mano
   (decimo piu' basso dei vertici) contro la quota della coscia sotto. A nel giro mai oltre 8 mm dentro (la soglia di mani-cosce-1884); B arrivata, la mano poggia (non oltre 20 mm);
   C la mano non fa scatti: il passo piu' lungo non supera 1,3 volte quello di prima; D il rosso __CPM_NO_G3488 entra oltre 8 mm. Meno di due corpi seguiti = non misurato = rosso. Durata circa 40 s. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function segui() { const P = window.__P1610, B = window.__B80; if (!P.s || !B) return; const G = B.g1884 = B.g1884 || {}; if (!window.__W3488) { const W = window.__W3488 = new Map(), f = _maniSu1884; _maniSu1884 = (av, w, ...r) => { W.set(av, w); return f(av, w, ...r); }; return; }
  P.s.updateMatrixWorld(true); for (const [av, w] of window.__W3488) { const g = G[av.id] = G[av.id] || { p: [], zero: false }; if (!(w > 0)) { g.zero = true; g.p = []; continue; } if (!g.zero || g.p.length > 24) continue; /* solo chi e' partito da 0: la discesa intera */
    const q = _coscia1884(av), O = {}; av.traverse(o => { if (o.isBone && !O[o.name]) O[o.name] = o; });
    g.p.push(['l', 'r'].map(l => { const h = O['hand_' + l].getWorldPosition(new THREE.Vector3()); return { w, q: Math.round(1000 * Math.min(9, _pelleMano1882(av, l, null, q).q10)), h: [h.x, h.y, h.z] }; })); } }
const srv = await startServer(), b = await launchBrowser();
const [V, X] = await Promise.all([[], ['__CPM_NO_G3488']].map((flag, i) => apri(b, srv.address().port, 'spogliatoio', { sec: 5.4, dsf: 1, foto: [], flag: ['__CPM_NO_TESTE496', ...flag], conta: `(${segui})()`, eti: '-g3488' + 'vr'[i] }))); await b.close(); srv.close();
let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
const [v, x] = [V, X].map(r => { const c = Object.values(r.g1884 || {}).filter(g => g.p.length >= 16), m = c.flatMap(g => [0, 1].map(i => g.p.map(z => z[i]))), passo = Math.max(0, ...m.flatMap(s => s.slice(1).map((z, i) => 1000 * Math.hypot(...z.h.map((k, j) => k - s[i].h[j])))));
  return { corpi: c.length, dentro: Math.min(9999, ...m.flat().map(z => z.q)), arrivo: Math.max(-9999, ...m.map(s => s[s.length - 1].q)), passo: Math.round(passo) }; });
console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(x)} (mm)`); for (const r of [V, X]) if (r.pe && r.pe.length) no('errori di pagina ' + r.pe);
if (process.env.CPM_DETT) for (const r of [V, X]) for (const g of Object.values(r.g1884 || {})) console.log(g.p.map(z => z[0].q + '/' + z[1].q).join(' '));
if (v.corpi < 2 || x.corpi < 2) no('non misurato'); else { if (v.dentro < -8) no(`A la mano entra nella coscia di ${-v.dentro} mm`); if (v.arrivo > 20) no(`B la mano resta a ${v.arrivo} mm`); if (v.passo > 1.3 * x.passo) no(`C passo della mano ${v.passo} contro ${x.passo}`); if (x.dentro >= -8) no("D il rosso non e' rosso"); }
console.log(`discesa-mani-3488: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
