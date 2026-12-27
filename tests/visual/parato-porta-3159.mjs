#!/usr/bin/env node
// [giro 3159 PO-3386] ASSIST PARATO NEI MOMENTI CHE CONTANO: SI RESTA SULLA PORTA, COL PORTIERE E IL PALLONE RESPINTO. Partita vera a passo fisso (film-1700.mjs, seme 417, Attaccante, giorno, sesto saliente, corpi accesi, 384x758), __CPM_CONTA2178=1.
// Misurato: dopo la parata il pallone usciva dal quadro, poi stacco nero e per l'ultimo secondo l'eroe di faccia, fermo, con le panchine dietro.
// Testimone __CPM_G96 (camera disegnata) ogni 6 fotogrammi, ultimi 9 campioni dell'esito: pallone nel quadro in orizzontale e camera ferma. Verde: pallone dentro in almeno 8 su 9 e nessuno stacco (camera mai oltre 1 u fra due campioni).
// Rosso (__CPM_NO_G3159): pallone dentro in meno di 3 e stacco presente. Meno di 9 = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3159-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '417', CPM_NOME: '417', CPM_HL: '6', CPM_POLITICA: 'seeded', CPM_RUOLO: 'Attaccante', CPM_TOD: 'day', CPM_OGNI: '6', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=1,__CPM_NO_G2986=0,__CPM_NO_G2822=0' + (rosso ? ',__CPM_NO_G3159' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const G = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.b && g.c).slice(-9);
    ok({ n: G.length, dentro: G.filter(g => Math.abs(g.b[0]) <= 1).length, stacco: +G.slice(1).reduce((m, g, i) => Math.max(m, Math.hypot(g.c[0] - G[i].c[0], g.c[2] - G[i].c[2])), 0).toFixed(1) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n === 9 && V.dentro >= 8 && V.stacco <= 1, okR = R.n === 9 && R.dentro < 3 && R.stacco > 3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ parato-porta-3159 verde' : '❌ parato-porta-3159 ROSSO')); process.exit(okV && okR ? 0 : 1);
