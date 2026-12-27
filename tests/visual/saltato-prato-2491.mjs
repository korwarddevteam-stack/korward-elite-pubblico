#!/usr/bin/env node
// [giro 2491 PO-2718] QUANDO L'AVVERSARIO TI SALTA O FAI FALLO LA CAMERA VA SUBITO SU DI TE. Banco a passo fisso (film-1700.mjs, gi31 difensiva fallita, momento normale, corpi accesi, 384x758).
// Misurato (partita vera seme 110): l'avversario usciva dal basso e per quasi un secondo restavano l'eroe in cima e prato, finche' non partiva il finale (0,6 s d'attesa dopo l'esito).
// Misura: fotogrammi dell'esito dal quarantesimo con la testa dell'eroe sopra 0,15 (coordinate del quadro, 1 = bordo alto).
// Verde: al massimo 32 (misurato 25). Rosso (__CPM_NO_G2491): almeno 37 (misurato 43). In entrambi almeno 100 fotogrammi, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'sp2491-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '31', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2640,__CPM_NO_G3119'/* [giro 3119] quel giro toglie da se' lo stesso difetto: qui si giudica il 2491 */ + (rosso ? ',__CPM_NO_G2491' : '') } });
  p.on('exit', () => { let F = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))['31'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: F.length, inCima: F.slice(40).filter(q => q.hh && q.hh[1] > 0.15).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 100 && V.inCima <= 32, okR = R.n >= 100 && R.inCima >= 37;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ saltato-prato-2491 verde' : '❌ saltato-prato-2491 ROSSO')); process.exit(okV && okR ? 0 : 1);
