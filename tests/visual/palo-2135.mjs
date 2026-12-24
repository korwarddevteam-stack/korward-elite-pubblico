#!/usr/bin/env node
// [giro 2135 PO-2362] LA CAMERA DEL FINALE NON VA DIETRO LA PORTA NE' ADDOSSO AI PALI. Banco a passo fisso (film-1700.mjs, gi41 «Rovesciata spettacolare», fallita, corpi accesi, 384x758).
// Testimone __CPM_G96 (camera disegnata) a ogni fotogramma dell'esito: camera a meno di 2 u dalla linea di fondo o oltre, entro 5,5 u dal centro della porta.
// Verde: 0 fotogrammi, col finale partito. Rosso (__CPM_NO_G2135): almeno 5. In entrambi almeno 100 fotogrammi, se no «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g2135-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_GI: '41', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_FLAGS: rosso ? '__CPM_NO_G2135' : '' } });
  p.on('exit', () => { let F = []; try { F = JSON.parse(fs.readFileSync(d + '/scene.json'))['41'] || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    ok({ n: F.length, porta: F.filter(q => q.c && Math.abs(q.c[0]) > 46.8 && Math.abs(q.c[2]) < 5.5).length, finale: F.filter(q => q.pp).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 100 && V.porta === 0 && V.finale >= 20, okR = R.n >= 100 && R.porta >= 5;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ palo-2135 verde' : '❌ palo-2135 ROSSO')); process.exit(okV && okR ? 0 : 1);
