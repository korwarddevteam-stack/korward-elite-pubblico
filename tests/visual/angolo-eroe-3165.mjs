#!/usr/bin/env node
// [giro 3165 PO-3392] CALCIO D'ANGOLO SULLA TESTA DELL'EROE: MENTRE IL PALLONE ARRIVA E LA CAMERA GIRA VERSO LA PORTA L'EROE RESTA BEN DENTRO IL QUADRO. Partita vera a passo fisso (film-1700.mjs, seme 419, Ala, notte, terzo saliente, corpi accesi, 384x758).
// Misurato: per mezzo secondo eroe tagliato sul bordo destro (0,93 del semiquadro) davanti a solo prato e cartelloni.
// Testimone __CPM_G96 (camera disegnata) ogni 3 fotogrammi: posizione orizzontale dell'eroe finche' il pallone e' in arrivo (ws «buildup-volo»). Verde: mai oltre 0,65. Rosso (__CPM_NO_G3165): oltre 0,9 in almeno 3 campioni. Meno di 8 campioni = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3165-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '419', CPM_NOME: '419', CPM_HL: '3', CPM_POLITICA: 'seeded', CPM_RUOLO: 'Ala', CPM_TOD: 'night', CPM_OGNI: '3', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0,__CPM_NO_G2822=0' + (rosso ? ',__CPM_NO_G3165' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const G = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hh && g.ws === 'buildup-volo').map(g => Math.abs(g.hh[0]));
    ok({ n: G.length, max: +Math.max(0, ...G).toFixed(2), bordo: G.filter(x => x > 0.9).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 8 && V.max <= 0.65, okR = R.n >= 8 && R.bordo >= 3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ angolo-eroe-3165 verde' : '❌ angolo-eroe-3165 ROSSO')); process.exit(okV && okR ? 0 : 1);
