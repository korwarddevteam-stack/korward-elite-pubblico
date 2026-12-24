#!/usr/bin/env node
// [giro 2082 PO-2309] FINALI PULITI. Scene forzate a passo fisso (film-1700.mjs, corpi accesi, 384x758).
// gi152 riuscita = occasione creata con l'uno-due che torna all'eroe: si chiude davanti all'eroe. gi30 e gi47 fallite: nel finale un avversario attraversa la vista a 3,5 u dall'obiettivo (__CPM_OST2082).
// Verde: gi152, ultimi 20 fotogrammi, eroe alto 0,2-0,4 dell'immagine e camera sotto i 2,8 u; nel passaggio provocato nessuno nei primi 4,7 u del quadro per piu' di 14 fotogrammi (0,5 s, il tempo di uscirne).
// Rosso (__CPM_NO_G2082): eroe di gi152 sotto 0,2 e camera sopra i 3 u; il passante resta nel quadro almeno 22 fotogrammi in una delle due scene.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (gi, esito, rosso, ost) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'oc2082-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: '0', CPM_ESITO: esito, CPM_OGNI: '0', CPM_SEC: '7', CPM_W: '384', CPM_H: '758',
    CPM_FLAGS: [rosso && '__CPM_NO_G2082', ost && '__CPM_OST2082'].filter(Boolean).join(',') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(S); }); });
const med = a => [...a].sort((x, y) => x - y)[a.length >> 1];
const fine = F => { F = (F || []).filter(f => f.ph === 'hl_result' && f.hf && f.hh).slice(-20); return F.length < 20 ? null : { taglia: +med(F.map(f => (f.hh[1] - f.hf[1]) / 2)).toFixed(3), alta: +med(F.map(f => f.c[1])).toFixed(2) }; };
/* fotogrammi del finale (camera bassa) con un corpo nel quadro davanti all'eroe, a meno di 4,7 u dalla camera (in pianta) */
const vicini = F => { if (!F || F.length < 150) return null; let n = 0, basse = 0; for (const x of F.slice(24)) { if (x.c[1] > 3) continue; basse++; const E = x.corpi.find(b => b[2] === 'E'); if (!E) continue;
  let dx = E[0] - x.c[0], dz = E[1] - x.c[2]; const l = Math.hypot(dx, dz); dx /= l; dz /= l;
  if (x.corpi.some(b => { if (b[2] === 'E') return false; const a = (b[0] - x.c[0]) * dx + (b[1] - x.c[2]) * dz, s = Math.abs((b[1] - x.c[2]) * dx - (b[0] - x.c[0]) * dz); return a > 0.3 && a < Math.min(4.7, l - 0.5) && s - 0.4 < a * 0.23; })) n++; } return basse < 40 ? null : n; };
const [v1, r1] = await Promise.all([film('152', 'success', 0, 0), film('152', 'success', 1, 0)]), [v2, r2] = await Promise.all([film('30,47', 'fail', 0, 1), film('30,47', 'fail', 1, 1)]);
let ko = 0; const dice = (ok, t) => { console.log((ok ? '✓ ' : '✗ ') + t); if (!ok) ko++; };
const V = fine(v1[152]), R = fine(r1[152]); dice(V && V.taglia >= 0.2 && V.taglia <= 0.4 && V.alta <= 2.8, 'verde gi152 finale ' + JSON.stringify(V)); dice(R && R.taglia < 0.2 && R.alta > 3, 'rosso gi152 finale ' + JSON.stringify(R));
const nv = [30, 47].map(g => vicini(v2[g])), nr = [30, 47].map(g => vicini(r2[g])); dice(nv.every(n => n != null && n <= 14), 'verde passante nel quadro: fotogrammi ' + nv); dice(nr.every(n => n != null) && Math.max(...nr) >= 22, 'rosso passante nel quadro: fotogrammi ' + nr);
console.log(ko ? '❌ occasione-2082 ROSSO' : '✅ occasione-2082 verde'); process.exit(ko ? 1 : 0);
