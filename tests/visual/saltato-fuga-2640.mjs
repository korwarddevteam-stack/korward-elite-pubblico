#!/usr/bin/env node
// [giro 2640 PO-2867] L'AVVERSARIO TI SALTA: NEL FINALE SI VEDE ANCHE LUI CHE SE NE VA COL PALLONE. Partita vera a passo fisso (film-1700.mjs, seme 723, terzo highlight, contrasto fallito, highlight normale,
// corpi accesi, 384x758). Misurato: la camera si fermava a 12,5 u davanti all'eroe, l'avversario la superava e per 2 s restava l'eroe da solo.
// Misura: ultimo secondo dell'esito, quota di fotogrammi col pallone E la testa dell'eroe dentro il quadro disegnato. Verde: almeno 0,85. Rosso (__CPM_NO_G2640): al massimo 0,3.
// Meno di 15 fotogrammi, o pallone che non si allontana di 4 u dall'eroe: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'sf2640-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '723', CPM_HL: '3', CPM_POLITICA: 'shot',
    CPM_OGNI: '2', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_MAXF: '190', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2640' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const T = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh && g.b).slice(-16), dist = T.map(g => Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]));
    ok(T.length < 15 || Math.max(...dist) < 4 ? null : { n: T.length, lontano: +Math.max(...dist).toFixed(1), insieme: +(T.filter(g => Math.abs(g.b[0]) < 0.97 && Math.abs(g.b[1]) < 0.97 && Math.abs(g.hh[0]) < 0.95 && Math.abs(g.hh[1]) < 0.95).length / T.length).toFixed(2) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = !!V && V.insieme >= 0.85, okR = !!R && R.insieme <= 0.3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ saltato-fuga-2640 verde' : '❌ saltato-fuga-2640 ROSSO')); process.exit(okV && okR ? 0 : 1);
