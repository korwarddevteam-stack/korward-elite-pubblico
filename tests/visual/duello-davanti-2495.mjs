#!/usr/bin/env node
// [giro 2495 PO-2722] DUELLO PERSO: CHI TI HA TOLTO IL PALLONE NON PASSA DAVANTI ALLA CAMERA. Partita vera a passo fisso (film-1700.mjs, seme 150, highlight 4, esito fallito, corpi accesi, 384x758):
// l'eroe rincorre l'avversario col pallone e la camera del finale, girandogli davanti, se lo trovava in mezzo (alto mezzo schermo, sopra l'eroe).
// Misura: fotogrammi del finale in cui chi ha il pallone copre l'eroe dalla camera vera (testimone __CPM_G2495, scritto in entrambi i bracci).
// RIPETIZIONE DICHIARATA: in partita vera la camera non parte ogni volta dallo stesso lato (rosso 0 in una corsa su sette): il braccio rosso si prova fino a 3 volte e ne basta una; il verde una volta sola.
// Verde: 0 (misurato 0 in 3 corse). Rosso (__CPM_NO_G2495): almeno 2 (misurato 2, 3, 3). In entrambi almeno 20 fotogrammi con un avversario sul pallone, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'dd2495-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '150', CPM_NOME: '150', CPM_HL: '4', CPM_ESITO: 'fail', CPM_POLITICA: 'last', CPM_OGNI: '900', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G2495', CPM_FLAGS: '__CPM_NO_G2745' /* il giro 2745 da' un altro finale (eroe e avversario insieme): qui si prova quello sull'eroe, che resta quando l'avversario e' lontano */ + (rosso ? ',__CPM_NO_G2495' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const k = A.length ? A[A.length - 1][0] : null, F = A.filter(q => q[0] === k && q[2] >= 0); ok({ scena: k, n: F.length, coperto: F.filter(q => q[2] > 0).length }); }); });
const V0 = braccio(0); let R = await braccio(1), corse = 1; const V = await V0;
while (corse < 3 && !(R.n >= 20 && R.coperto >= 2)) { R = await braccio(1); corse++; } R.corse = corse;
const okV = V.n >= 20 && V.coperto === 0, okR = R.n >= 20 && R.coperto >= 2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ duello-davanti-2495 verde' : '❌ duello-davanti-2495 ROSSO')); process.exit(okV && okR ? 0 : 1);
