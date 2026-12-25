#!/usr/bin/env node
// [giro 2744 PO-2971] CROSS DAL FONDO: QUANDO IL COMPAGNO TIRA SI VEDE LA PORTA. Partita vera a passo fisso (film-1700.mjs, corpi accesi, 384x758, highlight normale, giorno), Attaccante, seme 226, terzo saliente:
// «Cross a rientrare» riuscito, tiro del compagno parato. Testimone __CPM_W1281 (fotogramma disegnato), dal pallone in arrivo sul compagno alla fine del suo tiro (pa = assist_shot).
// Verde: compagno intero e almeno un palo nel quadro il 90% dei fotogrammi. Rosso (__CPM_NO_G2744): meno del 50%. Meno di 10 fotogrammi = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dentro = q => !!q && q[2] < 1 && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1;
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2744-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_W: '384', CPM_H: '758', CPM_SEME: '226', CPM_NOME: '226', CPM_HL: '3', CPM_ESITO: 'success', CPM_POLITICA: 'last', CPM_RUOLO: 'Attaccante', CPM_TOD: 'day',
    CPM_OGNI: '20', CPM_LEGGI: '__CPM_W1281', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_REC1281' + (rosso ? ',__CPM_NO_G2744' : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const W = I.map(x => (x.v && x.v.__CPM_W1281) || []).reduce((a, b) => b.length > a.length ? b : a, []), F = W.filter(f => f.k === W[W.length - 1].k && f.pa === 'assist_shot');
    ok({ n: F.length, insieme: +(F.filter(f => f.r8 && f.r8.every(dentro) && f.porta.some(dentro)).length / Math.max(1, F.length)).toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]), okV = V.n >= 10 && V.insieme >= 0.9, okR = R.n >= 10 && R.insieme < 0.5;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ porta-cross-2744 verde' : '❌ porta-cross-2744 ROSSO')); process.exit(okV && okR ? 0 : 1);
