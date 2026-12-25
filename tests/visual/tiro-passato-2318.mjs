#!/usr/bin/env node
/* [giro 2318, PO-2545] GUARDIANO — SUL TIRO CHE PASSA OLTRE IL DIFENSORE NON SI BUTTA IN SCIVOLATA NEL VUOTO.
   Partita vera (film-1700, seme 1, scena 1 «Conduci palla al piede e tira», gol): la reazione di reparto 7.519, al contatto del tiro, montava
   la scivolata (mx-soccer-tackle) sul difensore entro 9 u anche quando nessuno devia (giro 628): il pallone era gia' in rete e lui cadeva
   all'indietro a gambe alte. Ora, senza deviazione, allunga la gamba in piedi (contrasto582).
   Verde: nessuna scivolata sui corpi di movimento non eroe, almeno un contrasto582. Rosso CPM_ROSSO=1 (__CPM_NO_G2318): la scivolata c'e'.
   ~1,5 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/tiro-passato-2318' + (ROSSO ? '-rosso' : '');
const INIT = 'window.__RA2318=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const r=[];AV.forEach((a,i)=>{if(!a||!a.proc||a.proc._isHero||a._isGk)return;if(a._gName)r.push([i,a._gName,a._gAct&&a._gAct.getClip?a._gAct.getClip().name:""]);});return r;}catch(e){return null}};';
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: '1', CPM_HL: '1', CPM_OGNI: '3', CPM_LEGGI: '__RA2318', CPM_FLAGS: ROSSO ? '__CPM_NO_G2318' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
const vivi = new Map(); const montaggi = []; let letti = 0;
for (const f of I) { const R = f.v && f.v.__RA2318; if (!R) continue; letti++; const ora = new Map(R.map(x => [x[0], x[2]]));
  for (const [i, c] of ora) if (vivi.get(i) !== c) montaggi.push(c); vivi.clear(); for (const [i, c] of ora) vivi.set(i, c); }
const sciv = montaggi.filter(c => /tackle/i.test(c)), co = montaggi.filter(c => c === 'contrasto582');
console.log((ROSSO ? '[rosso] ' : '[verde] ') + `fotogrammi letti ${letti} · gesti montati sui corpi non eroe: ${montaggi.join(', ') || 'nessuno'}`);
if (!letti || !montaggi.length) { console.log('❌ NON GIUDICATO: nessuna reazione del difensore'); process.exit(2); }
if (ROSSO) { if (sciv.length) { console.log('✅ prova del rosso riuscita: senza la correzione il difensore scivola nel vuoto'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (sciv.length || !co.length) { console.log('❌ il difensore scivola nel vuoto'); process.exit(2); }
console.log('✅ il difensore allunga la gamba in piedi, nessuna scivolata');
