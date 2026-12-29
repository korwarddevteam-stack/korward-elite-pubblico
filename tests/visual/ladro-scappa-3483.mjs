#!/usr/bin/env node
/* [giro 3483 · PO-3710] CHI RUBA IL PALLONE SULLA FINTA SCAPPA DI CORSA E L'EROE LO INSEGUE. Se ne andava a 3-4 u/s, a passeggio, e l'eroe che lo rincorreva restava quasi fermo.
   Visto in partita vera (seme 500 momento 5); banco a passo fisso, falliti: gi30, gi120 (az.2), gi174 (az.2).
   palla, eroe = velocita' medie in u/s fra 1,7 e 2,9 s dalla scelta · dist = distanza media eroe-pallone nello stesso tratto.
   Verde: palla >= 4,3, eroe >= 4, dist <= 2,4 (misurati 4,8-6,2 · 4,5-5,8 · 1,7-1,9). Rosso: palla <= 3,6 (2,5-2,9). Meno di 40 fotogrammi = non giudicato = rosso. Rosso: __CPM_NO_G3483 (e 3579, che anticipa la partenza). */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = (process.env.CPM_GI || '30:0,120:2,174:2').split(',');
const film = (s, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ls3483-')), [gi, az] = s.split(':');
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az || '0', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_TOD: 'day', CPM_OGNI: '900', CPM_W: '200', CPM_H: '390', CPM_ARRAY: '__C32', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3483=1,__CPM_NO_G3579=1' : ''),
    CPM_INIT: `(()=>{window.__C32=[];const T=window.requestAnimationFrame;let t0=0,pf='';window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const A=window.__C32,ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_result'){t0=n;A.length=0;}pf=ph;}if(ph==='hl_result'){const g=window.__CPM_G96();if(g&&g.hw&&g.bw&&(!A.length||n>A[A.length-1].n))A.push({n,t:(n-t0)/1000,h:g.hw,b:g.bw,arc:g.arc});}}catch(e){}return r;});})()` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const n = A.length, T = A.filter(a => a.t > 1.7 && a.t < 2.9), sec = T.length > 5 ? T[T.length - 1].t - T[0].t : 0;
    const v = (x, z) => sec ? +(T.slice(1).reduce((s, a, i) => s + Math.hypot(x(a) - x(T[i]), z(a) - z(T[i])), 0) / sec).toFixed(1) : null;
    ok({ s, n, palla: v(a => a.b[0], a => a.b[2]), eroe: v(a => a.h[0], a => a.h[1]), dist: +(T.reduce((c, a) => c + Math.hypot(a.b[0] - a.h[0], a.b[2] - a.h[1]), 0) / Math.max(1, T.length)).toFixed(2) }); }); });
const cade = v => [v.palla < 4.3 && `pallone a ${v.palla} u/s`, v.eroe < 4 && `eroe a ${v.eroe} u/s`, v.dist > 2.4 && `eroe a ${v.dist} u dal pallone`].filter(Boolean);
const g = [];
for (const s of GI) { const [v, r] = await Promise.all([film(s, 0), film(s, 1)]); console.log(`gi${s} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 40 || r.n < 40) { g.push(`gi${s} non giudicato`); continue; }
  const c = cade(v); if (c.length) g.push(`gi${s} verde: ${c.join(', ')}`); if (r.palla > 3.6) g.push(`gi${s} il rosso non separa`); }
console.log(g.length ? '❌ ladro-scappa-3483 ROSSO: ' + g.join(' · ') : '✅ ladro-scappa-3483 verde'); process.exit(g.length ? 1 : 0);
