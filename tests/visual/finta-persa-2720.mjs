#!/usr/bin/env node
// [giro 2720 PO-2947] LA FINTA DELL'EROE NON RIESCE: SI VEDE CHI VA VIA COL PALLONE. Partita vera a passo fisso (film-1700.mjs, seme 192, Centrocampista, giorno con pioggia, secondo highlight, finta fallita, highlight normale,
// corpi accesi, 384x758). Misurato: la camera restava sull'eroe che rincorre e per 2,5 s si vedeva lui solo sul prato.
// Misura: ultimi 1,9 secondi dell'esito, quota di fotogrammi col pallone E la testa dell'eroe dentro il quadro disegnato. Verde: almeno 0,85. Rosso (__CPM_NO_G2720): al massimo 0,3.
// Meno di 25 fotogrammi, o pallone che non si allontana di 4 u dall'eroe: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'fp2720-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '192', CPM_NOME: '192', CPM_RUOLO: 'Centrocampista', CPM_TOD: 'day', CPM_ESITO: 'fail', CPM_HL: '2', CPM_POLITICA: 'shot',
    CPM_OGNI: '2', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_MAXF: '230', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_WFX458=rain' + (rosso ? ',__CPM_NO_G2720' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const T = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh && g.b).slice(-28), dist = T.map(g => Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]));
    ok(T.length < 25 || Math.max(...dist) < 4 ? null : { n: T.length, lontano: +Math.max(...dist).toFixed(1), insieme: +(T.filter(g => Math.abs(g.b[0]) < 0.97 && Math.abs(g.b[1]) < 0.97 && Math.abs(g.hh[0]) < 0.95 && Math.abs(g.hh[1]) < 0.95).length / T.length).toFixed(2) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = !!V && V.insieme >= 0.85, okR = !!R && R.insieme <= 0.3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ finta-persa-2720 verde' : '❌ finta-persa-2720 ROSSO')); process.exit(okV && okR ? 0 : 1);
