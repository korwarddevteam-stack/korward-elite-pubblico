#!/usr/bin/env node
/* [giro 3633 · PO-3860] LA STERZATA PORTA VIA IL PALLONE. Partita vera a passo fisso, corpi accesi: seme 554 hl 7 «Sterzata esterna e cross» riuscita.
   Strada in linea d'aria del pallone e dell'eroe da 0,35 a 1,0 s dalla scelta (dentro il gesto).
   Verde: pallone almeno 1,5 u, eroe almeno 1 u. Rosso (__CPM_NO_G3633): pallone al piu' 0,5 u (l'eroe gira accanto a un pallone fermo). Meno di 8 fotogrammi = non giudicato = rosso. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RL33=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__RL33;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],d:(window.__CPM_G2322||{}).d||0,c:L.filter(q=>!q.proc._isHero).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rl3633-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '554', CPM_HL: '7', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RL33', CPM_FLAGS: rosso ? '__CPM_NO_G3633' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 7); if (!S.length) return fine(null);
    const F = S.filter(a => a.t >= 0.35 && a.t <= 1.0); if (F.length < 8) return fine(null);
    const L = (A, k) => +Math.hypot(A[0][k][0] - A[A.length - 1][k][0], A[0][k][1] - A[A.length - 1][k][1]).toFixed(1);
    fine({ n: F.length, eroe: L(F, 'h'), pallone: L(F, 'b') }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.eroe < 1) g.push(`l'eroe fa solo ${v.eroe} u`); if (v.pallone < 1.5) g.push(`il pallone fa solo ${v.pallone} u`); if (r.pallone > 0.5) g.push('il rosso non separa'); }
console.log(g.length ? '❌ sterzata-pallone-3633 ROSSO: ' + g.join(' · ') : '✅ sterzata-pallone-3633: la sterzata porta via il pallone'); process.exit(g.length ? 1 : 0);
