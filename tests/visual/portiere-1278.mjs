#!/usr/bin/env node
/* [giro 1278 PO-1505] GUARDIANO: sul gol a giro di gi67 (portiere avanzato) il portiere si muove verso il pallone, anche quando un difensore devia.
   Misurato prima (portiere-252 gi67 a passo fisso __CPM_DT60, 3 corse su 4 KO): 1) tiro deviato dal difensore (giro 628): il tuffo restava sulla
   traiettoria di prima, portiere fermo o dall'altra parte col pallone a 1,6-2 u; 2) tiro a giro senza deviazione: la stima del punto di
   passaggio (pancia solo in z) lo dava a 0,08 u dal portiere invece di 1,1 u, tuffo «battuto» al 55% = fermo.
   [giro 3304] Fuori dal giro automatico, resta come sonda: dal 2031 il portiere non nasce piu' cosi' avanzato, e a forza il pallone gli passa a 0,7 u, a un soffio dalla
   soglia 0,6 (vedi 3031 in portiere-252): 1 KO su 2 a caso. Il gol a giro di gi67 lo giudica portiere-252, riga [linea].
   Gira gi67 di portiere-252 (stesso criterio, stessa partita col portiere avanzato) N volte a passo fisso.
   Verde: 0 KO su N. Rosso (CPM_ROSSO=1 → __CPM_NO_G1278 + __CPM_NO_G1278B): almeno 1 KO su N (misurato 2 su 4 e 1 su 4: il difetto e' intermittente). N = CPM_N (default 4 verde, 6 rosso). */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = process.env.CPM_ROSSO === '1', N = +(process.env.CPM_N || (ROSSO ? 6 : 4));
let ko = 0, ok = 0, ng = 0;
for (let i = 0; i < N; i++) {
  const env = { ...process.env, CPM_GI: '67', CPM_AVANTI67: '1'/* [giro 3304] dal 3031 portiere-252 salta questa riga */, CPM_SOLO: 'verde', CPM_FLAG252: '__CPM_DT60' + (ROSSO ? ',__CPM_NO_G1278,__CPM_NO_G1278B' : '') };
  const r = spawnSync(process.execPath, ['portiere-252.mjs', '--verbose'], { env, encoding: 'utf8', timeout: 300000 });
  const riga = String(r.stdout || '').split('\n').find(l => /gi67 success/.test(l) && !/\[linea\]/.test(l)) || '';
  const esito = /\sKO\s/.test(riga) ? 'KO' : /\sok\s/.test(riga) ? 'ok' : 'n.g.';
  if (esito === 'KO') ko++; else if (esito === 'ok') ok++; else ng++;
  console.log(`  corsa ${i + 1}: ${esito} ${riga.slice(riga.indexOf('{'), riga.indexOf('{') + 160)}`);
}
if (ng) { console.log(`❌ portiere-1278 NON GIUDICATO: ${ng} corse senza esito su gi67`); process.exit(1); }
const pass = ROSSO ? ko >= 1 : ko === 0;
console.log(`${pass ? '✅' : '❌'} portiere-1278 braccio ${ROSSO ? 'ROSSO (deve mostrare il difetto)' : 'VERDE'}: KO ${ko} su ${N}`);
process.exit(pass ? 0 : 1);
