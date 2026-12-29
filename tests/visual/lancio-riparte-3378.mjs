#!/usr/bin/env node
/* [giro 3378 · PO-3605] DOPO IL LANCIO SI RIPARTE QUANDO LA GAMBA E' SCESA. Il gesto teneva il corpo fino a 0,9 s dopo il calcio: l'eroe avanzava a 2,4 u/s quasi in piedi e poi scattava.
   Partita vera a passo fisso, seme 482 hl 2 «Lancio smarcante». Misura: strada dell'eroe fra 0,5 e 1,15 s dalla partenza del pallone.
   Verde: almeno 1,4 volte quella del rosso (__CPM_NO_G3378), e almeno 3 u. Pallone mai partito o meno di 40 fotogrammi = non giudicato = rosso. ~45 s. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = (process.env.CPM_GI || 'vera').split(',');
const film = (s, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'lr3378-')), [gi, az] = s.split(':');
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, ...(s === 'vera' ? { CPM_SEME: '482', CPM_HL: '2', CPM_POLITICA: '7', CPM_TETTO: '200000' } : { CPM_GI: gi, CPM_AZ: az || '0', CPM_ESITO: 'success' }), CPM_SEC: '5', CPM_OGNI: '900', CPM_W: '200', CPM_H: '390', CPM_TOD: 'day', CPM_ARRAY: '__C32', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3378=1' : ''),
    CPM_INIT: `(()=>{window.__C32=[];const T=window.requestAnimationFrame;let t0=0,pf='';window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const A=window.__C32,ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_result'){t0=n;window.__C32.length=0;}pf=ph;}if(ph==='hl_result'){const g=window.__CPM_G96(),G=window.__CPM_GESTI;if(g&&g.hw&&g.bw&&(!A.length||n>A[A.length-1].n))A.push({n,t:(n-t0)/1000,h:g.hw,b:g.bw,arc:g.arc,g:G&&(G('cross','cross_cutback')||{}).clip});}}catch(e){}return r;});})()` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const n = A.length, D = A.map(a => Math.hypot(a.b[0] - a.h[0], a.b[2] - a.h[1]));
    const k = A.findIndex((a, i) => i > 1 && a.arc && D[i] > 1.6), T = k > 0 ? A[k].t : 0, W = k > 0 ? A.filter(a => a.t > T + 0.5 && a.t < T + 1.15) : [];
    ok({ n: W.length > 10 ? n : 0, calcio: +T.toFixed(2), strada: W.length ? +Math.hypot(W.at(-1).h[0] - W[0].h[0], W.at(-1).h[1] - W[0].h[1]).toFixed(2) : 0 }); }); });
const g = [];
for (const s of GI) { const [v, r] = await Promise.all([film(s, 0), film(s, 1)]); console.log(`${s} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 40 || r.n < 40) { g.push(`${s} non giudicato`); continue; }
  if (v.strada < r.strada * 1.4) g.push(`${s} il verde non riparte prima del rosso`); if (s === 'vera' && v.strada < 3) g.push(`${s} strada ${v.strada} u`); }
console.log(g.length ? '❌ lancio-riparte-3378 ROSSO: ' + g.join(' · ') : '✅ lancio-riparte-3378: dopo il lancio l\'eroe riparte subito'); process.exit(g.length ? 1 : 0);
