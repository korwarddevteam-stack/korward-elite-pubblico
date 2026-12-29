#!/usr/bin/env node
/* [giro 2449 · PO-2676] GUARDIANO: ALLA SERATA DI PRESENTAZIONE GLI UOMINI SI VEDONO. 412x915, orologio a passi, corpi accesi. Misura l'altezza a schermo del chiamato (battuta 2), dell'eroe
   (ultima battuta) e del primo della fila (battuta 1, fila di 4 e di 9), e che siano interi nel quadro. Verde: chiamato >= 40%, eroe >= 30%, primo della fila >= 20% e tutta la fila nel quadro.
   [giro 3773] la squadra ora e' un gruppo raccolto: la scena di prima si vede solo spegnendo anche il 3773.
   Rosso __CPM_NO_G3773 + __CPM_NO_G2449: chiamato sotto il 28%, primo della fila sotto l'8%. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, S = P && P.s, c = P && P.c; if (!S || !c || !window.__B80) return; const R = window.__B80.F2449 = window.__B80.F2449 || [], T = THREE; S.updateMatrixWorld(true); c.updateMatrixWorld(true); const O = [];
  S.traverseVisible(o => { if (o.isBone && o.name === 'pelvis') { const B = {}; o.traverse(x => { if (x.isBone && !B[x.name]) B[x.name] = x; }); if (B.head && B.ball_l) O.push(B); } }); if (!O.length) return;
  const q = b => b.getWorldPosition(new T.Vector3()).project(c), M = O.map(B => { const h = q(B.head), f = Math.min(q(B.ball_l).y, q(B.ball_r).y), s = [q(B.upperarm_l), q(B.upperarm_r)]; return { v: h.z < 1 && Math.abs(h.x) < 1 && Math.abs(h.y) < 1.2/* chi sta dietro la camera non conta */, a: (h.y - f) / 2 * 1.1, d: h.z < 1 && f > -0.98 && h.y < 0.92 && s.every(v => Math.abs(v.x) < 0.97) }; });
  const V = M.filter(m => m.v); if (!V.length) return; const v = V.reduce((a, b) => b.a > a.a ? b : a); R.push({ a: v.a, d: v.d, t: M.filter(m => m.d).length / M.length }); }
const srv = await startServer(), b = await launchBrowser(); let ok = true;
const uno = async (props, flag, sec = 7) => { const r = await apri(b, srv.address().port, 'presentazione', { sec, props, flag, conta: `(${conto})()`, eti: '-g2449' }), F = (r.F2449 || []).slice(-45), m = k => +(F.map(f => f[k]).sort((x, y) => x - y)[F.length >> 1] || 0).toFixed(3); return { n: F.length, a: m('a'), dentro: F.every(f => f.d), fila: m('t'), pe: (r.pe || []).length }; };
for (const [n, props, min, max, tutti, sec] of [['chiamato', { beat: 2, total: 6 }, 0.4, 0.28], ['eroe', { beat: 5, total: 6 }, 0.3, 0.24, 0, 4.3]/* [giro 2559] fino al saluto; poi la camera si allarga sulla festa: riga sotto */, ['eroe, festa finale', { beat: 5, total: 6 }, 0.22, 0.24], ['fila di 4', { beat: 1, total: 6 }, 0.2, 0.08, 1], ['fila di 9', { beat: 1, total: 11 }, 0.2, 0.08, 1]]) {
  const [g, r] = await Promise.all([uno(props, [], sec), uno(props, ['__CPM_NO_G3773', '__CPM_NO_G2449'], sec)]); const si = g.n > 20 && !g.pe && g.a >= min && g.dentro && (!tutti || g.fila === 1) && r.a < max; if (!si) ok = false; console.log(`${si ? 'ok ' : 'NO '} ${n}: verde ${JSON.stringify(g)} · rosso ${JSON.stringify(r)}`); }
await b.close(); srv.close(); console.log(ok ? '✅ serata-vicino-2449' : '❌ serata-vicino-2449'); process.exit(ok ? 0 : 1);
