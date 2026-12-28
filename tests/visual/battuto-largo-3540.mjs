#!/usr/bin/env node
/* [giro 3540 · PO-3767] VINTA LA CHIUSURA, IL BATTUTO NON CORRE ADDOSSO AL COMPAGNO CHE HA PRESO IL PALLONE. Partita vera a passo fisso, corpi accesi: seme 516 hl 1 «Chiusura immediata» riuscita.
   Fra 1,6 e 3,1 s dalla scelta: distanza minima fra il compagno col pallone e gli altri corpi. Verde: mai sotto 0,9 u. Rosso (__CPM_NO_G3540): sotto 0,7 u. Meno di 30 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CB40=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__CB40;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],c:L.filter(q=>!q.proc._isHero).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cb3540-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '516', CPM_HL: '1', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__CB40', CPM_FLAGS: rosso ? '__CPM_NO_G3540' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 1); if (!S.length) return fine(null);
    const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const F = S.filter(a => a.t >= 1.6 && a.t <= 3.1); if (F.length < 30) return fine(null);
    const padrone = F[0].c.map((p, i) => [dist(p, F[0].b), i]).sort((a, b) => a[0] - b[0])[0][1]; // il compagno che ha gia' preso il pallone
    fine({ n: F.length, altri: +Math.min(...F.map(a => Math.min(...a.c.filter((_, i) => i !== padrone).map(p => dist(p, a.c[padrone]))))).toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.altri < 0.9) g.push(`un altro corpo passa dentro il compagno col pallone (${v.altri} u)`); if (r.altri > 0.7) g.push('il rosso non separa'); }
console.log(g.length ? '❌ battuto-largo-3540 ROSSO: ' + g.join(' · ') : '✅ battuto-largo-3540: il compagno riparte senza nessuno addosso'); process.exit(g.length ? 1 : 0);
