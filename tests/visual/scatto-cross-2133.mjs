#!/usr/bin/env node
// [giro 2133 PO-2360] SCATTO IN PROFONDITA' E CROSS: LO STACCO SULL'AREA ASPETTA IL CROSS. Banco a passo fisso (film-1700.mjs, gi148 «Scatto in profondita' e cross basso», riuscito, corpi accesi, 384x758).
// Testimone __CPM_G96 a ogni fotogramma dell'esito: camera dell'area gia' accesa (st 1) col cross non ancora partito (arc falso, prima del primo volo).
// Verde: 0 fotogrammi. Rosso (__CPM_NO_G2133): almeno 12 (camera sul prato vuoto, eroe tagliato in basso). In entrambi almeno 100 fotogrammi e il volo visto, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2133-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '148', CPM_ESITO: 'success', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2133' : '' } });
  p.on('exit', () => { let F = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))['148'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: F.length, volo: F.findIndex(q => q.arc), presto: F.slice(0, Math.max(0, F.findIndex(q => q.arc))).filter(q => q.st === 1).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 100 && V.volo > 0 && V.presto === 0, okR = R.n >= 100 && R.volo > 0 && R.presto >= 12;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ scatto-cross-2133 verde' : '❌ scatto-cross-2133 ROSSO')); process.exit(okV && okR ? 0 : 1);
