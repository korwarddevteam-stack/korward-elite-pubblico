#!/usr/bin/env node
/* [giro 3539 · PO-3766] CHI RINCORRE RESTA UN PASSO DIETRO, NON DENTRO IL CORPO DI CHI SCAPPA. Partita vera a passo fisso, corpi accesi: seme 515 hl 2 «Anticipa sul primo controllo» persa.
   Fra 1,3 e 2,4 s dalla scelta, mentre l'eroe rincorre: distanza minima fra l'eroe e l'avversario col pallone, e fra quell'avversario e gli altri corpi (stampata, non giudicata).
   Verde: mai sotto 0,95 u. Rosso (__CPM_NO_G3539): sotto 0,8 u (misurato 0,6). Meno di 30 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RC39=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__RC39;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],c:L.filter(q=>!q.proc._isHero).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rc3539-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '515', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RC39', CPM_FLAGS: rosso ? '__CPM_NO_G3539' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 2); if (!S.length) return fine(null);
    const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), ladro = S[0].c.map((p, i) => [dist(p, S[0].b), i]).sort((a, b) => a[0] - b[0])[0][1]; // chi ha il pallone quando la scena comincia
    const F = S.filter(a => a.t >= 1.3 && a.t <= 2.4); if (F.length < 30) return fine(null);
    fine({ n: F.length, eroe: +Math.min(...F.map(a => dist(a.h, a.c[ladro]))).toFixed(2), altri: +Math.min(...F.map(a => Math.min(...a.c.filter((_, i) => i !== ladro).map(p => dist(p, a.c[ladro]))))).toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.eroe < 0.95) g.push(`l'eroe corre dentro il corpo di chi scappa (${v.eroe} u)`); if (r.eroe > 0.8) g.push('il rosso non separa'); }
console.log(g.length ? '❌ rincorsa-corpo-3539 ROSSO: ' + g.join(' · ') : '✅ rincorsa-corpo-3539: chi rincorre resta un passo dietro'); process.exit(g.length ? 1 : 0);
