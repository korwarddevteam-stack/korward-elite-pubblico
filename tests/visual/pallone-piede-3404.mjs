#!/usr/bin/env node
/* [giro 3404 · PO-3631] IL LANCIO GIA' ARRIVATO NON SI RIGIOCA. Partita vera a passo fisso, corpi accesi: seme 490 hl 7 «Conclusione di prima», pallone gia' fra i piedi dell'eroe alla scelta.
   Nei primi 0,45 s: quota massima del pallone e passo piu' lungo fra due fotogrammi. Verde: quota sotto 0,3 u (rotola) e passo fino a 0,35 u (misurato 0,30). Rosso (__CPM_NO_G3404): il pallone fa un saltello
   da solo, oltre 0,45 u. Meno di 10 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__PP04=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const h=window.__CPM_AV1029().find(q=>q&&q.proc&&q.root&&q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__PP04;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,x:h.x,z:h.z,bx:b[0],by:b[1],bz:b[2]});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pp3404-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '490', CPM_HL: '7', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__PP04', CPM_FLAGS: rosso ? '__CPM_NO_G3404' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 7 && a.t < 0.45); if (F.length < 10) return fine(null);
    const d0 = Math.hypot(F[0].bx - F[0].x, F[0].bz - F[0].z); let passo = 0; for (let i = 1; i < F.length; i++) passo = Math.max(passo, Math.hypot(F[i].bx - F[i - 1].bx, F[i].bz - F[i - 1].bz));
    fine({ n: F.length, d0: +d0.toFixed(2), quota: +Math.max(...F.map(f => f.by)).toFixed(2), passo: +passo.toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else {
  if (v.d0 > 1.2) g.push('il pallone non parte dai piedi'); if (v.quota > 0.3) g.push(`pallone a quota ${v.quota}`);
  if (v.passo > 0.35) g.push(`passo di ${v.passo} u in un fotogramma`); if (r.quota < 0.45) g.push('il rosso non separa'); }
console.log(g.length ? '❌ pallone-piede-3404 ROSSO: ' + g.join(' · ') : '✅ pallone-piede-3404: il pallone resta ai piedi e rotola'); process.exit(g.length ? 1 : 0);
