#!/usr/bin/env node
/* [giro 3798 · PO-4025] «DOPPIO PASSO E CROSS»: CHI E' SALTATO DALLA FINTA RESTA INDIETRO. Partite vere a passo fisso, corpi accesi, semi 621 hl 6 e 605 hl 7. Fra 2,25 e 2,6 s dalla scelta
   (la corsa verso il fondo, finita la finta) la distanza mediana fra l'eroe e l'avversario piu' vicino. Verde: almeno 3,5 u (misurato 5,2-6). Rosso (__CPM_NO_G3798): al piu' 2 u (misurato 1,3).
   Meno di 6 fotogrammi = non giudicato = rosso. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RC98=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__RC98;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],d:(window.__CPM_G2322||{}).d||0,c:L.filter(q=>q._team==='away'&&!q.proc._isHero&&Math.abs(q.root.position.x)<44).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = (rosso, seme, hl) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rc3798-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: String(seme), CPM_HL: String(hl), CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RC98', CPM_FLAGS: rosso ? '__CPM_NO_G3798' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === hl); if (!S.length) return fine(null);
    const F = S.filter(a => a.t >= 2.25 && a.t <= 2.6); if (F.length < 6) return fine(null);
    const d = F.map(a => Math.min(...a.c.map(c => Math.hypot(c[0] - a.h[0], c[1] - a.h[1])))).sort((x, y) => x - y);
    fine({ n: F.length, vicino: +d[d.length >> 1].toFixed(1) }); }); });
const R = [...await Promise.all([gira(0, 621, 6), gira(1, 621, 6)]), ...await Promise.all([gira(0, 605, 7), gira(1, 605, 7)])]; /* due pagine alla volta: quattro finiscono la memoria */
const g = []; [['621', R[0], R[1]], ['605', R[2], R[3]]].forEach(([n, v, r]) => { console.log(`${n}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push(n + ' non giudicato'); else { if (v.vicino < 3.5) g.push(`${n}: difensore saltato a ${v.vicino} u dall'eroe`); if (r.vicino > 2) g.push(n + ': il rosso non separa'); } });
console.log(g.length ? '❌ saltato-indietro-3798 ROSSO: ' + g.join(' · ') : '✅ saltato-indietro-3798: chi e\' stato saltato resta indietro fino al cross'); process.exit(g.length ? 1 : 0);
