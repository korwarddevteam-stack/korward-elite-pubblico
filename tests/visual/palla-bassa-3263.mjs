#!/usr/bin/env node
// [giro 3263 PO-3490] UN PASSAGGIO DI POCHI METRI RESTA A TERRA. Partita vera a passo fisso (film-1700.mjs), seme 435, terzo highlight («Uno-due»), corpi accesi.
// Misura: quota massima del pallone (testimone __CPM_G96, letto a ogni disegno) finche' non ha fatto 9 m dal punto del calcio. Misurato prima: 1,66 m per un compagno a 10 m; ora 0,38.
// Verde: mai sopra 0,7. Rosso (__CPM_NO_G3263): sopra 1,2. Meno di 4 misure in volo = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const INIT = `(()=>{window.__P3263=[];let pf='',n=0;const g=()=>{requestAnimationFrame(g);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!==pf){if(ph==='hl_result')n++;pf=ph;}if(ph!=='hl_result')return;const b=window.__CPM_G96().bw;if(b)window.__P3263.push([n,b[0],b[1],b[2]]);}catch(e){}};g();})();`;
const gira = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'pb3263-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_INIT: INIT, CPM_OUT: d, CPM_SEME: '435', CPM_HL: '3', CPM_POLITICA: 'shot', CPM_OGNI: '9999', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__P3263', CPM_FLAGS: '__CPM_CONTA2178=1' + (rosso ? ',__CPM_NO_G3263' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const k = A.length ? A[A.length - 1][0] : null, G = A.filter(r => r[0] === k), V = []; for (const r of G) { const l = Math.hypot(r[1] - G[0][1], r[3] - G[0][3]); if (l > 9) break; if (l > 0.3) V.push(r[2]); } ok({ n: V.length, alto: V.length ? +Math.max(...V).toFixed(2) : null }); }); });
const [V, R] = await Promise.all([gira(0), gira(1)]), okV = V.n >= 4 && V.alto <= 0.7, okR = R.n >= 4 && R.alto >= 1.2;
console.log(`${okV ? '✓' : '✗'} verde ${JSON.stringify(V)}\n${okR ? '✓' : '✗'} rosso ${JSON.stringify(R)}\n${okV && okR ? '✅ palla-bassa-3263 verde' : '❌ palla-bassa-3263 ROSSO'}`); process.exit(okV && okR ? 0 : 1);
