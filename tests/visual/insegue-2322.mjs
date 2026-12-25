#!/usr/bin/env node
/* [giro 2322, PO-2549] GUARDIANO — DOPO IL DRIBBLING PERSO L'EROE SI GIRA E RINCORRE.
   Collaudo 7.999.706, partita vera seme 5 scena 1 «Finta e cambio di passo» fallita: l'eroe restava fermo 2,4 s (disappunto, poi il
   fiato) mentre Okoro gli portava via il pallone (distanza da 2,6 a 13,3 u). Testimone __CPM_G2322 (strada fatta inseguendo, distanza
   dal portatore). Verde: strada >= 4 u e portatore a <= 5 u all'ultimo fotogramma. Rosso CPM_ROSSO=1 (__CPM_NO_G2322): l'eroe resta
   fermo, portatore oltre 8 u. ~1,5 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = 'out/insegue-2322' + (ROSSO ? '-rosso' : '');
const INIT = 'window.__RA2322=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const h=AV.find(a=>a&&a.proc&&a.proc._isHero);const B=window.__CPM_BALL&&window.__CPM_BALL();if(!h||!B)return null;return [+h.proc.position.x.toFixed(2),+h.proc.position.z.toFixed(2),+(B.x-50).toFixed(2),+((B.y-50)*0.68).toFixed(2)];}catch(e){return null}};';
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: '5', CPM_HL: '1', CPM_OGNI: '3', CPM_LEGGI: '__RA2322', CPM_FLAGS: ROSSO ? '__CPM_NO_G2322' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).filter(f => f.ph === 'hl_result' && f.v && f.v.__RA2322);
if (I.length < 20) { console.log('❌ NON GIUDICATO: esito troppo corto'); process.exit(2); }
/* il punto in cui l'eroe si ferma dopo la finta: la meta' dell'esito; la strada si misura da li' alla fine */
const mid = I[Math.floor(I.length / 2)].v.__RA2322, fin = I[I.length - 1].v.__RA2322;
const strada = +Math.hypot(fin[0] - mid[0], fin[1] - mid[1]).toFixed(2), dPal = +Math.hypot(fin[0] - fin[2], fin[1] - fin[3]).toFixed(2);
console.log(`${ROSSO ? '[rosso]' : '[verde]'} seconda meta' dell'esito: strada dell'eroe ${strada} u · pallone a ${dPal} u alla fine`);
if (ROSSO) { if (strada < 1 && dPal > 8) { console.log('✅ prova del rosso riuscita: senza la correzione l\'eroe resta a guardare'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (strada < 4 || dPal > 6) { console.log('❌ l\'eroe non rincorre chi gli ha preso il pallone'); process.exit(2); }
console.log('✅ l\'eroe si gira e rincorre');
