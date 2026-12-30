#!/usr/bin/env node
/* [giro 3831 · PO-4058] VINTO IL PALLONE, L'EROE CONTINUA A CORRERE. Partite vere a passo fisso, corpi accesi: seme 632 hl 1 (raddoppio vinto) e seme 598 hl 3 (contrasto vinto al limite dell'area).
   Strada del corpo disegnato nell'ultimo mezzo secondo della scena (3,1-3,6 s dalla scelta), in u/s. verde almeno 6 (misurato 9,2), rosso (__CPM_NO_G3831) al piu' 3 (misurato 0,6-0,9). Meno di 8 fotogrammi = non giudicato = rosso. ~90 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC31=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const e=window.__CPM_AV1029().find(q=>q&&q.proc&&q.root&&q.proc._isHero),h=e.root.position,A=window.__CC31;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,x:h.x,z:h.z});
}}catch(e){}return r;});})();`;
const gira = (seme, hl, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cc3831-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: String(seme), CPM_HL: String(hl), CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC31', CPM_FLAGS: rosso ? '__CPM_NO_G3831' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === hl && a.t >= 3.1 && a.t <= 3.65); let s = 0; for (let i = 1; i < F.length; i++) s += Math.hypot(F[i].x - F[i - 1].x, F[i].z - F[i - 1].z);
    fine(F.length < 8 ? null : +(s / (F[F.length - 1].t - F[0].t)).toFixed(1)); }); });
const g = [];
for (const [seme, hl] of [[632, 1], [598, 3]]) { const [v, r] = await Promise.all([gira(seme, hl, 0), gira(seme, hl, 1)]); console.log(`seme ${seme} hl ${hl}: verde ${v} · rosso ${r} u/s`);
  if (v == null || r == null) g.push(seme + ' non giudicato'); else { if (v < 6) g.push(`seme ${seme}: eroe a ${v} u/s col pallone vinto`); if (r > 3) g.push(`seme ${seme}: il rosso non separa`); } }
console.log(g.length ? '❌ continua-corsa-3831 ROSSO: ' + g.join(' · ') : '✅ continua-corsa-3831: l\'eroe porta via il pallone fino in fondo'); process.exit(g.length ? 1 : 0);
