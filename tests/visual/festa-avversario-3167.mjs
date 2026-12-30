#!/usr/bin/env node
// [giro 3167 PO-3394] ESULTANZA DI UN GOL NORMALE: NESSUN AVVERSARIO TAGLIATO DAVANTI ALLA CAMERA. Partita vera a passo fisso (film-1700.mjs, seme 419, Ala, notte, quinto saliente, corpi accesi, 384x758).
// Misurato: per un secondo un avversario a 3-4 u dall'obiettivo stava sul bordo, piu' grande dell'eroe (che sta a 7).
// Testimone __CPM_G3167 (src/12, nei due bracci): per fotogramma, l'avversario disegnato piu' vicino fra quelli nel quadro. Verde: mai sotto 4,5 u. Rosso (__CPM_NO_G3167): sotto 4,5 in almeno 3 fotogrammi (giro 3942: prima 5; oggi anche il corridoio 3472 e il cerchio 3941 tengono lontani gli avversari, nel rosso sono spenti e ne restano 4, minimo 3,1 u; verde 7,3). Il limite del verde non cambia. Meno di 20 = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3167-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1'/* [giro 3942] partenza fissa: a orologio libero il rosso a volte non si vede */, ...process.env, CPM_OUT: d, CPM_SEME: '419', CPM_NOME: '419', CPM_HL: '5', CPM_POLITICA: 'seeded', CPM_RUOLO: 'Ala', CPM_TOD: 'night', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__CPM_G3167', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0,__CPM_NO_G2822=0' + (rosso ? ',__CPM_NO_G3167,__CPM_NO_G3472,__CPM_NO_G3941' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const G = S.map(x => x[1]); ok({ n: G.length, min: Math.min(99, ...G), vicini: G.filter(x => x < 4.5).length }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 20 && !V.vicini, okR = R.n >= 20 && R.vicini >= 3;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ festa-avversario-3167 verde' : '❌ festa-avversario-3167 ROSSO')); process.exit(okV && okR ? 0 : 1);
