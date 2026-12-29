#!/usr/bin/env node
/* [giro 3579 · PO-3806] TOLTO IL PALLONE SULLA FINTA, CHI L'HA TOLTO CI VA SUBITO. Restava piantato fino alla fine del suo gesto mentre il pallone stava fermo da solo sull'erba.
   Visto in partita vera (seme 527 momento 3); banco a passo fisso, dribbling falliti: gi30, gi120 (az.2), gi174 (az.2), una pagina ciascuno.
   La frase d'esito e' forzata su un contrasto in piedi: con la scivolata chi toglie il pallone deve prima rialzarsi.
   solo = secondi, nei primi 2,2 s dalla scelta, col pallone a oltre 1 u sia dall'eroe sia da ogni altro corpo (corpi disegnati).
   Verde: solo <= 0,35 (misurati 0-0,23). Rosso (__CPM_NO_G3579): almeno 0,1 s in piu' (misurati 0,13-0,43 in piu'). Meno di 40 fotogrammi = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = (process.env.CPM_GI || '30:0,120:2,174:2').split(',');
const film = (s, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'lp3579-')), [gi, az] = s.split(':');
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az || '0', CPM_ESITO: 'fail', CPM_SEC: '3', CPM_TOD: 'day', CPM_OGNI: '900', CPM_W: '200', CPM_H: '390', CPM_ARRAY: '__C79', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3579=1' : ''),
    CPM_INIT: `(()=>{window.__C79=[];window.__CPM_TX2146='legge la finta e ti porta via il pallone';const T=window.requestAnimationFrame;let t0=0,pf='';window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const A=window.__C79,ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_result'){t0=n;A.length=0;}pf=ph;}if(ph==='hl_result'){const b=window.__CPM_G96().bw;let h=99,m=99;for(const a of window.__CPM_AV1029()){if(!a||!a.proc||!a.root)continue;const q=a.root.position,e=Math.hypot(q.x-b[0],q.z-b[2]);if(a.proc._isHero)h=e;else if(e<m)m=e;}if(!A.length||n>A[A.length-1].n)A.push({n,t:(n-t0)/1000,h,m});}}catch(e){}return r;});})()` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: A.length, solo: +A.reduce((s, a, i) => s + (i && a.t < 2.2 && a.h > 1 && a.m > 1 ? a.t - A[i - 1].t : 0), 0).toFixed(2) }); }); });
const g = [];
for (const s of GI) { const [v, r] = await Promise.all([film(s, 0), film(s, 1)]); console.log(`gi${s} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 40 || r.n < 40) { g.push(`gi${s} non giudicato`); continue; }
  if (v.solo > 0.35) g.push(`gi${s} pallone solo per ${v.solo} s`); if (r.solo - v.solo < 0.1) g.push(`gi${s} il rosso non separa`); }
console.log(g.length ? '❌ ladro-pronto-3579 ROSSO: ' + g.join(' · ') : '✅ ladro-pronto-3579: chi toglie il pallone lo segue subito'); process.exit(g.length ? 1 : 0);
