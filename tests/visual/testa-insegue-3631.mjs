#!/usr/bin/env node
/* [giro 3631 · PO-3858] COLPO DI TESTA MURATO, L'EROE RINCORRE CHI HA IL PALLONE. Partita vera a passo fisso, corpi accesi: seme 546 hl 4 «Colpo di testa piazzato» murato.
   Da 3,9 a 4,6 s dalla scelta: distanza media fra eroe e pallone; e strada del pallone da 2,9 s in poi (se nessuno lo raccoglie resta fermo).
   Verde: media al piu' 2,4 u e pallone che fa almeno 3 u. Dalle 2,3 alle 2,7 s: distanza dall'avversario che sta seguendo (__CPM_G2322.d), verde al piu' 5 u.
   Rosso (__CPM_NO_G3631): almeno 6,5 u, quello scelto col cross ancora in volo (dove finisce il pallone nel rosso balla da un giro all'altro, l'avversario sbagliato no). Meno di 12 fotogrammi = non giudicato = rosso. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RL31=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__RL31;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],d:(window.__CPM_G2322||{}).d||0,c:L.filter(q=>!q.proc._isHero).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rl3631-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '546', CPM_HL: '4', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RL31', CPM_FLAGS: rosso ? '__CPM_NO_G3631' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 4); if (!S.length) return fine(null);
    const F = S.filter(a => a.t >= 3.9 && a.t <= 4.6), Q = S.filter(a => a.t >= 2.9 && a.t <= 4.6); if (F.length < 12) return fine(null);
    const D = F.map(a => Math.hypot(a.h[0] - a.b[0], a.h[1] - a.b[1])), p = Q[0].b, q = Q[Q.length - 1].b;
    const G = S.filter(a => a.t >= 2.3 && a.t <= 2.7).map(a => a.d);
    fine({ n: F.length, segue: G.length ? +(G.reduce((x, y) => x + y, 0) / G.length).toFixed(1) : 99, media: +(D.reduce((x, y) => x + y, 0) / D.length).toFixed(2), pallone: +Math.hypot(p[0] - q[0], p[1] - q[1]).toFixed(1) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.media > 2.4) g.push(`l'eroe resta a ${v.media} u dal pallone`); if (v.pallone < 3) g.push('nessuno raccoglie il pallone'); if (v.segue > 5) g.push(`segue un avversario a ${v.segue} u`); if (r.segue < 6.5) g.push('il rosso non separa'); }
console.log(g.length ? '❌ testa-insegue-3631 ROSSO: ' + g.join(' · ') : '✅ testa-insegue-3631: dopo la testa murata rincorre chi ha il pallone'); process.exit(g.length ? 1 : 0);
