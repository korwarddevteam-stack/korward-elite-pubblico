#!/usr/bin/env node
// [giro 2723 PO-2950] CAMERA OLTRE LA LINEA LATERALE: NIENTE RETRO DEI CARTELLONI. Partita vera a passo fisso (film-1700.mjs, corpi accesi, 384x758, highlight normale), Attaccante, giorno, seme 214, terzo saliente:
// «Doppio passo e cross» a 7 u dalla linea, camera 5 u dietro i cartelloni. Testimone __CPM_G2723: a ogni fotogramma con la camera la' dietro, quanti pezzi di bordo di quel lato si disegnano nel quadro.
// Verde: mai nessuno. Rosso (__CPM_NO_G2723): almeno 20 fotogrammi con uno o piu'. Meno di 40 fotogrammi con la camera oltre i cartelloni = «non giudicato» = rosso. In fondo la camera rientra e i cartelloni di fronte non si toccano.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2723-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_W: '384', CPM_H: '758', CPM_SEME: '214', CPM_NOME: '214', CPM_HL: '3', CPM_ESITO: 'success', CPM_POLITICA: 'last', CPM_RUOLO: 'Attaccante', CPM_TOD: 'day',
    CPM_OGNI: '20', CPM_INIT: 'window.__CPM_G2723=[]', CPM_LEGGI: '__CPM_G2723', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2723' : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const W = I.map(x => (x.v && x.v.__CPM_G2723) || []).reduce((a, b) => b.length > a.length ? b : a, []);
    ok({ n: W.length, colBordo: W.filter(w => w.n > 0).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]), okV = V.n >= 40 && V.colBordo === 0, okR = R.n >= 40 && R.colBordo >= 20;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ retro-cartelloni-2723 verde' : '❌ retro-cartelloni-2723 ROSSO')); process.exit(okV && okR ? 0 : 1);
