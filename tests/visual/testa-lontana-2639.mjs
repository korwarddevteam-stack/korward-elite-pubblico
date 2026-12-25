#!/usr/bin/env node
// [giro 2639 PO-2866] COLPO DI TESTA SU PALLONE CHE ARRIVA DA LONTANO: LA CAMERA STA DIETRO L'EROE, NON IN FONDO AL CAMPO. Partita vera a passo fisso (film-1700.mjs, seme 179, difensore, terzo highlight, gol di testa
// su angolo, highlight normale, corpi accesi, 384x758). Misurato: mentre l'eroe colpiva la camera arretrava fino a 36 u, lui era alto 0,08 del quadro e sul bordo, in mezzo a dieci corpi.
// Misura: dal contatto (pallone a meno di 1,5 u) per 1,5 s, altezza dell'eroe nel quadro (testa-piedi, meta' quadro = 1) e distanza della testa dal centro. Verde: altezza mediana almeno 0,28, testa mediana entro 0,35.
// Rosso (__CPM_NO_G2639): altezza mediana al massimo 0,20. Meno di 15 fotogrammi: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'te2639-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '179', CPM_NOME: '179', CPM_RUOLO: 'Difensore', CPM_HL: '3', CPM_ESITO: 'success', CPM_POLITICA: 'first', CPM_TOD: 'day',
    CPM_OGNI: '2', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_MAXF: '190', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2639' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const G = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh && g.hf), i = G.findIndex(g => Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]) < 1.5);
    const T = i < 0 ? [] : G.slice(i, i + 23), med = A => A.slice().sort((a, b) => a - b)[A.length >> 1]; ok(T.length < 15 ? null : { n: T.length, alto: +med(T.map(g => g.hh[1] - g.hf[1])).toFixed(3), lato: +med(T.map(g => Math.abs(g.hh[0]))).toFixed(2) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = !!V && V.alto >= 0.28 && V.lato <= 0.35, okR = !!R && R.alto <= 0.2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ testa-lontana-2639 verde' : '❌ testa-lontana-2639 ROSSO')); process.exit(okV && okR ? 0 : 1);
