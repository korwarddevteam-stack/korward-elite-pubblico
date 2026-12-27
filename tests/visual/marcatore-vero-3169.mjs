#!/usr/bin/env node
// [giro 3169 PO-3396] GOL DEL COMPAGNO: SEGNA CHI HA RICEVUTO, COME DICE IL RIQUADRO. Partita vera a passo fisso (film-1700.mjs, seme 422, Centrocampista, notte, sesto saliente, corpi accesi, 384x758).
// Misurato: Wright riceveva a 31 u dalla porta e serviva Olivares, che segnava; riquadro e cronaca dicevano Wright.
// Testimone __CPM_G96 ogni 6 fotogrammi: corpo piu' vicino al pallone alla ricezione (primi campioni di assist_recv) e all'inizio del tiro, seconda consegna (cross_goal), campioni fino alla rete.
// Verde: stesso corpo, nessuna seconda consegna, tiro da x >= 20, non piu' lungo del rosso. Rosso (__CPM_NO_G3169): seconda consegna presente. Pallone mai in rete = «non giudicato» = rosso.
// Parte B (banco, misura-1887.mjs, gi108 azione 0, appoggio di testa al compagno che segna): il portiere non si tuffa sul passaggio. Verde: nessun fotogramma di tuffo col pallone a x < 21, tuffo dopo. Rosso (__CPM_NO_G3169B): tuffo sul passaggio.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3169-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '422', CPM_NOME: '422', CPM_HL: '6', CPM_POLITICA: 'seeded', CPM_RUOLO: 'Centrocampista', CPM_TOD: 'night', CPM_OGNI: '6', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=1,__CPM_NO_G2986=0,__CPM_NO_G2822=0' + (rosso ? ',__CPM_NO_G3169' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const E = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.bw && g.c && g.dir);
    const vic = g => (g.corpi || []).filter(c => typeof c[2] === 'number').map(c => [Math.hypot(c[0] - g.bw[0], c[1] - g.bw[2]), c[2]]).sort((a, b) => a[0] - b[0])[0] || [99, null];
    const a = E.findIndex(g => /assist_recv/.test(g.ws || '')), rete = E.findIndex((g, i) => i > a && g.bw[0] > 48.6), T = a < 0 || rete < 0 ? [] : E.slice(a, rete + 1), ult = T.filter(g => /assist_recv/.test(g.ws)).pop();
    ok({ n: T.length, consegna: T.filter(g => /cross_goal/.test(g.ws || '')).length, riceve: T[0] ? vic(T[0])[1] : null, calcia: ult ? vic(ult)[1] : null, da: ult ? ult.bw[0] : null }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const banco = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3169b-'));
  const p = spawn(process.execPath, ['misura-1887.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_LISTA: '108:0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3169B' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const F = Object.values(S).flat().map(x => x && x.v && x.v.__CPM_G96).filter(g => g && g.bw), D = F.filter(g => g.gkA === 'gk_dive');
    ok({ n: F.length, presto: D.filter(g => g.bw[0] < 21).length, dopo: D.filter(g => g.bw[0] >= 21).length }); }); });
const [BV, BR] = await Promise.all([banco(0), banco(1)]), okB = BV.n >= 60 && !BV.presto && BV.dopo >= 5 && BR.presto >= 5;
console.log((okB ? '✓' : '✗') + ' portiere: verde ' + JSON.stringify(BV) + ' · rosso ' + JSON.stringify(BR));
const okV = V.n >= 6 && !V.consegna && V.riceve != null && V.riceve === V.calcia && V.da >= 20 && V.n <= R.n, okR = R.n >= 6 && R.consegna >= 3 && okB;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ marcatore-vero-3169 verde' : '❌ marcatore-vero-3169 ROSSO')); process.exit(okV && okR ? 0 : 1);
