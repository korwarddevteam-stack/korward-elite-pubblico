#!/usr/bin/env node
/* GUARDIANO pallone-obiettivo-3900 (giro 3900 PO-4127): il cross che arriva da dietro la camera non riempie lo schermo. Partita vera (seme 508 hl 5, colpo di testa su cross) a passo fisso.
   Il gioco annota a ogni fotogramma disegnato (__CPM_W3900): distanza pallone-camera, pallone disegnato, scia piu' vistosa (opacita' x larghezza apparente), stacco nero.
   Verde: mai disegnato sotto 3,2 u, scia al massimo 0,02 (misurato 0,013), pallone di nuovo disegnato oltre 3,5 u. Rosso (__CPM_NO_G3900): disegnato sotto 1 u e scia oltre 0,06 (0,108). Se il pallone non passa sotto 3 u la prova non giudica = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const film = rosso => new Promise(ok => { const o = fs.mkdtempSync(path.join(os.tmpdir(), 'po3900-'));
  spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: o, CPM_SEME: '508', CPM_POLITICA: 'seeded', CPM_RUOLO: 'Difensore', CPM_HL: '5', CPM_W: '412', CPM_H: '915', CPM_OGNI: '9999', CPM_MAXF: '520', CPM_TETTO: '200000', CPM_ARRAY: '__CPM_W3900', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (rosso ? ',__CPM_NO_G3900' : '') } })
    .on('exit', () => { let W = []; try { const A = JSON.parse(fs.readFileSync(o + '/array.json')); W = Array.isArray(A) ? A : A.__CPM_W3900 || []; } catch (e) {} fs.rmSync(o, { recursive: true, force: true });
      W = W.filter(q => !q[3]); const vis = W.filter(q => q[1]).map(q => q[0]);
      ok({ n: W.length, passa: Math.min(99, ...W.map(q => q[0])), disegnato: Math.min(99, ...vis), scia: Math.max(0, ...W.map(q => q[2])), sparito: W.filter(q => !q[1] && q[0] > 3.5 && q[0] < 30).length }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const v = V.n >= 90 && V.passa < 3 && V.disegnato >= 3.2 && V.scia <= 0.02 && V.sparito === 0, r = R.n >= 90 && R.disegnato < 1 && R.scia >= 0.06;
console.log(v ? '✓' : '✗', 'verde', JSON.stringify(V)); console.log(r ? '✓' : '✗', 'rosso', JSON.stringify(R));
console.log(v && r ? '✅ pallone-obiettivo-3900' : '❌ pallone-obiettivo-3900 ROSSO'); process.exit(v && r ? 0 : 1);
