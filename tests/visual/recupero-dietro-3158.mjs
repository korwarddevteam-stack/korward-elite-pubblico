#!/usr/bin/env node
// [giro 3158 PO-3385] PALLONE RUBATO E TENUTO AL PIEDE: LA CAMERA RESTA DIETRO L'EROE, VERSO LA PORTA. Partita vera a passo fisso (film-1700.mjs, seme 414, Attaccante, notte, primo saliente, corpi accesi, 384x758), momento normale.
// [giro 3603] Col motore di oggi quella partita non gira piu' la camera nemmeno nel rosso (34 gradi, uguale sulla 802): ora scena forzata gi168, seme 61, contrasto riuscito (verde 3 gradi, rosso 137).
// Misurato: a contrasto vinto la camera gli girava attorno di circa 100 gradi e per l'ultimo secondo si vedevano lui di faccia, il prato e la tribuna laterale.
// Testimone __CPM_G96 ogni 6 fotogrammi, ultimi 6 campioni dell'esito: angolo fra lo sguardo camera-eroe e la direzione della porta. Verde: mai oltre 40 gradi. Rosso (__CPM_NO_G3158): all'ultimo campione oltre 90. Meno di 6 = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3158-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '61', CPM_GI: '168', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0,__CPM_NO_G2822=0,__CPM_NO_G3202=1'/* i due bracci col 3202 spento: ora il pallone vinto resta davanti all'eroe e la camera non gira nemmeno senza il 3158 (col 3202: 12-10 gradi) */ + (rosso ? ',__CPM_NO_G3531,__CPM_NO_G3158' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/scene.json'))['168'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(S.filter(x => x.ph === 'hl_result').filter(g => g.hw && g.c).filter((g, i, L) => (L.length - 1 - i) % 6 === 0).slice(-6).map(g => Math.round(Math.abs(Math.atan2(g.hw[1] - g.c[2], g.hw[0] - g.c[0])) * 57.3))); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.length === 6 && V.every(a => a <= 40), okR = R.length === 6 && R[5] > 90;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ recupero-dietro-3158 verde' : '❌ recupero-dietro-3158 ROSSO')); process.exit(okV && okR ? 0 : 1);
