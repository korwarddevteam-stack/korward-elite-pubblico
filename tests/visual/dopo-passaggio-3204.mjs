#!/usr/bin/env node
/* [giro 3204 · PO-3431] DOPO IL PASSAGGIO L'EROE CONTINUA A CORRERE. Finito il gesto si fermava in un fotogramma e guardava il resto dell'azione a braccia lungo i fianchi.
   Banco (film-1700 a passo fisso), tutti riusciti: gi26 «Appoggio di prima», gi28 «Verticale», gi120 «Verticale filtrante».
   Fra 0,2 e 1,4 s dalla partenza del pallone: fermo = secondi sotto 0,5 u/s, strada = u percorse dall'eroe.
   Verde: fermo <= 0,2 e strada >= 3. Rosso (__CPM_NO_G3204): fermo >= 0,6 in ogni scena. Meno di 40 fotogrammi o pallone mai partito = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = (process.env.CPM_GI || '26:0,28:0,120:0').split(',');
const film = (s, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'dp3204-')), [gi, az] = s.split(':');
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az || '0', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '900', CPM_W: '200', CPM_H: '390', CPM_TOD: 'day', CPM_ARRAY: '__C32', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3204=1' : ''),
    CPM_INIT: `(()=>{window.__C32=[];const T=window.requestAnimationFrame;let t0=0,pf='';window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const A=window.__C32,ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_result')t0=n;pf=ph;}if(ph==='hl_result'){const g=window.__CPM_G96(),G=window.__CPM_GESTI;if(g&&g.hw&&g.bw&&(!A.length||n>A[A.length-1].n))A.push({n,t:(n-t0)/1000,h:g.hw,b:g.bw,arc:g.arc,g:G&&(G('cross','cross_cutback')||{}).clip});}}catch(e){}return r;});})()` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const n = A.length, D = A.map(a => Math.hypot(a.b[0] - a.h[0], a.b[2] - a.h[1])), hv = A.map((a, i) => i ? Math.hypot(a.h[0] - A[i - 1].h[0], a.h[1] - A[i - 1].h[1]) / Math.max(1e-3, a.t - A[i - 1].t) : 0);
    const k = A.findIndex((a, i) => i > 1 && a.arc && D[i] > 1.6), T = k > 0 ? A[k].t : 0, W = A.map((a, i) => i).filter(i => k > 0 && A[i].t > T + 0.2 && A[i].t < T + 1.4), u = A[W.at(-1)];
    ok({ s, n: W.length > 20 ? n : 0, fermo: +W.reduce((q, i) => hv[i] < 0.5 ? q + A[i].t - A[i - 1].t : q, 0).toFixed(2), strada: u ? +Math.hypot(u.h[0] - A[k].h[0], u.h[1] - A[k].h[1]).toFixed(1) : 0 }); }); });
const cade = v => [v.fermo > 0.2 && `fermo ${v.fermo} s`, v.strada < 3 && `strada ${v.strada} u`].filter(Boolean);
const g = [];
for (const s of GI) { const [v, r] = await Promise.all([film(s, 0), film(s, 1)]); console.log(`gi${s} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 40 || r.n < 40) { g.push(`gi${s} non giudicato`); continue; }
  const c = cade(v); if (c.length) g.push(`gi${s} verde: ${c.join(', ')}`); if (r.fermo < 0.6) g.push(`gi${s} il rosso non separa`); }
console.log(g.length ? '❌ dopo-passaggio-3204 ROSSO: ' + g.join(' · ') : '✅ dopo-passaggio-3204 verde'); process.exit(g.length ? 1 : 0);
