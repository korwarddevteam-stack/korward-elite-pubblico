#!/usr/bin/env node
/* [giro 3581 · PO-3808] CHI CALCIA O CONTROLLA UN CROSS GLI VA INCONTRO DA SUBITO. Partita vera a passo fisso, corpi accesi: seme 533 hl 5 «Controllo e tiro fermo».
   Nei primi 1,2 s dalla scelta, col pallone in volo: quanto a lungo l'eroe sta fermo (sotto 0,8 u/s) e quanto e' lontano il pallone quando arriva.
   Verde: fermo al piu' 0,28 s, pallone a meno di 1,1 u. Rosso (__CPM_NO_G3581): fermo almeno 0,42 s. Meno di 25 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CI81=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__CI81;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],c:L.filter(q=>!q.proc._isHero).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ci3581-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '533', CPM_HL: '5', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__CI81', CPM_FLAGS: rosso ? '__CPM_NO_G3581' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 5); if (!S.length) return fine(null);
    const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), F = S.filter(a => a.t <= 1.2); if (F.length < 25) return fine(null);
    let fermo = 0; for (let i = 1; i < F.length; i++) { const dt = F[i].t - F[i - 1].t; if (dt > 0 && dist(F[i].h, F[i - 1].h) / dt < 0.8) fermo += dt; }
    fine({ n: F.length, fermo: +fermo.toFixed(2), arrivo: +Math.min(...S.filter(a => a.t < 1.7).map(a => dist(a.h, a.b))).toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.fermo > 0.28) g.push(`l'eroe aspetta fermo il cross ${v.fermo} s`); if (v.arrivo > 1.1) g.push(`il pallone non gli arriva (${v.arrivo} u)`); if (r.fermo < 0.42) g.push('il rosso non separa'); }
console.log(g.length ? '❌ cross-incontro-3581 ROSSO: ' + g.join(' · ') : "✅ cross-incontro-3581: l'eroe va incontro al cross appena si alza"); process.exit(g.length ? 1 : 0);
