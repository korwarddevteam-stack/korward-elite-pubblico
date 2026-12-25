#!/usr/bin/env node
// [giro 2746 PO-2973] CONTRASTO DA VICINO: LA CAMERA SCEGLIE IL LATO DOVE NON C'E' NESSUNO. Quattro scene difensive forzate al banco (film-1700.mjs con CPM_GI, corpi accesi). Il compagno dal lato piu' vicino
// alla camera e' messo dalla prova (__CPM_OST2746), in entrambi i bracci. Testimone __CPM_G2746, scritto alla prima scelta: [scena, lato, corpi entro 2,4 u dalla linea eroe-camera].
// Verde: nessun corpo dal lato scelto in tutte e quattro. Rosso (__CPM_NO_G2746): almeno un corpo in almeno tre. Scena senza scelta = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = (gi, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2746-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: gi, CPM_AZ: '0', CPM_W: '384', CPM_H: '758', CPM_ESITO: 'fail', CPM_OGNI: '0', CPM_SEC: '1.5',
    CPM_ARRAY: '__CPM_G2746', CPM_FLAGS: '__CPM_OST2746' + (rosso ? ',__CPM_NO_G2746' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(A.length ? { lato: A[0][1], corpi: A[0][2] } : null); }); });
const GI = ['31', '133', '137', '155'], fila = async rosso => { const E = []; for (const g of GI) E.push(await film(g, rosso)); return E; };
const [V, R] = await Promise.all([fila(false), fila(true)]), okV = V.every(e => e && e.corpi === 0), okR = R.every(e => e) && R.filter(e => e.corpi > 0).length >= 3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ lato-libero-2746 verde' : '❌ lato-libero-2746 ROSSO')); process.exit(okV && okR ? 0 : 1);
