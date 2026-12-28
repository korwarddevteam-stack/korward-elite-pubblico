#!/usr/bin/env node
// [giro 2640 PO-2867] L'AVVERSARIO TI SALTA: NEL FINALE SI VEDE ANCHE LUI CHE SE NE VA COL PALLONE (prima la camera si fermava a 12,5 u dall'eroe, l'avversario la superava e per 2 s restava l'eroe da solo).
// Dal giro 3555 su scene forzate a passo fisso (film-1700, seme 61, gi130 e gi155, contrasto fallito, highlight normale): la partita vera di prima (seme 723) non separava piu' (rosso 0,38, soglia 0,3, gia' sulla 795).
// Misura: ultimo secondo, quota di fotogrammi col pallone E la testa dell'eroe dentro il quadro disegnato. Verde: almeno 0,85. Rosso (__CPM_NO_G2640): al massimo 0,3. Scena corta: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const SCENE = ['130', '155'];
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'sf2640-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '61', CPM_GI: SCENE.join(','), CPM_ESITO: 'fail',
    CPM_SEC: '4', CPM_OGNI: '0', CPM_FLAGS: '__CPM_NO_G2986=0,__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2640' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(SCENE.map(gi => misura(S[gi] || []))); }); });
function misura(F) { const L = F.slice(-30), d = p => !!p && p[2] < 1 && Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1; return F.length < 100 ? null : { n: L.length, insieme: +(L.filter(f => d(f.b) && d(f.hh)).length / L.length).toFixed(2) }; }
const [V, R] = await Promise.all([film(0), film(1)]); let ko = 0;
SCENE.forEach((gi, k) => { const v = V[k], r = R[k], okV = !!v && v.insieme >= 0.85, okR = !!r && r.insieme <= 0.3; if (!okV || !okR) ko++;
  console.log(`${okV ? '✓' : '✗'} gi${gi} verde ${JSON.stringify(v)}\n${okR ? '✓' : '✗'} gi${gi} rosso ${JSON.stringify(r)}`); });
console.log(ko ? '❌ saltato-fuga-2640 ROSSO' : '✅ saltato-fuga-2640 verde'); process.exit(ko ? 1 : 0);
