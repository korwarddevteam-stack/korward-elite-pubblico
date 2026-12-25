#!/usr/bin/env node
/* [giro 2144, PO-2371] GUARDIANO — CHI ASPETTA IL CROSS BASSO NON SCAPPA DAL PALLONE.
   Visto in partita vera (film-1700, seme 6, scena 1 «Cross a rientrare»): il pallone arriva sul piede del compagno a 0,8 u e continua a
   venirgli incontro; il suo punto (1,6 u dietro il pallone) gli finisce alle spalle e lui scivolava all'indietro di 0,6 u in 4 fotogrammi
   (4,5 u/s) prima che il calcio lo fermasse in un fotogramma. Ora col pallone entro 2,4 u non arretra.
   Testimone __CPM_G2144 {n: fotogrammi col pallone vicino e il punto alle spalle, back: arretramento vero in u}.
   Verde: n >= 1 e back <= 0,05. Rosso CPM_ROSSO=1 (__CPM_NO_G2144): back >= 0,3. ~2 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/cross-basso-2144' + (ROSSO ? '-rosso' : '');
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_SEME: '6', CPM_HL: '1', CPM_OGNI: '4', CPM_LEGGI: '__CPM_G2144', CPM_FLAGS: ROSSO ? '__CPM_NO_G2144' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
let W = null; for (const f of I) if (f.v && f.v.__CPM_G2144) W = f.v.__CPM_G2144;
console.log((ROSSO ? '[rosso] ' : '[verde] ') + (W ? `fotogrammi col pallone vicino ${W.n} · arretramento ${W.back} u` : 'testimone vuoto'));
if (!W || !W.n) { console.log('❌ NON GIUDICATO: il compagno non ha aspettato un cross basso'); process.exit(2); }
if (ROSSO) { if (W.back >= 0.3) { console.log('✅ prova del rosso riuscita: senza la correzione il compagno arretra'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (W.back > 0.05) { console.log('❌ il compagno arretra davanti al cross basso'); process.exit(2); }
console.log('✅ il compagno aspetta il cross basso dove sta e calcia');
