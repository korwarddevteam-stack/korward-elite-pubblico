#!/usr/bin/env node
// [giro 2118 PO-2345] PUNIZIONE O TIRO MURATO: NIENTE PRATO VUOTO. Banco a passo fisso (film-1700.mjs, gi0 «Tiro angolato» forzato fallito e murato, corpi accesi, 384x758).
// Testimone __CPM_G96 a ogni fotogramma dell'esito dal quarantesimo: testa dell'eroe sopra 0,34 (dal giro 2206; era 0,4: nelle versioni dopo il 2118 la camera sta un po' piu' in alto e nemmeno il rosso ci arrivava) (coordinate del quadro, 1 = bordo alto) = eroe in cima e sotto solo prato.
// Verde: al massimo 5 fotogrammi. Rosso (__CPM_NO_G2118): almeno 10. In entrambi almeno 100 fotogrammi, se no «non giudicato» = rosso.
// Dal giro 2637 il rosso si giudica su QUANDO parte il finale (fotogrammi di __CPM_G2636): almeno 12 fotogrammi dopo il verde (misurati 18). La posizione nel quadro del braccio rosso cambiava da una versione all'altra (3, 10, 37) e la prova ballava.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'mu2118-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_INIT: "window.__CPM_FORCE_KIND='blocked'", CPM_GI: '0', CPM_AZ: '0', CPM_ARRAY: '__CPM_G2636', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2118' : '' } });
  p.on('exit', () => { let F = [], A = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))['0'] || []; A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: F.length, finale: A.length, inCima: F.slice(40).filter(q => q.hh && q.hh[1] > 0.34).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 100 && V.inCima <= 5, okR = R.n >= 100 && R.finale > 0 && V.finale - R.finale >= 12;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ murata-2118 verde' : '❌ murata-2118 ROSSO')); process.exit(okV && okR ? 0 : 1);
