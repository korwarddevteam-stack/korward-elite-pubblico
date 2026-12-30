#!/usr/bin/env node
/* [giro 3403 · PO-3630] IL PASSAGGIO ASPETTA IL PALLONE. [giro 3762 · PO-3989] Scene forzate gi97 e gi30 (azione 2, un passaggio) a passo fisso, corpi accesi, col pallone messo sulla bandierina
   nel momento in cui l'eroe comincia a calciare (gancio del banco __CPM_CALCIO3433, uguale nei due bracci): prima si giocava una partita intera (seme 488 hl 3), che oggi va diversa e col pallone gia'
   ai piedi non giudicava niente. Si guarda il pallone da quando e' lontano (oltre 8 u) a 2,3 s: distanza minima dal corpo disegnato, strada fatta dall'eroe fino ad allora, gesto ancora in corso.
   Verde: pallone entro 1,2 u, eroe avanzato meno di 0,5 u, gesto vivo. Rosso (__CPM_NO_G3403): calcia a vuoto e corre via, il pallone non arriva sotto 1,6 u.
   Una scena col pallone mai lontano o con meno di 20 fotogrammi = non giudicata = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const FILA = [97, 30];
const LETTORE = `(()=>{window.__CA03=[];let pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){t0=n;pf=ph;}
if(ph==='hl_result'){const e=window.__CPM_AV1029().find(q=>q&&q.proc&&q.root&&q.proc._isHero),h=e.root.position,b=window.__CPM_G96().bw,A=window.__CA03;if(!A.length||A[A.length-1].n!==n)A.push({n,gi:(window.__CPM_CURSIT()||{}).gi,t:(n-t0)/1000,g:e._gName||'',x:h.x,z:h.z,bx:b[0],bz:b[2]});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ca3403-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '3', CPM_GI: FILA.join(','), CPM_AZ: '2', CPM_SEC: '2.5', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_ARRAY: '__CA03', CPM_FLAGS: '__CPM_CALCIO3433=1' + (rosso ? ',__CPM_NO_G3403' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const dist = f => Math.hypot(f.bx - f.x, f.bz - f.z);
    fine(FILA.map(gi => { let F = A.filter(a => a.gi === gi && a.t < 2.3); const i = F.findIndex(f => dist(f) > 8); if (i < 0 || F.length - i < 20) return null; F = F.slice(i);
      let min = 99, corsa = 0, gesto = ''; for (const f of F) if (dist(f) < min) { min = dist(f); gesto = f.g; corsa = Math.hypot(f.x - F[0].x, f.z - F[0].z); if (min <= 1.2) break; }
      return { n: F.length, d0: +dist(F[0]).toFixed(1), min: +min.toFixed(2), corsa: +corsa.toFixed(2), gesto }; })); }); });
const [V, R] = await Promise.all([gira(0), gira(1)]), g = [];
FILA.forEach((gi, i) => { const v = V[i], r = R[i]; console.log(`gi${gi} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`); if (!v || !r) return g.push(`gi${gi} non giudicata`);
  if (v.min > 1.2) g.push(`gi${gi} pallone a ${v.min} u dall'eroe`); if (v.corsa > 0.5) g.push(`gi${gi} eroe gia' avanti di ${v.corsa} u`); if (!v.gesto) g.push(`gi${gi} gesto gia' finito all'arrivo del pallone`);
  if (r.min < 1.6) g.push(`gi${gi} il rosso non separa`); });
console.log(g.length ? '❌ calcio-attende-3403 ROSSO: ' + g.join(' · ') : '✅ calcio-attende-3403: l\'eroe aspetta il pallone e lo gioca'); process.exit(g.length ? 1 : 0);
