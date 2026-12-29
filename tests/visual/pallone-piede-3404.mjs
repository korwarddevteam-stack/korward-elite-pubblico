#!/usr/bin/env node
/* [giro 3404 · PO-3631] IL LANCIO GIA' ARRIVATO NON SI RIGIOCA. [giro 3762 · PO-3989] Scene forzate «uno contro uno» gi0, 10, 97, 160 (azione 1) a passo fisso, corpi accesi, col pallone gia' fra i
   piedi dell'eroe: prima si giocava una partita intera (seme 490 hl 7), che oggi va diversa e nel braccio rosso non mostrava piu' il difetto. Nei primi 0,45 s: quota massima del pallone, passo piu'
   lungo fra due fotogrammi, e quanto il pallone si allontana dal corpo nei primi 0,2 s, con l'eroe ancora fermo. Verde: quota sotto 0,3 u (rotola), passo fino a 0,42 u (misurato 0,37: qui parte
   proprio sotto il corpo e il primo tocco lo porta avanti di 1 u), distanza sotto 0,4 u (0,03). Rosso (__CPM_NO_G3404): saltello da solo oltre 0,45 u (0,57) e via di 1,3 u con l'eroe fermo.
   Una scena con meno di 10 fotogrammi o col pallone lontano dai piedi alla scelta = non giudicata = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const FILA = [0, 10, 97, 160];
const LETTORE = `(()=>{window.__PP04=[];let pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){t0=n;pf=ph;}
if(ph==='hl_result'){const h=window.__CPM_AV1029().find(q=>q&&q.proc&&q.root&&q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__PP04;if(!A.length||A[A.length-1].n!==n)A.push({n,gi:(window.__CPM_CURSIT()||{}).gi,t:(n-t0)/1000,x:h.x,z:h.z,bx:b[0],by:b[1],bz:b[2]});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pp3404-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '3', CPM_GI: FILA.join(','), CPM_AZ: '1', CPM_SEC: '1.5', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_ARRAY: '__PP04', CPM_FLAGS: rosso ? '__CPM_NO_G3404' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    fine(FILA.map(gi => { const F = A.filter(a => a.gi === gi && a.t < 0.45); if (F.length < 10) return null; const D = f => Math.hypot(f.bx - f.x, f.bz - f.z);
      let passo = 0; for (let i = 1; i < F.length; i++) passo = Math.max(passo, Math.hypot(F[i].bx - F[i - 1].bx, F[i].bz - F[i - 1].bz));
      return { d0: +D(F[0]).toFixed(2), quota: +Math.max(...F.map(f => f.by)).toFixed(2), passo: +passo.toFixed(2), via: +Math.max(...F.filter(f => f.t <= 0.21).map(D)).toFixed(2) }; })); }); });
const [V, R] = await Promise.all([gira(0), gira(1)]), g = [];
FILA.forEach((gi, i) => { const v = V[i], r = R[i]; console.log(`gi${gi} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r || v.d0 > 1.2 || r.d0 > 1.2) return g.push(`gi${gi} non giudicata`);
  if (v.quota > 0.3) g.push(`gi${gi} pallone a quota ${v.quota}`); if (v.passo > 0.42) g.push(`gi${gi} passo di ${v.passo} u in un fotogramma`); if (v.via > 0.4) g.push(`gi${gi} il pallone va via di ${v.via} u con l'eroe fermo`);
  if (r.quota < 0.45 || r.via < 0.8) g.push(`gi${gi} il rosso non separa`); });
console.log(g.length ? '❌ pallone-piede-3404 ROSSO: ' + g.join(' · ') : '✅ pallone-piede-3404: il pallone resta ai piedi e rotola'); process.exit(g.length ? 1 : 0);
