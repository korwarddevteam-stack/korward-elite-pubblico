#!/usr/bin/env node
// [giro 2495 PO-2722] DUELLO PERSO: CHI TI HA TOLTO IL PALLONE NON PASSA DAVANTI ALLA CAMERA. Duello perso forzato (film-1700.mjs, scena gi30, 384x758).
// In partita il caso capita una corsa su due: il banco lo provoca (__CPM_OST2495, uguale nei due bracci): 0,4 s dopo l'esito il lato scelto dalla camera e' quello oltre chi ha il pallone, e per arrivarci gli passa dietro.
// Misura (testimone __CPM_G2495, dopo la provocazione): fotogrammi in cui chi ha il pallone copre l'eroe e distanza minima, in radianti attorno all'eroe, fra la camera e chi ha il pallone.
// Verde: 0 fotogrammi e mai sotto 0,38 rad (misurato 0 e 0,65). Rosso (__CPM_NO_G2495): almeno 5 e sotto 0,2 (misurato 14 e 0,06, due corse). In entrambi almeno 60 fotogrammi, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'dd2495-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '42', CPM_GI: '30', CPM_ESITO: 'fail', CPM_SEC: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.4', CPM_INIT: 'window.__CPM_OST2495=1;', CPM_ARRAY: '__CPM_G2495', CPM_FLAGS: '__CPM_NO_G2761' /* il giro 2761 da' un altro finale (eroe e avversario insieme): qui si prova quello sull'eroe, che resta quando l'avversario e' lontano */ + (rosso ? ',__CPM_NO_G2495' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const F = A.filter(q => q[2] >= 0 && q[7] === 1 && q[6] != null); ok({ n: F.length, coperto: F.filter(q => q[2] > 0).length, minimo: F.length ? Math.min(...F.map(q => Math.abs(q[6]))) : null }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 60 && V.coperto === 0 && V.minimo >= 0.38, okR = R.n >= 60 && R.coperto >= 5 && R.minimo < 0.2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ duello-davanti-2495 verde' : '❌ duello-davanti-2495 ROSSO')); process.exit(okV && okR ? 0 : 1);
