#!/usr/bin/env node
/* [giro 3203 · PO-3430] I CROSS DELL'EROE. Il rallentatore dell'esito scattava mentre preparava il calcio; chi era gia' vicino al fondo camminava 2 s accanto al pallone; dopo lo scambio restava
   fermo quasi un secondo; nel cross a rientrare il pallone partiva da solo davanti a un uomo fermo a braccia aperte.
   Banco (film-1700 a passo fisso), tutti riusciti: gi84 «Cross a rientrare», gi91 «Cross sul primo palo» (dal fondo), gi165 azione 1 «Cross teso» (dopo lo scambio).
   Misure: vp = velocita' del pallone appena partito (u/s); parte = secondi dalla scelta al pallone lontano 1,6 u; lento = secondi sotto 2 u/s nei 2,2 s prima;
   clip = gesto del cross a rientrare nella tabella GESTI.
   Verde: vp >= 18 (gi84, gi91), parte <= 2,1 (gi91), lento <= 0,5 (gi165), clip «cross» (gi84). Rosso (__CPM_NO_G3203): in ogni scena almeno una cade. Meno di 40 fotogrammi o
   pallone mai partito = non giudicato = rosso. CPM_GI (es. 84:0) per una scena sola.
   [giro 3680] al posto di gi165 c'e' gi148 azione 0 (scambio, poi cross): nella gi165 la pausa dopo lo scambio non torna piu' nemmeno col 3203 spento (0,17 s), quindi il rosso non provava niente. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = (process.env.CPM_GI || '84:0,91:0,148:0').split(',');
const film = (s, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cr3203-')), [gi, az] = s.split(':');
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az || '0', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '900', CPM_W: '200', CPM_H: '390', CPM_TOD: 'day', CPM_ARRAY: '__C32', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3203=1' : ''),
    CPM_INIT: `(()=>{window.__C32=[];const T=window.requestAnimationFrame;let t0=0,pf='';window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const A=window.__C32,ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_result')t0=n;pf=ph;}if(ph==='hl_result'){const g=window.__CPM_G96(),G=window.__CPM_GESTI;if(g&&g.hw&&g.bw&&(!A.length||n>A[A.length-1].n))A.push({n,t:(n-t0)/1000,h:g.hw,b:g.bw,arc:g.arc,g:G&&(G('cross','cross_cutback')||{}).clip});}}catch(e){}return r;});})()` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const n = A.length, D = A.map(a => Math.hypot(a.b[0] - a.h[0], a.b[2] - a.h[1])), v = k => A.map((a, i) => i ? Math.hypot(a[k][0] - A[i - 1][k][0], a[k].at(-1) - A[i - 1][k].at(-1)) / Math.max(1e-3, a.t - A[i - 1].t) : 0), bv = v('b'), hv = v('h');
    const k = A.findIndex((a, i) => i > 1 && a.arc && D[i] > 1.6 && bv[i] > 8), T = k > 0 ? A[k].t : 9;
    ok({ s, n: k > 0 ? n : 0, parte: +T.toFixed(2), vp: +Math.max(0, ...bv.slice(Math.max(0, k), k + 6)).toFixed(1), lento: +A.reduce((q, a, i) => i && i < k && a.t > T - 2.2 && hv[i] < 2 ? q + a.t - A[i - 1].t : q, 0).toFixed(2), clip: A[0] && A[0].g }); }); });
const cade = v => [v.vp < 18 && v.s !== '165:1' && `pallone a ${v.vp} u/s`, v.s === '91:0' && v.parte > 2.1 && `parte a ${v.parte} s`, (v.s === '165:1' || v.s === '148:0') && v.lento > 0.5 && `quasi fermo ${v.lento} s`, v.s === '84:0' && v.clip !== 'cross' && `gesto ${v.clip}`].filter(Boolean);
const g = [];
for (const s of GI) { const [v, r] = await Promise.all([film(s, 0), film(s, 1)]); console.log(`gi${s} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 40 || r.n < 40) { g.push(`gi${s} non giudicato`); continue; }
  const c = cade(v); if (c.length) g.push(`gi${s} verde: ${c.join(', ')}`); if (!cade(r).length) g.push(`gi${s} il rosso non separa`); }
console.log(g.length ? '❌ cross-corsa-3203 ROSSO: ' + g.join(' · ') : '✅ cross-corsa-3203 verde'); process.exit(g.length ? 1 : 0);
