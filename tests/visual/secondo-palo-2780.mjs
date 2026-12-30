#!/usr/bin/env node
// [giro 3883] il rosso spegne anche il 3883, che da solo rimette la porta nel quadro.
// [giro 2780 PO-3007] CROSS OLTRE IL SECONDO PALO, COLPO FUORI: CHI COLPISCE E LA PORTA NELLO STESSO QUADRO. Partita vera a passo fisso (film-1700.mjs, corpi accesi, 384x758, giorno, pioggia), Attaccante, seme 252, secondo saliente.
// Testimone __CPM_W1281 (fotogramma disegnato) dal colpo del compagno alla fine della scena, un fotogramma letto ogni due. «Insieme» = testa del compagno e almeno un palo nel quadro.
// Verde: insieme almeno il 90%. Rosso (__CPM_NO_G2780): meno del 20%. Meno di 20 fotogrammi = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const dentro = q => !!q && Math.abs(q[0]) <= 1 && Math.abs(q[1]) <= 1 && q[2] < 1;
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2780-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_W: '384', CPM_H: '758', CPM_SEME: '252', CPM_NOME: '252', CPM_HL: '2', CPM_ESITO: 'fail', CPM_POLITICA: 'shot', CPM_RUOLO: 'Attaccante', CPM_TOD: 'day',
    CPM_OGNI: '2', CPM_INIT: 'window.U2780=()=>{const W=window.__CPM_W1281||[],q=W[W.length-1];return q?{i:W.length,pa:q.pa,r8:q.r8,porta:q.porta}:null}', CPM_LEGGI: 'U2780', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_WFX458=rain' + (rosso ? ',__CPM_NO_G2780,__CPM_NO_G3883,__CPM_NO_G3120'/* il 3120 da solo rimette in quadro un po' del caso: il rosso e' il gioco di prima */ : '') } });
  p.on('exit', () => { let I = []; try { I = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const v = new Set(), G = I.map(x => x.v && x.v.U2780).filter(q => q && !v.has(q.i) && v.add(q.i)), c = G.findIndex(q => q.pa === 'assist_shot'), F = c < 0 ? [] : G.slice(c);
    ok({ n: F.length, insieme: +(F.filter(q => q.r8 && dentro(q.r8[1]) && q.porta.some(dentro)).length / Math.max(1, F.length)).toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]), okV = V.n >= 20 && V.insieme >= 0.9, okR = R.n >= 20 && R.insieme < 0.2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ secondo-palo-2780 verde' : '❌ secondo-palo-2780 ROSSO')); process.exit(okV && okR ? 0 : 1);
