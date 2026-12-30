#!/usr/bin/env node
/* [giro 3671 · PO-3898] TESTA MURATA, CHI HA MURATO RACCOGLIE IL PALLONE E SE NE VA. Partita vera a passo fisso, corpi accesi: seme 583 hl 3 «Stacco in corsa potente» murato.
   Due misure, dalla scelta: quando il pallone e' ai piedi di un avversario (__CPM_R1263) e quanta strada fa il pallone fra 2,6 e 3,6 s.
   Verde: preso entro 2,7 s e almeno 3 u di strada. Rosso (__CPM_NO_G3671): preso almeno 0,25 s piu' tardi e almeno 2 u di strada in meno (giro 3942: le regole venute dopo hanno accorciato anche l'attesa del rosso, da 2,8 s a 2,54; il confronto resta netto, 2,18 contro 2,54 s e 7,2 contro 4 u). Senza scena = non giudicato = rosso. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RL71=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro'){sc++;window.__CPM_R1263=null;}t0=n;pf=ph;}
if(ph==='hl_result'){const b=window.__CPM_G96().bw,A=window.__RL71;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,b:[b[0],b[2]],c:window.__CPM_R1263?1:0});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rl3671-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '583', CPM_HL: '3', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RL71', CPM_FLAGS: '__CPM_REC1263=1' + (rosso ? ',__CPM_NO_G3671=1' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 3), Q = S.filter(a => a.t >= 2.6 && a.t <= 3.6); if (Q.length < 20) return fine(null);
    const c = S.find(a => a.c); let strada = 0; for (let i = 1; i < Q.length; i++) strada += Math.hypot(Q[i].b[0] - Q[i - 1].b[0], Q[i].b[1] - Q[i - 1].b[1]);
    fine({ n: Q.length, preso: c ? +c.t.toFixed(2) : 99, strada: +strada.toFixed(1) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.preso > 2.7) g.push(`pallone raccolto solo a ${v.preso} s`); if (v.strada < 3) g.push(`pallone quasi fermo: ${v.strada} u`); if (r.preso - v.preso < 0.25 || v.strada - r.strada < 2) g.push('il braccio rosso non separa'); }
console.log(g.length ? '❌ murata-raccolta-3671 ROSSO: ' + g.join(' · ') : '✅ murata-raccolta-3671: chi mura il colpo di testa raccoglie e se ne va'); process.exit(g.length ? 1 : 0);
