#!/usr/bin/env node
/* GUARDIANO presa-1597 — giro 1597, PO-1824 (Antonio 23/12: «le chiusure dei difensori sembrano irreali e sbilenche»).
   Contrasto dell'eroe perso: il pallone schizza via di lato e chi ha vinto il duello lo raggiunge a 1,3-1,4 u e si ferma li' prima di prenderlo,
   perche' il suo punto (0,6 u dietro il pallone nel suo verso) gli resta a piu' di 0,8 u e la presa del giro 1593 non scatta. Ora la presa scatta
   anche mentre frena sul suo punto (src/12, blocco _post31).
   [giro 3365 PO-3592] Le partite vere a seme fisso non mostravano piu' il caso (rosso cieco su sei semi, dieci minuti): scene forzate (film-1700), un minuto.
   Misura in tempo di scena durante l'esito, fra il pallone che scappa (oltre 1,2 u da chi vince, cioe' l'avversario che a fine scena
   gli e' piu' vicino) e la presa (entro 0,9 u).
   VERDE: preso, e fermo accanto (sotto 1,5 u/s entro 2,2 u) al massimo 0,15 s, in ogni scena (misurato 0). ROSSO (window.__CPM_NO_G1597): fermo almeno 0,25 s in 4 scene su 5 (misurati 0,30-1,45). */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const FILA = (process.env.CPM_GI || '130,138,139,183,189').split(',').map(Number);
const INIT = `window.__V97=[];(()=>{let u=-1;setInterval(()=>{try{if(window.__CPM_PHASE()!=='hl_result')return;const t=window.__CPM_SCENET||0;if(t===u)return;u=t;const S=window.__CPM_STATE(),B=window.__CPM_BALL();
window.__V97.push([(window.__CPM_CURSIT()||{}).gi,+t.toFixed(3),+B.x.toFixed(2),+B.y.toFixed(2),S.players.map(q=>q.team==='away'&&!q.gk?[+q.x.toFixed(2),+q.y.toFixed(2)]:0)]);}catch(e){}},16)})();`;
const braccio = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r1597-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__V97', CPM_SEME: '42', CPM_GI: FILA.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(FILA.map(gi => misura(gi, A.filter(q => q[0] === gi)))); }); });
function misura(gi, R) {
  if (R.length < 60) return { gi, campioni: R.length };
  const L = R[R.length - 1], dist = (q, i) => Math.hypot(q[4][i][0] - q[2], (q[4][i][1] - q[3]) * 0.6); let win = -1, bd = 1e9, via = null, presa = null, fermo = 0, u = null;
  L[4].forEach((p, i) => { if (p && dist(L, i) < bd) { bd = dist(L, i); win = i; } });
  for (const q of R) { if (!q[4][win]) continue; const d = dist(q, win); if (via == null) { if (d > 1.2) via = q[1]; } else if (presa == null) { const dt = q[1] - u[1]; if (d < 0.9) presa = q[1]; else if (d < 2.2 && dt > 0 && Math.hypot(q[4][win][0] - u[4][win][0], (q[4][win][1] - u[4][win][1]) * 0.6) / dt < 1.5) fermo += dt; } u = q; }
  return { gi, campioni: R.length, scappa: via != null, fermo: +fermo.toFixed(2), presaDopo: via != null && presa != null ? +(presa - via).toFixed(2) : null, fine: +dist(L, win).toFixed(2) };
}
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G1597')]); let ok = true, cade = 0;
const dico = q => q.scappa ? `fermo accanto al pallone ${q.fermo} s, ${q.presaDopo == null ? 'mai preso' : `preso dopo ${q.presaDopo} s`}` : `non giudicata (${q.campioni} campioni, pallone mai scappato)`;
for (const q of V) { const p = !!q.scappa && q.presaDopo != null && q.fermo <= 0.15; ok = ok && p; console.log(`${p ? '✅' : '❌'} verde gi${q.gi}: ${dico(q)}`); }
for (const q of R) { const c = !!q.scappa && q.fermo >= 0.25; if (c) cade++; console.log(`${c ? '✅' : '·'} rosso gi${q.gi}: ${dico(q)}`); }
if (cade < 4) ok = false;
console.log(ok ? '✅ presa-1597 VERDE (verde col verde, rosso col rosso)' : `❌ presa-1597 ROSSO (il rosso cade in ${cade} scene su ${R.length}, ne servono 4)`); process.exit(ok ? 0 : 1);
