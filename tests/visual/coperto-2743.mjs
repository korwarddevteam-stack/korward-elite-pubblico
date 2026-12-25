#!/usr/bin/env node
// [giro 2743 PO-2970] CHI PORTA VIA IL PALLONE NON COPRE L'EROE NEL FINALE. Partita vera a passo fisso (film-1700.mjs, seme 220, quarto highlight, «Finta e cambio di passo», giorno, pioggia, Ala, highlight normale,
// corpi accesi, 384x758). Testimone __CPM_G2495 (camera vera, un dato a fotogramma): gradi fra l'eroe e chi ha il pallone visti dalla camera, da 0,85 a 1,75 s del finale, quando l'avversario e' ancora vicino all'eroe.
// Due misure: camera vera (gradi fra eroe e avversario) e punto scelto per la camera (gradi fra eroe e pallone, senza il ritardo dell'inseguimento). Verde: almeno 4,5 e 7 gradi nel 90% dei fotogrammi.
// Rosso (__CPM_NO_G2743): punto scelto sopra i 7 gradi in meno del 50%. Meno di 20 fotogrammi = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const q1 = (F, f) => +(F.filter(f).length / Math.max(1, F.length)).toFixed(2);
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'co2743-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '220', CPM_NOME: '220', CPM_HL: '4', CPM_ESITO: 'fail', CPM_POLITICA: 'dribble', CPM_TOD: 'day', CPM_RUOLO: 'Ala', CPM_OGNI: '900', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G2495', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_WFX458=rain' + (rosso ? ',__CPM_NO_G2743' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const k = A.length ? A[A.length - 1][0] : null; let j = A.length; while (j > 1 && A[j - 2][1] <= A[j - 1][1]) j--; /* l'ultimo finale: nella stessa partita la chiave di scena si ripete */
    const F = A.slice(Math.max(0, j - 1)).filter(q => q[0] === k && q[1] > 0.85 && q[1] < 1.75 && q[4] >= 0);
    ok({ n: F.length, staccati: q1(F, q => q[4] >= 4.5), scelti: q1(F, q => q[5] >= 7), mediana: F.map(q => q[5]).sort((a, b) => a - b)[F.length >> 1] }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 20 && V.staccati >= 0.9 && V.scelti >= 0.9, okR = R.n >= 20 && R.scelti < 0.5;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ coperto-2743 verde' : '❌ coperto-2743 ROSSO')); process.exit(okV && okR ? 0 : 1);
