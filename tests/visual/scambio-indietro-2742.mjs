#!/usr/bin/env node
// [giro 2742 PO-2969] L'EROE APPOGGIA AL COMPAGNO DIETRO E RICEVE: LA CAMERA RESTA DIETRO DI LUI. Partita vera a passo fisso (film-1700.mjs, seme 219, secondo highlight, «Filtrante», giorno, pioggia,
// Attaccante, highlight normale, corpi accesi, 384x758). Testimone __CPM_G96 (fotogramma disegnato) ogni 2, nell'esito, dal primo fotogramma col pallone oltre 10 u alle spalle dell'eroe a quando gli torna
// entro 3 u (almeno 12 fotogrammi, se no «non giudicato» = rosso). Verde: camera mai davanti all'eroe e testa sempre dentro meta' quadro.
// Rosso (__CPM_NO_G2742): camera davanti all'eroe per almeno 6 fotogrammi guardati.
// [giro 3643] col compagno al suo posto il pallone non va piu' 10 u dietro: anche 3643 e' spento nei due bracci.
// [giri 3253-3254] col pallone fra i piedi l'eroe ora tira o passa subito e questa scena cambia: i due bracci girano coi due giri spenti, qui si giudica solo la camera.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = process.env.CPM_TIENI ? process.env.CPM_TIENI + (rosso ? '-rosso' : '-verde') : fs.mkdtempSync(path.join(os.tmpdir(), 'si2742-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '219', CPM_NOME: '219', CPM_HL: '2', CPM_ESITO: 'fail', CPM_POLITICA: 'shot', CPM_TOD: 'day', CPM_RUOLO: 'Attaccante', CPM_OGNI: '2', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_MAXF: '160', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_WFX458=rain,__CPM_NO_G3253=1,__CPM_NO_G3254=1,__CPM_NO_G3643=1' + (rosso ? ',__CPM_NO_G2742' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} if (!process.env.CPM_TIENI) fs.rmSync(d, { recursive: true, force: true });
    const G = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh), D = g => Math.hypot(g.hw[0] - g.bw[0], g.hw[1] - g.bw[2]);
    const a = G.findIndex(g => g.hw[0] - g.bw[0] > 10); let b = a < 0 ? -1 : G.findIndex((g, i) => i > a && D(g) < 3); if (b < 0) b = G.length; const v = a < 0 ? [] : G.slice(a, b);
    ok({ n: v.length, davanti: v.filter(g => g.c[0] > g.hw[0]).length, margine: v.filter(g => Math.abs(g.hh[0]) > 0.5 || Math.abs(g.hh[1]) > 0.5 || g.hh[2] > 1).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 12 && !V.davanti && !V.margine, okR = R.n >= 12 && R.davanti >= 6;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ scambio-indietro-2742 verde' : '❌ scambio-indietro-2742 ROSSO')); process.exit(okV && okR ? 0 : 1);
