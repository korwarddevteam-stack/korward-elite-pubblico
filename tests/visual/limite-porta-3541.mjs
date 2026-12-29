#!/usr/bin/env node
/* [giro 3541 · PO-3768] VINTO IL PALLONE VICINO ALL'AREA, L'EROE LO PORTA VIA LUNGO IL LIMITE. Partita vera a passo fisso, corpi accesi: seme 517 hl 2 «Contrasto pulito senza fallo» riuscito.
   Fra 1 e 3 s dalla scelta: strada fatta dall'eroe, avanzamento massimo (l'area del 3D comincia a 32,1; regola del pezzo 12) e quanto torna indietro dal punto piu' lontano.
   Verde: almeno 8 u di strada, mai oltre 34 u verso la porta, ritorno al massimo 0,5 u. Rosso (__CPM_NO_G3541): meno di 3 u. Meno di 30 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__LP41=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__LP41;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],c:L.filter(q=>!q.proc._isHero).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lp3541-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '517', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__LP41', CPM_FLAGS: rosso ? '__CPM_NO_G3541' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 2); if (!S.length) return fine(null);
    const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const F = S.filter(a => a.t >= 1 && a.t <= 3); if (F.length < 30) return fine(null);
    const D = F.map(a => dist(a.h, F[0].h)), M = Math.max(...D);
    fine({ n: F.length, strada: +M.toFixed(1), avanti: +Math.max(...F.map(a => a.h[0])).toFixed(1), torna: +(M - D[D.length - 1]).toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.strada < 8) g.push(`l'eroe si ferma dopo ${v.strada} u`); if (v.avanti > 34) g.push(`entra in area (${v.avanti})`); if (v.torna > 0.5) g.push(`torna indietro di ${v.torna} u`); if (r.strada > 3) g.push('il rosso non separa'); }
console.log(g.length ? '❌ limite-porta-3541 ROSSO: ' + g.join(' · ') : '✅ limite-porta-3541: vinto il pallone, lo porta via di corsa'); process.exit(g.length ? 1 : 0);
