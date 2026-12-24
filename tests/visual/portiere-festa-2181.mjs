#!/usr/bin/env node
// [giro 2181 PO-2408] ESULTANZA SOTTO PORTA: LA CAMERA NON GIRA DIETRO AL PORTIERE BATTUTO. Partita vera a passo fisso (film-1700.mjs, seme 70, punizione in area e poi gol nella mischia, corpi accesi, 384x758).
// Testimone __CPM_G96.vic: distanza dall'obiettivo del corpo disegnato piu' vicino dentro il quadro (eroe escluso). Si conta la striscia piu' lunga di fotogrammi di fila sotto 3 u nell'azione del gol.
// Verde: al massimo 3. Rosso (__CPM_NO_G2181): almeno 8 (misurato 14; la schiena del portiere copriva il marcatore per mezzo secondo). In entrambi almeno 100 fotogrammi, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2181-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '70', CPM_NOME: '70', CPM_HL: '1', CPM_POLITICA: 'last', CPM_ESITO: 'success', CPM_OGNI: '1', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2181' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const nf = x => parseInt(x.f, 10); let i1 = 0; S.forEach((x, i) => { if (i && nf(x) - nf(S[i - 1]) > 10) i1 = i; });/* l'azione del gol: riparte con un salto di numero */
    const v = (i1 ? S.slice(i1) : []).map(x => x.v && x.v.__CPM_G96 && x.v.__CPM_G96.vic).filter(Number.isFinite); let fila = 0, q = 0; for (const d of v) { q = d < 3 ? q + 1 : 0; fila = Math.max(fila, q); }
    ok({ n: v.length, fila }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 100 && V.fila <= 3, okR = R.n >= 100 && R.fila >= 8;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ portiere-festa-2181 verde' : '❌ portiere-festa-2181 ROSSO')); process.exit(okV && okR ? 0 : 1);
