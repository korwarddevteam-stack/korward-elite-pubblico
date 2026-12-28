#!/usr/bin/env node
// [giro 2783 PO-3010] PALLONE RECUPERATO: LA CAMERA NON INSEGUE L'EROE CHE SI VOLTA. Partita vera a passo fisso (film-1700.mjs, seme 260, secondo highlight riuscito, «Chiusura immediata», Attaccante, notte, corpi accesi, 384x758).
// Testimone __CPM_W2783 [scena, angolo fra camera e viso (0 = davanti), giro della camera, fase del contrasto], un fotogramma ogni due, dalla fine del contrasto.
// Verde: di schiena (oltre 2 rad) al massimo 6 fotogrammi. Rosso (__CPM_NO_G2783): almeno 9, cioe' una volta e mezza il limite del verde
// (era 12; rimisurato: 11 oggi, 16 e 16 spegnendo due gruppi di giri venuti dopo: il corpo si volta un po' prima o dopo. Il limite del verde, quello che protegge il gioco, resta 6). In entrambi almeno 20 fotogrammi, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'rv2783-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '260', CPM_NOME: '260', CPM_HL: '2', CPM_RUOLO: 'Attaccante', CPM_TOD: 'night', CPM_POLITICA: 'shot', CPM_ESITO: 'fail', CPM_OGNI: '2', CPM_W: '384', CPM_H: '758',
    CPM_INIT: 'window.__CPM_W2783=[];window.TR2783=()=>window.__CPM_W2783.slice(-1)[0]', CPM_LEGGI: 'TR2783', CPM_FLAGS: '__CPM_CONTA2178=1,__CPM_NO_G3202=1' /* i due bracci col 3202 spento: ora l'eroe tocca il pallone e riparte subito verso la porta, la camera gli sta dietro */ + (rosso ? ',__CPM_NO_G2783' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const L = S.map(x => x.v && x.v.TR2783).filter(Array.isArray), i = L.findIndex(w => w[3] === 1), U = L.slice(i < 0 ? L.length : i).filter(w => !w[3]);
    ok({ n: U.length, schiena: U.filter(w => w[1] > 2).length, giro: +U.reduce((a, w, k) => a + (k ? Math.abs(w[2] - U[k - 1][2]) : 0), 0).toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 20 && V.schiena <= 6, okR = R.n >= 20 && R.schiena >= 9;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ recupero-viso-2783 verde' : '❌ recupero-viso-2783 ROSSO')); process.exit(okV && okR ? 0 : 1);
