#!/usr/bin/env node
/* [giro 1029 · PO-1219, Antonio 16/12 «Occhio sempre nelle scene 3D alle mani, al numero di dita»] GUARDIANO: NELLA PARATA LE DITA
   DELL'EROE NON ENTRANO NEL PALMO. Gira la sonda mani-1029 sulla parata nei due bracci (pagina nuova ciascuno).
   VERDE: nessuna falange piegata oltre 115° (un pugno vero sta a 90-110°), almeno una correzione fatta (__CPM_DITA1029.corretti > 0),
   nessuna coppia di dita fuse (punte a meno di 0,12 palmi), nessun errore di pagina. ROSSO CPM_ROSSO_DITA=1 (__CPM_NO_G1029D): falangi
   oltre 115° (misurato: fino a 145°). */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
/* [25/12] dal giro 1711 la presa sul trofeo scrive le dita da se' e in gioco la correzione non serve quasi mai: i due bracci che la provano (corregge / non corregge) girano con __CPM_NO_G1711 */
const gira = (rosso, fl) => { execFileSync(process.execPath, ['mani-1029.mjs', 'parata'], { stdio: 'inherit', env: { ...process.env, CPM_FLAG: fl || '', ...(rosso ? { CPM_ROSSO_DITA: '1' } : {}) } });
  return JSON.parse(fs.readFileSync(new URL(`./out/mani-1029/${rosso ? 'mani-rosso' : 'mani'}.json`, import.meta.url))).parata; };
const V = gira(false), K = gira(false, '__CPM_NO_G1711'), R = gira(true, '__CPM_NO_G1711');
const A = V.giunti > 1000 && V.pieghe === 0 && V.maxPiega <= 115, B = K.dita1029 && K.dita1029.corretti > 0 && K.pieghe === 0, C = V.fuse === 0, D = V.pe.length === 0;
const rossoOk = R.giunti > 1000 && R.pieghe > 0 && R.maxPiega > 115;
console.log('esiti', JSON.stringify({ A, B, C, D }), rossoOk ? 'rosso ok' : 'ROSSO NON SEPARA');
if (A && B && C && D && rossoOk) console.log(`✅ dita-1029 VERDE: piega massima ${V.maxPiega}° (rosso ${R.maxPiega}°, ${R.pieghe} falangi oltre 115°)`);
else { console.log('❌ dita-1029 ROSSO'); process.exit(1); }
