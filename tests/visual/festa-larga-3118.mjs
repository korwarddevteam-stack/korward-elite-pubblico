#!/usr/bin/env node
// [giro 3118 PO-3345] L'ESULTANZA DI UN GOL NORMALE SI VEDE LARGA («non far vedere spesso il viso dell'eroe», Antonio 27/12). In partita vera (semi 394-396) a ogni gol dell'eroe la camera lo portava a
// meta' del quadro per 1,5-2,2 s. Tre gol al banco a passo fisso (film-1700.mjs, corpi accesi, 384x758, momento normale).
// Misura: altezza dell'eroe sul quadro (testa - piedi). Verde: mai oltre 0,38 (misurato 0,33), ma almeno 0,2 per 100 fotogrammi (la festa si vede). Rosso (__CPM_NO_G3118): oltre 0,45 in ogni gol (misurato 0,49-0,55).
// Stessa durata nei due bracci. Meno di 200 fotogrammi per gol = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const GI = [77, 41, 1];
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3118-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: GI.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '9', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G3118' : '') } });
  p.on('exit', () => { let S = {}; try { S = JSON.parse(fs.readFileSync(d + '/scene.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok(GI.map(g => { const a = (S[g] || []).map(q => q.hf && q.hh && Math.abs(q.hf[0]) < 1.1 && q.hf[2] < 1 ? Math.abs(q.hh[1] - q.hf[1]) / 2 : 0); return { gi: g, n: a.length, max: +Math.max(0, ...a).toFixed(2), visto: a.filter(x => x >= 0.2).length }; })); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.every((g, i) => g.n >= 200 && g.n <= R[i].n + 2 && g.max <= 0.38 && g.visto >= 100), okR = R.every(g => g.n >= 200 && g.max >= 0.45);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ festa-larga-3118 verde' : '❌ festa-larga-3118 ROSSO')); process.exit(okV && okR ? 0 : 1);
