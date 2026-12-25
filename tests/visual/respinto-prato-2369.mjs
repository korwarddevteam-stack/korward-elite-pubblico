#!/usr/bin/env node
// [giro 2369 PO-2596] AZIONE MURATA O RESPINTA, DI QUALUNQUE TIPO: LA CAMERA VA SUBITO SULL'EROE. Banco a passo fisso (film-1700.mjs, gi124 «Colpo di testa e smista» forzato fallito e respinto, corpi accesi, 384x758).
// Il passaggio immediato al finale (giro 2118) valeva solo per tiri e punizioni e solo con l'eroe proprio in cima al quadro: qui per 1 s si vedevano una riga di giocatori in alto e sotto solo prato.
// Misura: fotogrammi dell'esito dal quarantesimo con la testa dell'eroe sopra 0,30 (coordinate del quadro, 1 = bordo alto).
// Verde: al massimo 24 (misurato 18, due corse su due). Rosso (__CPM_NO_G2369): almeno 30 (misurato 37). In entrambi almeno 100 fotogrammi, se no «non giudicato» = rosso.
// Dal giro 2637 il rosso si giudica su QUANDO parte il finale (fotogrammi di __CPM_G2636): almeno 12 fotogrammi dopo il verde (misurati 18). La posizione nel quadro del braccio rosso cambiava da una versione all'altra (3, 10, 37) e la prova ballava.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'rp2369-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_INIT: "window.__CPM_FORCE_KIND='blocked'", CPM_GI: '124', CPM_AZ: '0', CPM_ARRAY: '__CPM_G2636', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2369' : '' } });
  p.on('exit', () => { let F = [], A = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))['124'] || []; A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: F.length, finale: A.length, inCima: F.slice(40).filter(q => q.hh && q.hh[1] > 0.30).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 100 && V.inCima <= 24, okR = R.n >= 100 && R.finale > 0 && V.finale - R.finale >= 12;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ respinto-prato-2369 verde' : '❌ respinto-prato-2369 ROSSO')); process.exit(okV && okR ? 0 : 1);
