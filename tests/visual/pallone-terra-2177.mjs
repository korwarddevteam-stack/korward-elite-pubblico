#!/usr/bin/env node
// [giro 2177 PO-2404] PUNIZIONE CONQUISTATA: IL PALLONE STA SULL'ERBA, LONTANO DAL VISO. Banco a passo fisso (film-1700.mjs, gi150 «Dribbling provocatorio - il fallo c'e'!», riuscito, corpi accesi).
// Testimone __CPM_G2177: pallone e testa del corpo disegnato, dalla caduta (0,8 s) a quando l'eroe e' in piedi (4,2 s).
// Verde: pallone sempre a terra (y <= 0,25), testa mai a meno di 1 u, ombra sotto il pallone (entro 0,1 u), nessuno scatto (oltre 0,7 u in un fotogramma) in tutto l'esito.
// Rosso (__CPM_NO_G2177): testa a meno di 0,7 u. [giro 3762] il pallone sospeso non si vede piu' nemmeno col rosso (lo mette a terra un'altra regola): resta la distanza dal viso, 1,13 contro 0,30. In entrambi almeno 80 fotogrammi giudicati, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2177-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_ARRAY: '__CPM_G2177', CPM_GI: '150', CPM_ESITO: 'success', CPM_SEC: '6', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2177' : '' } });
  p.on('exit', () => { let F = []; try { F = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const G = F.filter(q => q.c >= 0.8 && q.c <= 4.2 && q.t != null); let salto = 0; for (let i = 1; i < F.length; i++) salto = Math.max(salto, Math.hypot(F[i].x - F[i - 1].x, F[i].z - F[i - 1].z));
    ok({ n: G.length, yMax: +Math.max(...G.map(q => q.y)).toFixed(2), testa: Math.min(...G.map(q => q.t)), ombra: Math.max(...G.map(q => q.o)), salto: +salto.toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 80 && V.yMax <= 0.25 && V.testa >= 1 && V.salto <= 0.7 && V.ombra <= 0.1, okR = R.n >= 80 && R.testa < 0.7;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ pallone-terra-2177 verde' : '❌ pallone-terra-2177 ROSSO')); process.exit(okV && okR ? 0 : 1);
