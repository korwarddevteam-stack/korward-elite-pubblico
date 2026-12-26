#!/usr/bin/env node
// [giro 2719 PO-2946] CROSS O ANGOLO SULL'EROE: GIA' NELLA PRESENTAZIONE SI VEDONO LUI E CHI BATTE. Partita vera a passo fisso (film-1700.mjs, seme 271, centrocampista, tramonto, quarto highlight, volée su calcio d'angolo; fino al giro 2818 seme 702, cambiato con la 7.999.725, highlight normale,
// corpi accesi, 384x758). Misurato: per 2,4 s camera a 14 u d'altezza, eroe alto 0,06 del quadro sul bordo sinistro, pallone e battitore fuori.
// Misura: fotogrammi di hl_intro dal dodicesimo in poi, quota con l'eroe alto almeno 0,12 del quadro ed entro 0,7 dal centro e il pallone nel quadro. Verde: almeno 0,9. Rosso (__CPM_NO_G2719): al massimo 0,2.
// Meno di 10 fotogrammi, o pallone a meno di 16 u dall'eroe: «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const film = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'at2719-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '271', CPM_NOME: '271', CPM_RUOLO: 'Centrocampista', CPM_TOD: 'dusk', CPM_ESITO: 'success', CPM_HL: '4', CPM_TUTTO: '1', CPM_POLITICA: 'shot',
    CPM_OGNI: '4', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_MAXF: '80', CPM_FLAGS: '__CPM_CONTA2178=0' + (rosso ? ',__CPM_NO_G2719' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const T = S.slice(3).filter(x => x.ph === 'hl_intro').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.hh && g.hf && g.b), dist = T.map(g => Math.hypot(g.bw[0] - g.hw[0], g.bw[2] - g.hw[1]));
    ok(T.length < 10 || Math.min(...dist) < 16 ? null : { n: T.length, lontano: +Math.min(...dist).toFixed(1), insieme: +(T.filter(g => Math.abs(g.b[0]) < 0.97 && Math.abs(g.b[1]) < 0.97 && Math.abs(g.hh[0]) < 0.7 && (g.hh[1] - g.hf[1]) / 2 >= 0.12).length / T.length).toFixed(2) }); }); });
const [V, R] = await Promise.all([film(0), film(1)]);
const okV = !!V && V.insieme >= 0.9, okR = !!R && R.insieme <= 0.2;
console.log((okV ? '✓' : '✗') + ' verde ' + JSON.stringify(V) + '\n' + (okR ? '✓' : '✗') + ' rosso ' + JSON.stringify(R) + '\n' + (okV && okR ? '✅ attesa-testa-2719 verde' : '❌ attesa-testa-2719 ROSSO')); process.exit(okV && okR ? 0 : 1);
