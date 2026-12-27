#!/usr/bin/env node
// [giro 2137 PO-2364] CROSS SU PUNIZIONE CON OCCASIONE CREATA: LA SCENA SI CHIUDE SULL'EROE. Banco a passo fisso (film-1700.mjs, gi14 «Cross basso teso», riuscito, corpi accesi, 384x758).
// Testimone __CPM_G96 negli ultimi fotogrammi dell'esito (dal 225esimo: la rincorsa del giro 3211 sposta il calcio di 1,1 s (il cross va al compagno dal giro 2708: prima si vede lui)): finale acceso e testa dell'eroe sotto 0,2 (1 = bordo alto).
// Verde: tutti. Rosso (__CPM_NO_G2137): nessuno col finale (eroe piccolo in cima e solo prato). In entrambi almeno 200 fotogrammi, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2137-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '14', CPM_ESITO: 'success', CPM_SEC: '8.2', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2137' : '' } });
  p.on('exit', () => { let F = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))['14'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: F.length, tot: F.slice(225).length, bene: F.slice(225).filter(q => q.pp && q.hh && q.hh[1] < 0.2).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 200 && V.tot >= 5 && V.bene === V.tot, okR = R.n >= 200 && R.tot >= 5 && R.bene === 0;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ cross-piazzato-2137 verde' : '❌ cross-piazzato-2137 ROSSO')); process.exit(okV && okR ? 0 : 1);
