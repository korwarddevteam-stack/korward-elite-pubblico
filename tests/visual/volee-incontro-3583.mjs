#!/usr/bin/env node
/* [giro 3583 · PO-3810] AL VOLO LA GAMBA SI CARICA MENTRE IL PALLONE ARRIVA. Partita vera a passo fisso, corpi accesi: seme 539 hl 3 «Volee di collo potente».
   Quanto a lungo il pallone sta addosso all'eroe (sotto 0,8 u in pianta) prima di ripartire. Verde: al piu' 0,4 s, e il pallone gli arriva davvero.
   Rosso (__CPM_NO_G3583): almeno 0,6 s. Meno di 40 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__VI83=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__VI83;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],c:L.filter(q=>!q.proc._isHero).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vi3583-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '539', CPM_HL: '3', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__VI83', CPM_FLAGS: rosso ? '__CPM_NO_G3583' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 3); if (!S.length) return fine(null);
    const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), F = S.filter(a => a.t <= 2.6); if (F.length < 40) return fine(null);
    let addosso = 0; for (let i = 1; i < F.length; i++) if (dist(F[i].h, F[i].b) < 0.8) addosso += F[i].t - F[i - 1].t;
    fine({ n: F.length, addosso: +addosso.toFixed(2), arrivo: +Math.min(...F.map(a => dist(a.h, a.b))).toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.addosso > 0.4) g.push(`il pallone resta addosso all'eroe ${v.addosso} s prima del tiro`); if (v.arrivo > 0.8) g.push(`il pallone non gli arriva (${v.arrivo} u)`); if (r.addosso < 0.6) g.push('il rosso non separa'); }
console.log(g.length ? '❌ volee-incontro-3583 ROSSO: ' + g.join(' · ') : "✅ volee-incontro-3583: il cross si colpisce al volo mentre arriva"); process.exit(g.length ? 1 : 0);
