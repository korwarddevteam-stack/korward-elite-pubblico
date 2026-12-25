#!/usr/bin/env node
// [giro 2086 PO-2313] ESULTANZA A RIDOSSO DELLA LINEA DI FONDO: la camera tiene la distanza. Partita vera a passo fisso (film-1700.mjs, seme 31, primo highlight riuscito: gol a x 46,8, corpi accesi, 384x758):
// il limite del campo schiacciava la camera a 2 u dall'eroe e la testa usciva dal quadro. Al banco non capita (19 gol guardati: mai sotto 3,8 u), per questo si gioca la partita.
// Testimone __CPM_G96 (fotogramma disegnato) ogni 8 fotogrammi, solo nel primo piano dell'esultanza (pp), tolti i primi 4 campioni (arrivo della camera).
// [giro 2275] il giro 2253 distribuisce diversamente le scene dell'eroe: qui e' spento nei due bracci, cosi' il seme ritrova la stessa azione.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = process.env.CPM_TIENI ? process.env.CPM_TIENI + (rosso ? '-rosso' : '-verde') : fs.mkdtempSync(path.join(os.tmpdir(), 'te2086-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '31', CPM_NOME: '31', CPM_HL: '1', CPM_ESITO: 'success', CPM_OGNI: '8', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_NO_G2253' + (rosso ? ',__CPM_NO_G2086' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} if (!process.env.CPM_TIENI) fs.rmSync(d, { recursive: true, force: true });
    const v = S.map(x => x.v && x.v.__CPM_G96).filter(g => g && g.pp && g.hw && g.hw[0] > 45).slice(4);
    ok(v.length < 5 ? null : { n: v.length, minima: +Math.min(...v.map(g => Math.hypot(g.c[0] - g.hw[0], g.c[2] - g.hw[1]))).toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V && V.minima >= 3.4, okR = R && R.minima <= 2.6;
console.log((okV ? '✓' : '✗') + ' verde, distanza minima della camera ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ testa-2086 verde' : '❌ testa-2086 ROSSO')); process.exit(okV && okR ? 0 : 1);
