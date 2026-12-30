#!/usr/bin/env node
// [giro 2114 PO-2341] IL PALLONE ARRIVA ALLE SPALLE DELL'EROE: LA CAMERA RESTA DIETRO DI LUI. Partita vera a passo fisso (film-1700.mjs, seme 219, secondo highlight, «Filtrante», giorno, pioggia, Attaccante; dalla 7.999.719 il seme 33 non passa piu' da dietro,
// corpi accesi, 384x758). Al banco capita solo dopo molte scene in fila (5 su 191: 121, 123, 144, 163, 170), per questo si gioca la partita. Testimone __CPM_G96 (fotogramma disegnato) ogni 2,
// nell'esito, col pallone oltre 10 u alle spalle dell'eroe (almeno 5 fotogrammi, se no «non giudicato» = rosso).
// Verde: camera mai davanti all'eroe (2 u) e testa sempre nel quadro. Rosso (__CPM_NO_G2114): camera davanti, sguardo verso la nostra porta, per almeno 3 fotogrammi guardati.
// [giro 3651] coi giri 3253-3254 l'eroe col pallone fra i piedi gioca subito e lo scambio all'indietro non capita piu' qui: spenti in tutti e due i bracci, si giudica solo la camera.
// [giro 3701] dal giro 3643 il pallone non va piu' 10 u dietro (0 fotogrammi guardati): spento nei due bracci, come in scambio-indietro-2742.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = process.env.CPM_TIENI ? process.env.CPM_TIENI + (rosso ? '-rosso' : '-verde') : fs.mkdtempSync(path.join(os.tmpdir(), 'st2114-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '219', CPM_NOME: '219', CPM_HL: '2', CPM_ESITO: 'fail', CPM_POLITICA: 'shot', CPM_TOD: 'day', CPM_RUOLO: 'Attaccante', CPM_OGNI: '2', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_MAXF: '160', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_WFX458=rain,__CPM_NO_G3253=1,__CPM_NO_G3254=1,__CPM_NO_G3643=1' + (rosso ? ',__CPM_NO_G2114' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} if (!process.env.CPM_TIENI) fs.rmSync(d, { recursive: true, force: true });
    const v = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh && g.hw[0] - g.bw[0] > 10);
    ok({ n: v.length, davanti: v.filter(g => g.c[0] > g.hw[0] + 2).length, fuori: v.filter(g => Math.abs(g.hh[0]) > 1 || Math.abs(g.hh[1]) > 1 || g.hh[2] > 1).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 5 && !V.davanti && !V.fuori, okR = R.n >= 5 && R.davanti >= 3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ spalle-tiro-2114 verde' : '❌ spalle-tiro-2114 ROSSO')); process.exit(okV && okR ? 0 : 1);
