#!/usr/bin/env node
/* [giro 3646 · PO-3873] TIRO O TESTA MURATI, L'EROE GUARDA IL PALLONE E SI MUOVE. Partite vere a passo fisso, corpi accesi.
   A. seme 568 hl 3 «Roulette e tiro» murata, da 2,5 a 3 s dalla scelta: angolo medio fra il corpo disegnato e il pallone, strada fatta.
      Verde: angolo al piu' 25 gradi e almeno 0,7 u di strada. Rosso (__CPM_NO_G3646): almeno 55 gradi (di spalle) e al piu' 0,55 u (fermo).
   B. seme 546 hl 4 «Colpo di testa piazzato» murato, da 3,3 a 4,6 s: fotogrammi sopra 5 u/s col corpo girato di oltre 120 gradi rispetto alla corsa.
      Verde: al piu' 4. Rosso: almeno 12, balla col carico (rincorreva all'indietro). Meno di 14 fotogrammi (30 al secondo) = non giudicato = rosso. CPM_SOLO=A|B. ~1,5 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__MG46=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const h=window.__CPM_AV1029().find(q=>q&&q.proc&&q.proc._isHero).root,b=window.__CPM_G96().bw,A=window.__MG46;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,x:h.position.x,z:h.position.z,r:h.rotation.y,b:[b[0],b[2]]});}}catch(e){}return r;});})();`;
const ang = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b))) * 180 / Math.PI;
const gira = (seme, hl, da, a, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mg3646-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__MG46', CPM_FLAGS: rosso ? '__CPM_NO_G3646' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(q => q.sc === +hl && q.t >= da && q.t <= a); if (F.length < 14) return fine(null);
    let strada = 0, indietro = 0; for (let i = 1; i < F.length; i++) { const dx = F[i].x - F[i - 1].x, dz = F[i].z - F[i - 1].z, d = Math.hypot(dx, dz); strada += d; if (d / Math.max(1e-3, F[i].t - F[i - 1].t) > 5 && ang(Math.atan2(dx, dz), F[i].r) > 120) indietro++; }
    fine({ n: F.length, angolo: Math.round(F.reduce((s, q) => s + ang(Math.atan2(q.b[0] - q.x, q.b[1] - q.z), q.r), 0) / F.length), strada: +strada.toFixed(2), indietro }); }); });
const g = [], solo = process.env.CPM_SOLO || 'AB';
if (solo.includes('A')) { const [v, r] = await Promise.all([gira('568', '3', 2.5, 3, 0), gira('568', '3', 2.5, 3, 1)]); console.log(`A. tiro · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push('A: non giudicato'); else { if (v.angolo > 25 || v.strada < 0.7) g.push(`A: l'eroe sta fermo o di spalle al pallone murato (${v.angolo} gradi, ${v.strada} u)`); if (r.angolo < 55 || r.strada > 0.55) g.push('A: il rosso non separa'); } }
if (solo.includes('B')) { const [v, r] = await Promise.all([gira('546', '4', 3.3, 4.6, 0), gira('546', '4', 3.3, 4.6, 1)]); console.log(`B. testa · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push('B: non giudicato'); else { if (v.indietro > 4) g.push(`B: rincorre all'indietro per ${v.indietro} fotogrammi`); if (r.indietro < 12) g.push('B: il rosso non separa'); } }
console.log(g.length ? '❌ murato-guarda-3646 ROSSO: ' + g.join(' · ') : '✅ murato-guarda-3646: conclusione murata, l\'eroe guarda il pallone e corre in avanti'); process.exit(g.length ? 1 : 0);
