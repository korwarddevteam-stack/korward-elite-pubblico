#!/usr/bin/env node
/* [giro 3267 · PO-3494] GUARDIANO «chi abbraccia il marcatore non trema». Gol forzati all'intensita' 3 con film-1700 (corpi accesi, orologio a passo fisso). Per ogni compagno entro 3 u
   dall'eroe si legge lo scarto fra il corpo disegnato e il suo punto nel gioco: fra due fotogrammi di fila non cambia di piu' di 0,2 u (a 3 u/s il passo giusto e' 0,1).
   MISURATO prima: 0,5-1,08 u per fotogramma, avanti e indietro, su gi5 e gi8. E due compagni in quadro restano staccati di almeno 0,5 u.
   Rosso (__CPM_NO_G3267, __CPM_NO_G3214: i corpi si scambiavano anche di posto): almeno un salto oltre 0,4 u. Pochi campioni = non giudicato = rosso. */
import { spawn } from 'node:child_process';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
/* la lettura sta in un setTimeout 0: dentro il requestAnimationFrame si leggerebbe il fotogramma prima */
const SONDA = `(()=>{window.__OF=[];const g=()=>{requestAnimationFrame(g);setTimeout(()=>{try{if(window.__CPM_PHASE()!=='hl_result')return;const A=window.__CPM_AV1029(),H=A[0].proc.position;
const o=[window.__CPM_CURSIT().gi,window.__CPM_SCENET];A.forEach((a,i)=>{if(!i||!a||!a.proc||a._team!=='home'||a._isGk||!a.root.visible)return;const p=a.proc.position,r=a.root.position;if(Math.hypot(p.x-H.x,p.z-H.z)>3)return;
o.push([i,r.x-p.x,r.z-p.z,r.x,r.z]);});window.__OF.push(o);}catch(e){}},0);};requestAnimationFrame(g);})()`;
const film = (gi, flag) => new Promise(ok => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'festa3267-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: new URL('.', import.meta.url).pathname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: dir, CPM_GI: gi, CPM_AZ: '0', CPM_ESITO: 'success', CPM_HEAT: '3', CPM_SEC: '9', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.3', CPM_INIT: SONDA, CPM_ARRAY: '__OF', CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); ok(A); }); });
function giudica(R) { let salto = 0, dove = '', vicini = 9, n = 0, P = null;
  for (const r of R) { const L = r.slice(2); if (L.length > 1) n++;
    if (P && P[0] === r[0] && r[1] > P[1] && r[1] - P[1] < 0.1) for (const b of L) { const a = P.slice(2).find(q => q[0] === b[0]); if (!a) continue; const j = Math.hypot(b[1] - a[1], b[2] - a[2]); if (j > salto) { salto = j; dove = `gi${r[0]} t ${r[1].toFixed(2)} corpo ${b[0]}`; } }
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) vicini = Math.min(vicini, Math.hypot(L[i][3] - L[j][3], L[i][4] - L[j][4]));
    P = r; }
  return { salto, dove, vicini, n }; }
const braccio = async (flag) => { const [a, b] = await Promise.all([film('0,1,5,11', flag), film('24,44,64,8', flag)]); return giudica([...a, [-1, 0], ...b]); };
const f = o => `scarto massimo in un fotogramma ${o.salto.toFixed(2)} u (${o.dove}) · compagni piu' vicini ${o.vicini.toFixed(2)} u · fotogrammi con almeno due compagni ${o.n}`;
const solo = process.env.CPM_SOLO; let ok = true; const fin = [];
if (solo !== 'rosso') { const V = await braccio(''), b = V.n >= 300 && V.salto <= 0.2 && V.vicini >= 0.5; ok = ok && b; fin.push(`VERDE ${b ? 'ok' : 'KO'}: ${f(V)}`); }
if (solo !== 'verde') { const R = await braccio('__CPM_NO_G3267,__CPM_NO_G3214,__CPM_NO_G3366'), b = R.n >= 300 && R.salto >= 0.4; ok = ok && b; fin.push(`ROSSO ${b ? 'ok' : 'KO'}: ${f(R)}`); }
for (const l of fin) console.log(l); console.log(ok ? '✅ festa-ferma-3267 VERDE' : '❌ festa-ferma-3267 ROSSO'); process.exit(ok ? 0 : 1);
