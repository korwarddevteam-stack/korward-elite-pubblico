#!/usr/bin/env node
// [giro 2722 PO-2949] L'AVVERSARIO SALTA L'EROE: LA CAMERA LO SEGUE SUBITO. Partita vera a passo fisso (film-1700.mjs, seme 298 (dalla 7.999.734; prima 202), Centrocampista, tramonto, primo highlight, contrasto fallito, highlight normale,
// corpi accesi, 384x758). Misurato: si aspettava il riquadro dell'esito e per un secondo chi andava via col pallone stava tagliato sul bordo.
// Misura: da 0,45 a 1,05 s dopo che il pallone e' a piu' di 4 u dall'eroe, quota di fotogrammi col pallone lontano dal bordo (|x| < 0,83) e la testa dell'eroe nel quadro disegnato. Verde: almeno 0,85. Rosso (__CPM_NO_G2722): al massimo 0,25.
// Meno di 9 fotogrammi: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ss2722-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '298', CPM_NOME: '298', CPM_RUOLO: 'Centrocampista', CPM_TOD: 'dusk', CPM_ESITO: 'fail', CPM_HL: '1', CPM_POLITICA: 'shot',
    CPM_OGNI: '2', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_MAXF: '230', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2722' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const T = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh && g.b), i = T.findIndex(g => Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]) > 4), F = i < 0 ? [] : T.slice(i + 7, i + 17);
    ok(F.length < 9 ? null : { n: F.length, insieme: +(F.filter(g => Math.abs(g.b[0]) < 0.83 && Math.abs(g.b[1]) < 0.97 && Math.abs(g.hh[0]) < 0.95 && Math.abs(g.hh[1]) < 0.95).length / F.length).toFixed(2) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = !!V && V.insieme >= 0.85, okR = !!R && R.insieme <= 0.25;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ saltato-subito-2722 verde' : '❌ saltato-subito-2722 ROSSO')); process.exit(okV && okR ? 0 : 1);
