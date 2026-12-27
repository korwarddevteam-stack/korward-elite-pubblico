#!/usr/bin/env node
/* [giro 3202 · PO-3429] I CONTRASTI VINTI. Nel rallentatore dell'esito l'eroe restava fermo 0,6-1,4 s, il pallone partiva da solo a mezz'altezza e gli passava dentro il corpo; la scivolata arrivava coi piedi lontani dal pallone.
   Banco (film-1700 a passo fisso), tutti riusciti: gi31 «Scivolata netta», gi32 azione 1 «Sprint di copertura», gi127 «Contrasto duro».
   Verde: l'eroe si muove (clip d'intervento montata) entro 0,2 s, un piede arriva entro 0,5 u dal pallone, pallone sotto 0,35 u vicino all'eroe (2,5 u) e mai dentro il corpo.
   Rosso (__CPM_NO_G3202): in ogni scena almeno una delle quattro cade. Meno di 40 fotogrammi = non giudicato = rosso. CPM_GI (es. 31:0) per una scena sola. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = (process.env.CPM_GI || '31:0,32:1,127:0').split(',');
const film = (s, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ct3202-')), [gi, az] = s.split(':');
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az || '0', CPM_ESITO: 'success', CPM_SEC: '2.4', CPM_OGNI: '900', CPM_W: '200', CPM_H: '390', CPM_TOD: 'day', CPM_ARRAY: '__C32', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3202=1' : ''),
    CPM_INIT: `(()=>{window.__C32=[];const T=window.requestAnimationFrame;let t0=0,pf='';window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const A=window.__C32,ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_result')t0=n;pf=ph;}if(ph==='hl_result'){const g=window.__CPM_G96(),c=(window.__CPM_SCIV381().corpi||[]).find(c=>c.eroe);if(g&&g.hw&&g.bw&&(!A.length||n>A[A.length-1].n))A.push({n,t:(n-t0)/1000,h:g.hw,b:g.bw,c:c&&c.clip,p:c&&c.piedePalla});}}catch(e){}return r;});})()` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const D = A.map(a => Math.hypot(a.b[0] - a.h[0], a.b[2] - a.h[1])), T = A.filter(a => a.c), P = A.map(a => a.p).filter(x => x != null);
    ok({ s, n: A.length, parte: T.length ? +T[0].t.toFixed(2) : 9, piede: P.length ? +Math.min(...P).toFixed(2) : 9, quota: +Math.max(0, ...A.filter((a, i) => D[i] < 2.5).map(a => a.b[1])).toFixed(2), dentro: A.filter((a, i) => D[i] < 0.35 && a.b[1] > 0.35).length }); }); });
const cade = v => [v.parte > 0.2 && `parte a ${v.parte} s`, v.piede > 0.5 && `piede a ${v.piede} u`, v.quota > 0.35 && `pallone a ${v.quota} u`, v.dentro && `dentro il corpo ${v.dentro} fotogrammi`].filter(Boolean);
const g = [];
for (const s of GI) { const [v, r] = await Promise.all([film(s, 0), film(s, 1)]); console.log(`gi${s} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 40 || r.n < 40) { g.push(`gi${s} non giudicato`); continue; }
  const c = cade(v); if (c.length) g.push(`gi${s} verde: ${c.join(', ')}`); if (!cade(r).length) g.push(`gi${s} il rosso non separa`); }
console.log(g.length ? '❌ contrasto-terra-3202 ROSSO: ' + g.join(' · ') : '✅ contrasto-terra-3202 verde'); process.exit(g.length ? 1 : 0);
