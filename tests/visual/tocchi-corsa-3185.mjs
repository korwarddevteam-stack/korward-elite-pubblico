#!/usr/bin/env node
/* [giro 3185 · PO-3412] LA CORSA PALLA AL PIEDE. Il pallone condotto stava a 0,42 u (20 cm sull'erba) a distanza fissa, e nello scatto del dribbling 0,3 u DIETRO l'eroe, sotto il corpo.
   Banco (film-1700 a passo fisso): gi16 cross dalla fascia, gi20 dribbling e tiro, gi30 dribbling e conduci, tutti riusciti. Si guardano i fotogrammi con l'eroe oltre 6 u/s e il pallone entro 2,5 u in pianta.
   Verde: pallone a terra (sotto 0,3 u) in tutti, davanti all'eroe nel verso della corsa (oltre 0,4 u) in almeno il 95%, distanza che si apre e si chiude (escursione almeno 0,35 u su gi16 e gi20).
   Rosso (__CPM_NO_G3185): davanti in meno dell'80%. Meno di 12 fotogrammi = non giudicato = rosso. CPM_GI per una scena sola. */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = (process.env.CPM_GI || '16,20,30').split(',');
const film = (gi, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'tc3185-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '2.4', CPM_OGNI: '900', CPM_W: '200', CPM_H: '390', CPM_TOD: 'day', CPM_ARRAY: '__C85', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3185=1' : ''),
    CPM_INIT: `(()=>{window.__C85=[];let sc=0,pf='';const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const A=window.__C85;const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),g=window.__CPM_G96&&window.__CPM_G96();if(ph!==pf){if(ph==='hl_result')sc++;pf=ph;}const n=performance.now();if(ph==='hl_result'&&g&&g.hw&&g.bw&&(!A.length||n>A[A.length-1][1]))A.push([sc,n,g.hw[0],g.hw[1],...g.bw]);}catch(e){}return r;});})()` } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const S = A, F = [];
      for (let k = 2; k < S.length; k++) { const a = S[k - 2], b = S[k], dx = b[2] - a[2], dz = b[3] - a[3], l = Math.hypot(dx, dz), v = l / ((b[1] - a[1]) / 1000), ox = b[4] - b[2], oz = b[6] - b[3];
        if (v > 6 && v < 20 && Math.hypot(ox, oz) < 2.5) F.push({ y: b[5], f: (ox * dx + oz * dz) / l }); }
      const f = F.map(x => x.f).sort((x, y) => x - y);
      ok({ gi, n: F.length, y: +Math.max(0, ...F.map(x => x.y)).toFixed(2), davanti: F.length ? +(F.filter(x => x.f > 0.4).length / F.length).toFixed(2) : 0, escursione: f.length ? +(f[Math.floor(f.length * 0.95)] - f[Math.floor(f.length * 0.05)]).toFixed(2) : 0 }); }); });
const V = [], R = [], g = [];
for (const gi of GI) { const [v, r] = await Promise.all([film(gi, 0), film(gi, 1)]); V.push(v); R.push(r); }/* una pagina per scena: in fila la terza scena non registrava */
V.forEach((v, i) => { const r = R[i]; console.log(`gi${v.gi} · verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (v.n < 12 || r.n < 12) return g.push(`gi${v.gi} non giudicato`);
  if (v.y > 0.3) g.push(`gi${v.gi} verde: pallone a ${v.y} u da terra`); if (v.davanti < 0.95) g.push(`gi${v.gi} verde: davanti solo ${v.davanti}`); if (v.gi !== '30' && v.escursione < 0.35) g.push(`gi${v.gi} verde: nessun tocco (${v.escursione})`);
  if (r.davanti >= 0.8) g.push(`gi${v.gi} il rosso non separa (${r.davanti})`); });
console.log(g.length ? '❌ tocchi-corsa-3185 ROSSO: ' + g.join(' · ') : '✅ tocchi-corsa-3185 verde'); process.exit(g.length ? 1 : 0);
