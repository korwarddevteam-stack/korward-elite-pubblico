#!/usr/bin/env node
/* [giro 3403 · PO-3630] IL PASSAGGIO ASPETTA IL PALLONE. Partita vera a passo fisso, corpi accesi: seme 488 hl 3 «Dai e vai corto», alla scelta il pallone e' a 17 u, da un compagno.
   Distanza minima fra il corpo disegnato dell'eroe e il pallone nel primo secondo, e strada fatta dall'eroe fino a quel momento. Verde: pallone entro 1,2 u ed eroe avanzato meno di 0,5 u.
   Rosso (__CPM_NO_G3403): l'eroe calcia a vuoto e il pallone non arriva sotto 1,6 u. Meno di 20 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CA03=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const h=window.__CPM_AV1029().find(q=>q&&q.proc&&q.root&&q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__CA03;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,x:h.x,z:h.z,bx:b[0],bz:b[2]});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ca3403-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '488', CPM_HL: '3', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CA03', CPM_FLAGS: rosso ? '__CPM_NO_G3403' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 3 && a.t < 1); if (F.length < 20) return fine(null);
    const dist = f => Math.hypot(f.bx - f.x, f.bz - f.z); let min = 99, corsa = 0;
    for (const f of F) if (dist(f) < min) { min = dist(f); corsa = Math.hypot(f.x - F[0].x, f.z - F[0].z); }
    fine({ n: F.length, d0: +dist(F[0]).toFixed(1), min: +min.toFixed(2), corsa: +corsa.toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else {
  if (v.d0 < 8) g.push('il pallone non parte lontano'); if (v.min > 1.2) g.push(`pallone a ${v.min} u dall'eroe`);
  if (v.corsa > 0.5) g.push(`eroe gia' avanti di ${v.corsa} u`); if (r.min < 1.6) g.push('il rosso non separa'); }
console.log(g.length ? '❌ calcio-attende-3403 ROSSO: ' + g.join(' · ') : '✅ calcio-attende-3403: l\'eroe aspetta il pallone e lo gioca'); process.exit(g.length ? 1 : 0);
