#!/usr/bin/env node
/* [giro 3673 · PO-3900] DUELLO PERSO: CHI RUBA IL PALLONE NON SI FERMA A META' SCENA. Partita vera a passo fisso, corpi accesi: seme 591 hl 4 «Resisti alla carica» persa.
   Corpi disegnati fra 2,6 e 3,3 s dalla scelta: strada di Pearce (col pallone) e dell'eroe, distanza minima fra i due. Verde: almeno 3 u ciascuno, mai sotto 1,3 u. Rosso (__CPM_NO_G3673): Pearce al piu' 1 u.
   Meno di 12 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC73=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__CC73;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,h:[h.x,h.z],t:(n-t0)/1000,o:L.filter(q=>q!==e&&!q._isGk&&!q._isRef).map(q=>[q.proc._nf||'',q.root.position.x-h.x,q.root.position.z-h.z])});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lc3673-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '591', CPM_HL: '4', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC73', CPM_FLAGS: rosso ? '__CPM_NO_G3673' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 4 && a.t > 2.6 && a.t < 3.3); if (F.length < 12) return fine(null);
    let min = 9; const P = F.map(f => { const o = f.o.find(q => /Pearce/.test(q[0])); if (!o) return null; min = Math.min(min, Math.hypot(o[1], o[2])); return [f.h[0] + o[1], f.h[1] + o[2]]; }).filter(Boolean); if (P.length < 12) return fine(null);
    const st = L => +Math.hypot(L[L.length - 1][0] - L[0][0], L[L.length - 1][1] - L[0][1]).toFixed(1); fine({ n: P.length, ladro: st(P), eroe: st(F.map(f => f.h)), min: +min.toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.ladro < 3) g.push(`chi ha il pallone fa ${v.ladro} u`); if (v.eroe < 3) g.push(`l'eroe fa ${v.eroe} u`); if (v.min < 1.3) g.push(`corpi a ${v.min} u`); if (r.ladro > 1) g.push('il rosso non separa'); }
console.log(g.length ? '❌ ladro-continua-3673 ROSSO: ' + g.join(' · ') : '✅ ladro-continua-3673: chi ruba scappa e l\'eroe lo rincorre fino in fondo'); process.exit(g.length ? 1 : 0);
