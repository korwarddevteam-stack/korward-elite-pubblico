#!/usr/bin/env node
/* [giro 1261 PO-1488, riscritto al giro 3054] SUL CROSS CHE ARRIVA SI VEDONO EROE E PALLONE. Fino al 3054 si misurava al banco (gi7, gi171) una costruzione che nel gioco non si
   rigioca piu' (giro 1282): 0 letture su 15, ma la scena non esiste. Ora partita vera a passo fisso (film-1700.mjs, seme 271, quarto highlight, volée su calcio d'angolo).
   Misura: fotogrammi dell'esito col pallone a piu' di 8 u dall'eroe, quota con tutti e due nel quadro. Verde: almeno 5 fotogrammi e quota >= 0,9 (misurato 1,00 su 7).
   Rosso (__CPM_NO_G1261 + __CPM_NO_G2719: dal 2719 la camera e' gia' giusta prima della scelta e il solo 1261 non cambia piu' il volo): quota <= 0,6 (misurato 0,43 su 7). */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'cc1261-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '271', CPM_NOME: '271', CPM_RUOLO: 'Centrocampista', CPM_TOD: 'dusk', CPM_ESITO: 'success', CPM_HL: '4', CPM_TUTTO: '1', CPM_POLITICA: 'shot',
    CPM_OGNI: '4', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_MAXF: '112', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G1261,__CPM_NO_G2719' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const T = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh && g.b && Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]) > 8);
    const dentro = p => Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1;
    ok(T.length < 5 ? null : { n: T.length, insieme: +(T.filter(g => dentro(g.hh) && dentro(g.b)).length / T.length).toFixed(2) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = !!V && V.insieme >= 0.9, okR = !!R && R.insieme <= 0.6;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ cross-camera-1261 verde' : '❌ cross-camera-1261 ROSSO')); process.exit(okV && okR ? 0 : 1);
