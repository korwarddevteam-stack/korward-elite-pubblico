#!/usr/bin/env node
/* [giro 3630 · PO-3857] TIRO MURATO, L'EROE VA SUL PALLONE. Partita vera a passo fisso, corpi accesi: seme 542 hl 4 «Tiro a giro» murato.
   Dalla fine del tiro (1,9 s dalla scelta) a 3,2 s: distanza fra eroe e pallone, media e alla fine.
   Verde: media al piu' 3 u. Rosso (__CPM_NO_G3630): almeno 4 u alla fine (correva dalla parte opposta). Meno di 25 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RL30=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__RL30;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],c:L.filter(q=>!q.proc._isHero).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rl3630-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '542', CPM_HL: '4', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RL30', CPM_FLAGS: rosso ? '__CPM_NO_G3630' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 4); if (!S.length) return fine(null);
    const F = S.filter(a => a.t >= 1.9 && a.t <= 3.2); if (F.length < 25) return fine(null);
    const D = F.map(a => Math.hypot(a.h[0] - a.b[0], a.h[1] - a.b[1])); fine({ n: F.length, media: +(D.reduce((x, y) => x + y, 0) / D.length).toFixed(2), fine: +D[D.length - 1].toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.media > 3) g.push(`l'eroe resta a ${v.media} u dal pallone murato`); if (r.fine < 4) g.push('il rosso non separa'); }
console.log(g.length ? '❌ murato-pallone-3630 ROSSO: ' + g.join(' · ') : '✅ murato-pallone-3630: dopo il tiro murato va sul pallone'); process.exit(g.length ? 1 : 0);
