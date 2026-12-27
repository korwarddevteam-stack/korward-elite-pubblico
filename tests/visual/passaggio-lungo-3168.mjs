#!/usr/bin/env node
// [giro 3168 PO-3395] PASSAGGIO TROPPO LUNGO, FUORI MISURA O RESPINTO: LA CAMERA RESTA DIETRO L'EROE. Partita vera a passo fisso (film-1700.mjs, seme 422, Centrocampista, notte, quarto saliente, corpi accesi, 384x758).
// Misurato: dopo «Il compagno non ci arriva» la camera girava attorno all'eroe e restavano lui fermo, il prato e le panchine.
// Testimone __CPM_G96 (camera disegnata) ogni 6 fotogrammi dell'esito. Verde: sguardo verso la porta avversaria (dir x > 0,5) ed eroe nel quadro in tutti. Rosso (__CPM_NO_G3168): sguardo lontano dalla porta in almeno 4. Meno di 12 = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3168-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '422', CPM_NOME: '422', CPM_HL: '4', CPM_POLITICA: 'seeded', CPM_RUOLO: 'Centrocampista', CPM_TOD: 'night', CPM_OGNI: '6', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0,__CPM_NO_G2822=0' + (rosso ? ',__CPM_NO_G3168' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const E = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.bw && g.c && g.dir);
    ok({ n: E.length, porta: E.filter(g => g.dir[0] > 0.5).length, eroe: E.filter(g => g.hh && Math.abs(g.hh[0]) <= 1 && Math.abs(g.hh[1]) <= 1).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 12 && V.porta === V.n && V.eroe === V.n, okR = R.n >= 12 && R.n - R.porta >= 4;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ passaggio-lungo-3168 verde' : '❌ passaggio-lungo-3168 ROSSO')); process.exit(okV && okR ? 0 : 1);
