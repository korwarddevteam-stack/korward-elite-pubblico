#!/usr/bin/env node
// [giro 2761 PO-2988] CONTRASTO PERSO NEI MOMENTI CHE CONTANO: SI VEDE ANCHE L'AVVERSARIO CHE SE NE VA COL PALLONE. Partita vera a passo fisso (film-1700.mjs, corpi accesi, 384x758, giorno), Attaccante,
// seme 61, secondo saliente («L'avversario passa»). Testimone __CPM_G96 (fotogramma disegnato), da quando il pallone, passato vicino all'eroe, se ne allontana di 3,5 u fino alla fine della scena.
// Verde: testa dell'eroe e pallone insieme nel quadro almeno l'85% dei fotogrammi. Rosso (__CPM_NO_G2761): meno del 30%. Un fotogramma letto ogni due; meno di 25 = «non giudicato» = rosso.
// [giro 3347] il rosso spegne anche il 3347: chi e' saltato ora rincorre subito e piu' a lungo, e da solo avvicina il rosso al verde.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dentro = q => !!q && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1 && !(q[2] > 1);
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2761-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_W: '384', CPM_H: '758', CPM_SEME: '61', CPM_HL: '2', CPM_ESITO: 'fail', CPM_POLITICA: 'shot', CPM_RUOLO: 'Attaccante', CPM_TOD: 'day',
    CPM_OGNI: '2', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=1' + (rosso ? ',__CPM_NO_G2761,__CPM_NO_G3347' : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const G = I.map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw), l = g => Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]), v = G.findIndex(g => g.ph === 'hl_result' && l(g) < 2), F = v < 0 ? [] : G.slice(v + G.slice(v).findIndex(g => l(g) > 3.5));
    ok({ n: F.length, insieme: +(F.filter(g => dentro(g.hh) && dentro(g.b)).length / Math.max(1, F.length)).toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]), okV = V.n >= 25 && V.insieme >= 0.85, okR = R.n >= 25 && R.insieme < 0.3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ contrasto-perso-2761 verde' : '❌ contrasto-perso-2761 ROSSO')); process.exit(okV && okR ? 0 : 1);
