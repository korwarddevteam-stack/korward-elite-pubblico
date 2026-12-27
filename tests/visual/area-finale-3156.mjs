#!/usr/bin/env node
// [giro 3156 PO-3383] IL FINALE RESTA SULL'AZIONE, NON SUL VISO DELL'EROE. Partita vera a passo fisso (film-1700.mjs, seme 410, Attaccante, tramonto, corpi accesi, 384x758), momenti normali.
//  C  contrasto vinto col pallone che se ne va (secondo saliente, 12'): misurato, la camera girava di 120 gradi in 1,3 s verso il viso, con le panchine dietro. Verde: camera alle spalle (almeno 5 u indietro). Rosso: all'ultimo fotogramma di fianco o davanti (meno di 3 u indietro; la camera sta ancora girando, i cinque prima dipendono da quando comincia: misurati -0,6, -5,7 e -6,5).
//  P  cross parato al compagno (terzo saliente, 31'): dopo lo stacco restavano l'eroe di lato e i cartelloni. Verde: niente stacco, pallone nel quadro. Rosso: pallone mai nel quadro.
// Testimone __CPM_G96 ogni 4 fotogrammi, ultimi 6 fotogrammi guardati dell'esito. Meno di 6 = «non giudicato» = rosso. Rosso: __CPM_NO_G3156. CPM_SOLO=C|P per una scena sola.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const braccio = (hl, rosso) => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'g3156-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_SEME: '410', CPM_NOME: '410', CPM_HL: hl, CPM_POLITICA: 'seeded', CPM_RUOLO: 'Attaccante', CPM_TOD: 'dusk', CPM_OGNI: '4', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_G96', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_NO_G2986=0' + (rosso ? ',__CPM_NO_G3156' : '') } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(d + '/indice.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const U = S.filter(x => x.ph === 'hl_result').map(x => x.v && x.v.__CPM_G96).filter(g => g && g.hw && g.bw && g.c).slice(-6);
    ok({ n: U.length, dietro: U.map(g => +(g.hw[0] - g.c[0]).toFixed(1)), palla: U.filter(g => g.b && Math.abs(g.b[0]) <= 1 && Math.abs(g.b[1]) <= 1 && g.b[2] < 1).length }); }); });
const SCENE = { C: ['2', v => v.dietro.every(x => x >= 5), r => r.dietro[5] < 3], P: ['3', v => v.palla === 6, r => r.palla === 0] };
let ko = 0;
for (const s of (process.env.CPM_SOLO || 'C,P').split(',')) { const [hl, buono, cade] = SCENE[s], [V, R] = await Promise.all([braccio(hl, 0), braccio(hl, 1)]);
  const okV = V.n === 6 && buono(V), okR = R.n === 6 && cade(R); if (!okV || !okR) ko++;
  console.log(`${s} ${okV ? '✓' : '✗'} verde ${JSON.stringify(V)}\n${s} ${okR ? '✓' : '✗'} rosso ${JSON.stringify(R)}`); }
console.log(ko ? '❌ area-finale-3156 ROSSO' : '✅ area-finale-3156 verde'); process.exit(ko ? 1 : 0);
