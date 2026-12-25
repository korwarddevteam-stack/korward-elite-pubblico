#!/usr/bin/env node
// [giro 2117 PO-2344] LA CAMERA CHE SEGUE L'EROE DI CORSA NON SFIORA NESSUNO. Partita vera a passo fisso (film-1700.mjs, seme 41, secondo highlight riuscito, «Contrasto pulito senza fallo»,
// corpi accesi, 384x758). Testimone __CPM_G96.vic a ogni fotogramma dell'esito: distanza dall'obiettivo del corpo disegnato piu' vicino dentro il quadro (eroe escluso).
// L'avversario sulla strada della camera e' provocato nei due bracci (__CPM_OST2117: attraversa il quadro 2 u davanti all'obiettivo in 0,5 s): nella partita da sola capitava una corsa si' e una no.
// Verde: mai sotto 3 u. Rosso (__CPM_NO_G2117): almeno 2 fotogrammi sotto 3 u (un avversario addosso all'obiettivo). In entrambi almeno 80 fotogrammi, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = process.env.CPM_TIENI ? process.env.CPM_TIENI + (rosso ? '-rosso' : '-verde') : fs.mkdtempSync(path.join(os.tmpdir(), 'sf2117-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '41', CPM_NOME: '41', CPM_HL: '2', CPM_POLITICA: 'shot', CPM_ESITO: 'success', CPM_OGNI: '1', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_OST2117' + (rosso ? ',__CPM_NO_G2117' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} if (!process.env.CPM_TIENI) fs.rmSync(d, { recursive: true, force: true });
    const v = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96 && x.v.__CPM_G96.vic).filter(Number.isFinite);
    ok({ n: v.length, min: Math.min(...v), addosso: v.filter(d => d < 3).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 80 && !V.addosso, okR = R.n >= 80 && R.addosso >= 2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ sfiorato-2117 verde' : '❌ sfiorato-2117 ROSSO')); process.exit(okV && okR ? 0 : 1);
