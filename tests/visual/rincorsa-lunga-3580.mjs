#!/usr/bin/env node
/* [giro 3580 · PO-3807] LA RINCORSA DURA QUANTO IL FINALE. Partita vera a passo fisso, corpi accesi: seme 531 hl 2 «Contrasto pulito senza fallo» perso.
   Fra 1,5 e 3,5 s dalla scelta: strada dell'eroe e dell'avversario col pallone, e quanto a lungo l'eroe e' fermo (sotto 0,8 u/s).
   Verde: eroe fermo al piu' 0,35 s, avversario che fa almeno 14 u. Rosso (__CPM_NO_G3580): eroe fermo almeno 0,7 s. Meno di 40 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RL80=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__RL80;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],c:L.filter(q=>!q.proc._isHero).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rl3580-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '531', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RL80', CPM_FLAGS: rosso ? '__CPM_NO_G3580' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 2); if (!S.length) return fine(null);
    const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), ladro = S[0].c.map((p, i) => [dist(p, S[0].b), i]).sort((a, b) => a[0] - b[0])[0][1]; // chi ha il pallone quando la scena comincia
    const F = S.filter(a => a.t >= 1.5 && a.t <= 3.5); if (F.length < 40) return fine(null);
    let fermo = 0, eroe = 0, altro = 0; for (let i = 1; i < F.length; i++) { const a = F[i - 1], b = F[i], dt = b.t - a.t, d = dist(a.h, b.h); eroe += d; altro += dist(a.c[ladro], b.c[ladro]); if (dt > 0 && d / dt < 0.8) fermo += dt; }
    fine({ n: F.length, fermo: +fermo.toFixed(2), eroe: +eroe.toFixed(1), altro: +altro.toFixed(1) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.fermo > 0.35) g.push(`l'eroe si ferma ${v.fermo} s prima della fine`); if (v.altro < 14) g.push(`chi scappa si pianta (${v.altro} u)`); if (r.fermo < 0.7) g.push('il rosso non separa'); }
console.log(g.length ? '❌ rincorsa-lunga-3580 ROSSO: ' + g.join(' · ') : '✅ rincorsa-lunga-3580: eroe e avversario corrono fino alla fine'); process.exit(g.length ? 1 : 0);
