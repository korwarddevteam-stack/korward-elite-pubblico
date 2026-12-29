#!/usr/bin/env node
/* [giro 3579] gira anche col 3579 spento (chi ruba riparte 0,36 s prima e la finestra 1,8-2,4 s cadrebbe a corsa gia' avviata). [giro 3483] gira col 3483 spento: la corsa di chi ruba la giudica ladro-scappa-3483.
   [giro 3420 · PO-3647] PERSO IL PALLONE SU UNA FINTA, L'EROE GLI VA DIETRO. Restava dritto o si allontanava mentre l'avversario partiva.
   Banco (film-1700 a passo fisso), falliti: gi30, gi120 (az.2), gi174 (az.2).
   dist = distanza media eroe-pallone fra 1,8 e 2,4 s · scatto = velocita' massima del pallone a terra fra 0,3 e 4 s.
   Verde: dist <= 2,3 u, scatto <= 9 u/s. Rosso (__CPM_NO_G3420): dist >= 2,6 u. Meno di 40 fotogrammi = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = (process.env.CPM_GI || '30:0,120:2,174:2').split(',');
const film = (s, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fr3420-')), [gi, az] = s.split(':');
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az || '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '900', CPM_W: '200', CPM_H: '390', CPM_TOD: 'day', CPM_ARRAY: '__C32', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G3483=1,__CPM_NO_G3579=1' + (rosso ? ',__CPM_NO_G3420=1' : ''),
    CPM_INIT: `(()=>{window.__C32=[];const T=window.requestAnimationFrame;let t0=0,pf='';window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const A=window.__C32,ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_result')t0=n;pf=ph;}if(ph==='hl_result'){const g=window.__CPM_G96();if(g&&g.hw&&g.bw&&(!A.length||n>A[A.length-1].n))A.push({n,t:(n-t0)/1000,h:g.hw,b:g.bw,arc:g.arc});}}catch(e){}return r;});})()` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const n = A.length, bv = A.map((a, i) => i ? Math.hypot(a.b[0] - A[i - 1].b[0], a.b[2] - A[i - 1].b[2]) / Math.max(1e-3, a.t - A[i - 1].t) : 0);
    const D = A.filter(a => a.t > 1.8 && a.t < 2.4).map(a => Math.hypot(a.b[0] - a.h[0], a.b[2] - a.h[1]));
    ok({ s, n, dist: +(D.reduce((a, b) => a + b, 0) / Math.max(1, D.length)).toFixed(2), scatto: +Math.max(0, ...bv.filter((v, i) => A[i].t > 0.3 && A[i].t < 4)).toFixed(1) }); }); });
const cade = v => [v.dist > 2.3 && `eroe a ${v.dist} u dal pallone`, v.scatto > 9 && `scatto ${v.scatto} u/s`].filter(Boolean);
const g = [];
for (const s of GI) { const [v, r] = await Promise.all([film(s, 0), film(s, 1)]); console.log(`gi${s} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 40 || r.n < 40) { g.push(`gi${s} non giudicato`); continue; }
  const c = cade(v); if (c.length) g.push(`gi${s} verde: ${c.join(', ')}`); if (r.dist < 2.6) g.push(`gi${s} il rosso non separa`); }
console.log(g.length ? '❌ finta-reagisce-3420 ROSSO: ' + g.join(' · ') : '✅ finta-reagisce-3420 verde'); process.exit(g.length ? 1 : 0);
