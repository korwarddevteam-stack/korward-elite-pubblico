#!/usr/bin/env node
// [giro 2818 PO-3045] TIRO AL VOLO SU PALLONE CHE ARRIVA DA LONTANO: LA CAMERA STA DIETRO L'EROE, COME SUL COLPO DI TESTA (giro 2639). Partita vera a passo fisso (film-1700.mjs, seme 271, centrocampista, tramonto, quarto
// highlight, «Volée di collo potente» su angolo, highlight normale, corpi accesi, 384x758). Misurato prima: durante il volo l'eroe era tagliato sul bordo destro, poi calciava da 30 u, piccolo fra dieci corpi.
// Misura: durante il volo, fotogrammi con la testa oltre 0,85 dal centro (`bordo`); dal contatto (pallone a meno di 1,5 u) per 1 s, altezza mediana dell'eroe nel quadro (testa-piedi, meta' quadro = 1).
// Verde: `bordo` al massimo 1, altezza almeno 0,28. Rosso (__CPM_NO_G2818): altezza al massimo 0,24 e almeno 0,1 sotto il verde (misurato 0,166 contro 0,359); il taglio sul bordo nel rosso non capita piu' (0 fotogrammi), lo evitano anche regole venute dopo: resta giudicato nel verde. Meno di 15 fotogrammi dal contatto o di 10 in volo: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'vl2818-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '271', CPM_NOME: '271', CPM_RUOLO: 'Centrocampista', CPM_HL: '4', CPM_ESITO: 'success', CPM_POLITICA: 'shot', CPM_TOD: 'dusk',
    CPM_OGNI: '2', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_MAXF: '190', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2818' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const G = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh && g.hf), i = G.findIndex(g => Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]) < 1.5);
    const T = i < 0 ? [] : G.slice(i, i + 15), W = i < 0 ? [] : G.slice(0, i), med = A => A.slice().sort((a, b) => a - b)[A.length >> 1]; ok(T.length < 15 || W.length < 10 ? null : { n: T.length, volo: W.length, bordo: W.filter(g => Math.abs(g.hh[0]) > 0.85).length, alto: +med(T.map(g => g.hh[1] - g.hf[1])).toFixed(3) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = !!V && V.alto >= 0.28 && V.bordo <= 1, okR = !!R && R.alto <= 0.24 && (!V || V.alto - R.alto >= 0.1);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ volo-lontano-2818 verde' : '❌ volo-lontano-2818 ROSSO')); process.exit(okV && okR ? 0 : 1);
