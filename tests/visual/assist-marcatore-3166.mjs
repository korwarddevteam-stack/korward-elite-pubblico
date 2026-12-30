#!/usr/bin/env node
// [giro 3897] partenza dell'orologio fissa (CPM_CASO 1): il braccio rosso cambiava da un giro all'altro (stacco da 2,1 a 22 u). Quando lo stacco finisce vicino (2 u) la camera si volta comunque di colpo: si misura anche quanto lo sguardo si allontana da quello del gol (verde <= 0,15 rad, rosso > 0,3).
// [giro 3166 PO-3393] GOL DEL COMPAGNO SU PASSAGGIO DELL'EROE, HIGHLIGHT NORMALE: SI RESTA SU CHI HA SEGNATO. Partita vera a passo fisso (film-1700.mjs, seme 420, Ala, giorno, quinto saliente, corpi accesi, 384x758).
// Misurato: 1,1 s dopo il gol stacco nero e fino a fine scena l'eroe fermo, di fronte, che non esulta.
// Testimone __CPM_G96 (camera disegnata) ogni 6 fotogrammi, dopo il pallone in rete: camera ferma (nessuno stacco) e porta davanti. Verde: camera mai oltre 1 u fra due campioni e sguardo verso la porta (dir x > 0,5) in tutti.
// Rosso (__CPM_NO_G3166): stacco presente. Meno di 12 = «non giudicato» = rosso.
// [giri 3253-3254] col pallone fra i piedi l'eroe ora tira o passa subito e questa scena cambia: i due bracci girano coi due giri spenti, qui si giudica solo la camera.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3166-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { CPM_CASO: '1', ...process.env, CPM_OUT: d, CPM_SEME: '420', CPM_NOME: '420', CPM_HL: '5', CPM_POLITICA: 'seeded', CPM_RUOLO: 'Ala', CPM_TOD: 'day', CPM_OGNI: '6', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0,__CPM_NO_G2822=0,__CPM_NO_G3253=1,__CPM_NO_G3254=1' + (rosso ? ',__CPM_NO_G3166' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const E = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.bw && g.c && g.dir), k = E.findIndex(g => g.bw[0] > 48.6), G = k < 0 ? [] : E.slice(k);
    ok({ n: G.length, porta: G.filter(g => g.dir[0] > 0.5).length, stacco: +G.slice(1).reduce((m, g, i) => Math.max(m, Math.hypot(g.c[0] - G[i].c[0], g.c[2] - G[i].c[2])), 0).toFixed(1), giro: +G.slice(1).reduce((m, g, i) => { const e = Math.atan2(g.dir[1], g.dir[0]) - Math.atan2(G[0].dir[1], G[0].dir[0]); return Math.max(m, Math.abs(Math.atan2(Math.sin(e), Math.cos(e)))); }, 0).toFixed(2) }); }); });
const [V, R] = await Promise.all([braccio(0), braccio(1)]);
const okV = V.n >= 12 && V.porta === V.n && V.stacco <= 1 && V.giro <= 0.15, okR = R.n >= 12 && (R.stacco > 3 || R.giro > 0.3);
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ assist-marcatore-3166 verde' : '❌ assist-marcatore-3166 ROSSO')); process.exit(okV && okR ? 0 : 1);
