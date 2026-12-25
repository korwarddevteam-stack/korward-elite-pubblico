#!/usr/bin/env node
// [giro 2136 PO-2363] PUNIZIONE CONQUISTATA: LA SCENA SI CHIUDE SULL'EROE. Banco a passo fisso (film-1700.mjs, gi150 «Dribbling provocatorio - il fallo c'e'!», riuscito, corpi accesi, 384x758).
// Testimone __CPM_G96 negli ultimi fotogrammi dell'esito (dal centoquindicesimo): testa dell'eroe sotto 0,2 (1 = bordo alto) col finale acceso.
// Verde: tutti. Rosso (__CPM_NO_G2136): nessuno (eroe a terra in alto e sotto solo prato). In entrambi almeno 140 fotogrammi, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2136-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '150', CPM_ESITO: 'success', CPM_SEC: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2136' : '' } });
  p.on('exit', () => { let F = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))['150'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: F.length, tot: F.slice(115).length, bene: F.slice(115).filter(q => q.pp && q.hh && q.hh[1] < 0.2).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 140 && V.tot >= 5 && V.bene === V.tot, okR = R.n >= 140 && R.tot >= 5 && R.bene === 0;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ fallo-preso-2136 verde' : '❌ fallo-preso-2136 ROSSO')); process.exit(okV && okR ? 0 : 1);
