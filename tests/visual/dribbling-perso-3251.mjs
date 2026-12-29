#!/usr/bin/env node
/* [giro 3251 · PO-3478] DRIBBLING PERSO. L'eroe partiva dopo mezzo secondo, il pallone rubato saliva a mezza gamba fra i due corpi, rimbalzava a caso e alla presa saltava di 2 u.
   Banco (film-1700 a passo fisso), tutti falliti: gi30, gi120 (az.2), gi174 (az.2).
   avvio = secondi perche' l'eroe percorra 1 u · alto = quota massima del pallone nei primi 2,5 s · scatto = velocita' massima del pallone a terra fra 0,3 e 4 s (u/s).
   Verde: avvio <= 0,6, alto <= 0,3, scatto <= 9. Rosso (__CPM_NO_G3251): avvio >= 0,7, alto >= 0,45 in ogni scena. Meno di 40 fotogrammi = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = (process.env.CPM_GI || '30:0,120:2,174:2').split(',');
const film = (s, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'dp3251-')), [gi, az] = s.split(':');
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: az || '0', CPM_ESITO: 'fail', CPM_SEC: '5', CPM_OGNI: '900', CPM_W: '200', CPM_H: '390', CPM_TOD: 'day', CPM_ARRAY: '__C32', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3251=1' : ''),
    CPM_INIT: `(()=>{window.__C32=[];const T=window.requestAnimationFrame;let t0=0,pf='';window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const A=window.__C32,ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_result')t0=n;pf=ph;}if(ph==='hl_result'){const g=window.__CPM_G96();if(g&&g.hw&&g.bw&&(!A.length||n>A[A.length-1].n))A.push({n,t:(n-t0)/1000,h:g.hw,b:g.bw,arc:g.arc});}}catch(e){}return r;});})()` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const n = A.length, bv = A.map((a, i) => i ? Math.hypot(a.b[0] - A[i - 1].b[0], a.b[2] - A[i - 1].b[2]) / Math.max(1e-3, a.t - A[i - 1].t) : 0);
    const u = A.find(a => Math.hypot(a.h[0] - A[0].h[0], a.h[1] - A[0].h[1]) >= 1);
    ok({ s, n, avvio: u ? +u.t.toFixed(2) : 9, alto: +Math.max(0, ...A.filter(a => a.t < 2.5).map(a => a.b[1])).toFixed(2), scatto: +Math.max(0, ...bv.filter((v, i) => A[i].t > 0.3 && A[i].t < 4)).toFixed(1) }); }); });
const cade = v => [v.avvio > 0.6 && `avvio ${v.avvio} s`, v.alto > 0.3 && `pallone a ${v.alto}`, v.scatto > 9 && `scatto ${v.scatto} u/s`].filter(Boolean);
const g = [];
for (const s of GI) { const [v, r] = await Promise.all([film(s, 0), film(s, 1)]); console.log(`gi${s} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 40 || r.n < 40) { g.push(`gi${s} non giudicato`); continue; }
  const c = cade(v); if (c.length) g.push(`gi${s} verde: ${c.join(', ')}`); if (r.avvio < 0.7 || r.alto < 0.45) g.push(`gi${s} il rosso non separa`); }
console.log(g.length ? '❌ dribbling-perso-3251 ROSSO: ' + g.join(' · ') : '✅ dribbling-perso-3251 verde'); process.exit(g.length ? 1 : 0);
