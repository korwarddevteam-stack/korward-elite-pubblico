#!/usr/bin/env node
// [giro 2137 PO-2364] CROSS SU PUNIZIONE CON OCCASIONE CREATA: LA SCENA NON SI CHIUDE SUL PRATO VUOTO. Banco a passo fisso (film-1700.mjs, gi14 «Cross basso teso», riuscito, corpi accesi, 384x758).
// [27/12] Il giro 2137 chiudeva sull'eroe. Dal giro 2708 il cross va al compagno e la camera resta su di lui, con portiere e porta davanti; i giri 3156-3166 hanno tolto gli stacchi sull'eroe fermo.
// Il difetto da non rivedere e' lo stesso di allora: eroe piccolo in cima e sotto solo prato. Testimone __CPM_G96 negli ultimi fotogrammi dell'esito (dal 150esimo): un corpo dentro il quadro fra 5 e 11 u dalla camera.
// Verde: in ogni fotogramma (misurato: il compagno a 9,9 u). Rosso (__CPM_NO_G2137 e __CPM_NO_G2708): in nessuno (il piu' vicino e' l'eroe a 12-13 u, foto nel rapporto del giro 3214). In entrambi almeno 200 fotogrammi, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const vicino = q => (q.corpi || []).some(b => { const x = b[0] - q.c[0], z = b[1] - q.c[2], a = x * q.dir[0] + z * q.dir[1], d = Math.hypot(x, z); return d >= 5 && d <= 11 && a > 0 && Math.abs(x * q.dir[1] - z * q.dir[0]) < a * Math.tan(q.fov * Math.PI / 360) * 384 / 758; });
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2137-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '14', CPM_ESITO: 'success', CPM_SEC: '8.2', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2137,__CPM_NO_G2708' : '' } });
  p.on('exit', () => { let F = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))['14'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: F.length, tot: F.slice(150).length, bene: F.slice(150).filter(vicino).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 200 && V.tot >= 5 && V.bene === V.tot, okR = R.n >= 200 && R.tot >= 5 && R.bene === 0;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ cross-piazzato-2137 verde' : '❌ cross-piazzato-2137 ROSSO')); process.exit(okV && okR ? 0 : 1);
