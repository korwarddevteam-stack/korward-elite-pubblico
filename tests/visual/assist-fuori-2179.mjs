#!/usr/bin/env node
// [giro 2179 PO-2406] IL COMPAGNO TIRA FUORI: LA SCENA SI CHIUDE SULL'EROE (nei momenti che contano). Banco a passo fisso (film-1700.mjs, gi26, tiro del compagno fuori provocato con __CPM_SPRECA174=wide, corpi accesi, 384x758).
// Testimone __CPM_G96 negli ultimi 15 fotogrammi: finale acceso e testa dell'eroe sotto 0,2 (1 = bordo alto). Verde: tutti. Rosso (__CPM_NO_G2179): nessuno (porta vuota o schiena del compagno fino in fondo).
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2179-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '26', CPM_ESITO: 'fail', CPM_SEC: '7', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: '__CPM_SPRECA174=wide' + (rosso ? ',__CPM_NO_G2179' : '') } });
  p.on('exit', () => { let F = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))['26'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: F.length, tot: F.slice(-15).length, bene: F.slice(-15).filter(q => q.pp && q.hh && q.hh[1] < 0.2).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 140 && V.tot >= 5 && V.bene === V.tot, okR = R.n >= 140 && R.tot >= 5 && R.bene === 0;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ assist-fuori-2179 verde' : '❌ assist-fuori-2179 ROSSO')); process.exit(okV && okR ? 0 : 1);
