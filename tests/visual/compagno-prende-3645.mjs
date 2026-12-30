#!/usr/bin/env node
/* [giro 3645 · PO-3872] VINTA LA SCIVOLATA, IL COMPAGNO VA DRITTO SUL PALLONE. Partita vera a passo fisso, corpi accesi: seme 563 hl 2 «Scivolata netta» riuscita.
   Istante (dalla scelta) in cui il compagno vincitore ha il pallone (__CPM_TIENI31.pres) e strada dell'eroe da 1,6 a 3,2 s.
   Verde: presa entro 2 s (misurata 1,72), eroe almeno 4 u. Rosso (__CPM_NO_G3645): nessuna presa entro 2,6 s. Meno di 12 fotogrammi = non giudicato = rosso. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RL32=[];window.__CPM_TIENI31ON=1;let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__RL32;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],p:(window.__CPM_TIENI31||{}).pres||0,q:(window.__CPM_TIENI31||{}).ok===true?1:0});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rl3645-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '563', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RL32', CPM_FLAGS: (rosso ? '__CPM_NO_G3645,' : '') + '__CPM_NO_G3802'/* giro 3802: la scivolata parte 0,3 s dopo, a immagine visibile; qui si misura il tempo del compagno, quindi spento nei due bracci */ } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 2); if (!S.length) return fine(null);
    const F = S.filter(a => a.t >= 1.6 && a.t <= 3.2); if (F.length < 12 || !S.some(a => a.q)) return fine(null);
    const P = S.find(a => a.p), z = F[F.length - 1].h;
    fine({ n: F.length, presa: P ? +P.t.toFixed(2) : 99, eroe: +Math.hypot(F[0].h[0] - z[0], F[0].h[1] - z[1]).toFixed(1) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.presa > 2) g.push(`il compagno prende il pallone solo a ${v.presa} s`); if (v.eroe < 4) g.push(`l'eroe fa solo ${v.eroe} u`); if (r.presa < 2.6) g.push('il rosso non separa'); }
console.log(g.length ? '❌ compagno-prende-3645 ROSSO: ' + g.join(' · ') : '✅ compagno-prende-3645: vinta la scivolata il compagno prende subito il pallone'); process.exit(g.length ? 1 : 0);
