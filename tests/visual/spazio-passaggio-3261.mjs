#!/usr/bin/env node
// [giro 3261 PO-3488] CHI PASSA HA LO SPAZIO PER CALCIARE, come chi tira (spazio-tiro-2845). Partita vera a passo fisso (film-1700.mjs), seme 431, secondo highlight («Lancio smarcante»), corpi accesi.
// Testimone __CPM_G2845: distanza disegnata fra l'eroe e l'avversario piu' vicino senza gesto, e fra lui e il pallone. Misurato prima: 0,87 u dall'eroe e 0,57 dal pallone.
// Verde: dal secondo mezzo del caricamento al calcio mai sotto 1,1 u dall'eroe e 0,9 dal pallone. Rosso (__CPM_NO_G3261): sotto 0,95 e 0,75. Meno di 5 fotogrammi = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const gira = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'sp3261-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '431', CPM_HL: '2', CPM_POLITICA: 'last', CPM_OGNI: '9999', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__CPM_G2845', CPM_FLAGS: '__CPM_CONTA2178=1' + (rosso ? ',__CPM_NO_G3261' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const k = A.length ? A[A.length - 1][0] : null, G = A.filter(r => r[0] === k && r[1] === 'pass' && r[2] != null && r[2] >= -0.2 && r[2] <= 0.05), m = i => G.length ? Math.min(...G.map(r => r[i])) : null; ok({ n: G.length, eroe: m(3), pallone: m(4) }); }); });
const [V, R] = await Promise.all([gira(0), gira(1)]), okV = V.n >= 5 && V.eroe >= 1.1 && V.pallone >= 0.9, okR = R.n >= 5 && R.eroe < 0.95 && R.pallone < 0.75;
console.log(`${okV ? '✓' : '✗'} verde ${JSON.stringify(V)}\n${okR ? '✓' : '✗'} rosso ${JSON.stringify(R)}\n${okV && okR ? '✅ spazio-passaggio-3261 verde' : '❌ spazio-passaggio-3261 ROSSO'}`); process.exit(okV && okR ? 0 : 1);
