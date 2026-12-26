#!/usr/bin/env node
/* [giro 2905 · PO-3132] CIO' CHE E' SPARSO NON STA IN FILA: gli alberi del ritiro, misurati sulla scena montata. Nei primi 46 (gli stessi del rosso) il passo fra un
   albero e il successivo dello stesso lato non si ripete (sotto il 20%); oltre il campo si vede un bosco (almeno 6 alberi nel quadro nel momento migliore dei primi 6 secondi e a 9 secondi);
   ogni tronco ha la sua chioma. Il rosso (__CPM_NO_G2905, con l'ottica di prima del 2906) deve cadere su fila e bosco. */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
function misura() { const P = window.__P1610, S = P && P.s; if (!S) return; window.__B80 = window.__B80 || {}; const r = window.__B80.a2905 = window.__B80.a2905 || { nudi: 0, fila: 0, tot: 0, quadro: {} };
  const k = P.t > 9000 ? '9' : P.t > 1000 && P.t < 6000 ? '4' : null; if (!k || (k === '9' && r.quadro[k] != null) || P.t - (r.u || 0) < 60) return; r.u = P.t; let tr = null, ord = null; const alt = [];
  S.traverse(o => { if (o.isInstancedMesh) { const p = o.geometry.parameters || {}; if (p.radiusTop === 0.22 && p.height === 2.2) { if (o.visible) tr = o; if (o.count >= 46 && !ord) ord = o; } else if (o.visible) alt.push(o); } }); if (!tr) return;
  const pos = o => { const L = []; for (let i = 0; i < o.count; i++) { const a = o.instanceMatrix.array, b = i * 16; if (Math.hypot(a[b], a[b + 1], a[b + 2]) > 0.05) L.push([a[b + 12], a[b + 13], a[b + 14]]); } return L; };
  const T = pos(tr), C = [].concat(...alt.map(pos)); r.tot = T.length; r.nudi = T.filter(t => !C.some(c => Math.hypot(c[0] - t[0], c[2] - t[2]) < 2.6 && c[1] > t[1] - 3)).length;
  const O = pos(ord), m = {}; let n = 0; for (let i = 3; i < 46; i++) { const d = i % 3 + '|' + (O[i][0] - O[i - 3][0]).toFixed(1) + '|' + (O[i][2] - O[i - 3][2]).toFixed(1); m[d] = (m[d] || 0) + 1; } for (const d in m) if (m[d] > 1) n += m[d]; r.fila = Math.round(100 * n / 43);
  P.c.updateMatrixWorld(true); const v = P.c.position.clone(); r.quadro[k] = Math.max(r.quadro[k] || 0, T.filter(t => { v.set(t[0], t[1] + 2, t[2]).project(P.c); return Math.abs(v.x) < 1 && Math.abs(v.y) < 1 && v.z < 1; }).length); (r.serie = r.serie || []).push([Math.round(P.t), r.quadro[k]]); }
const s = await startServer(), b = await launchBrowser(); const fa = f => apri(b, s.address().port, 'ritiro', { sec: 10, foto: [4, 9], dsf: 1, flag: f, eti: f.length ? '-sparsi-rosso' : '-sparsi', conta: '(' + misura + ')()', senzaCorpi: true });
const v = await fa([]), z0 = await fa(['__CPM_NO_G2905', '__CPM_NO_G2906']); await b.close(); s.close(); const a = v.a2905, z = z0.a2905; console.log('verde', JSON.stringify(a), 'rosso', JSON.stringify(z), 'errori', v.pe.length);
if (!a || !z || a.quadro[9] == null || z.quadro[9] == null) { console.log('NON GIUDICATO: misura assente'); process.exit(2); }
const E = [], q = x => Math.min(x.quadro[4], x.quadro[9]); if (!(a.fila < 20)) E.push('alberi in fila ' + a.fila + '%'); if (!(q(a) >= 6)) E.push('bosco assente ' + q(a)); if (a.nudi) E.push('tronchi senza chioma ' + a.nudi); if (v.pe.length) E.push('errori ' + v.pe[0]);
if (!(z.fila >= 20 && q(z) < 6)) E.push('il rosso non cade'); console.log(E.length ? 'ROSSO: ' + E.join(' · ') : 'VERDE: alberi sparsi, bosco sul fondo, nessun tronco nudo'); process.exit(E.length ? 1 : 0);
