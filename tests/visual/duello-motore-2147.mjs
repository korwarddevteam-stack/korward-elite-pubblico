#!/usr/bin/env node
/* [giro 2147, PO-2374] GUARDIANO — NEL DUELLO PERSO DALL'EROE IL DIFENSORE INTERVIENE UNA VOLTA, AL CONTATTO, E IN PIEDI.
   Partita vera (film-1700, seme e nome 11, scena 1, fino al 27/12 seme 5; frase «legge il cambio di passo e ti porta via il pallone»): il motore
   della partita consegna l'evento `contrasto` gia' mentre il giocatore sceglie, e BRAIN_GESTI montava la scivolata (mx-soccer-tackle) 1,2 s
   prima del contatto; poi il canale della scena suonava un secondo intervento. Ora il gesto lo suona solo il canale della scena (giro 2146).
   Verde: i corpi non eroe montano contrasto582 una volta sola e nessuna clip di scivolata. Rosso CPM_ROSSO=1 (__CPM_NO_G2147): la scivolata
   c'e', o l'intervento e' doppio (oggi il gesto anticipato del motore e' anche lui un contrasto in piedi). ~1,5 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/duello-motore-2147' + (ROSSO ? '-rosso' : '');
const INIT = 'window.__RA2147=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const r=[];AV.forEach((a,i)=>{if(!a||!a.proc||a.proc._isHero)return;if(a._gName)r.push([i,a._gName,a._gAct&&a._gAct.getClip?a._gAct.getClip().name:""]);});return r;}catch(e){return null}};';
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_POLITICA: 'dribble', CPM_ESITO: 'fail', CPM_SEME: '11', CPM_NOME: '11', CPM_HL: '1', CPM_OGNI: '1', CPM_LEGGI: '__RA2147', CPM_FLAGS: '__CPM_CONTA2178=0' + (ROSSO ? ',__CPM_NO_G2147' : '') } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
const vivi = new Map(); const montaggi = []; let letti = 0;
for (const f of I) { const R = f.v && f.v.__RA2147; if (!R) continue; letti++; const ora = new Map(R.map(x => [x[0], x[2]]));
  for (const [i, c] of ora) if (vivi.get(i) !== c) montaggi.push(c); vivi.clear(); for (const [i, c] of ora) vivi.set(i, c); }
const sciv = montaggi.filter(c => /tackle/i.test(c)), co = montaggi.filter(c => c === 'contrasto582');
console.log((ROSSO ? '[rosso] ' : '[verde] ') + `fotogrammi letti ${letti} · gesti montati sui corpi non eroe: ${montaggi.join(', ') || 'nessuno'}`);
if (!letti || !montaggi.length) { console.log('❌ NON GIUDICATO: nessun intervento del difensore'); process.exit(2); }
if (ROSSO) { if (sciv.length || co.length > 1) { console.log('✅ prova del rosso riuscita: senza la correzione il difensore scivola o interviene due volte'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (sciv.length || co.length !== 1) { console.log('❌ il difensore scivola o interviene piu\' di una volta'); process.exit(2); }
console.log('✅ un solo contrasto in piedi, nessuna scivolata');
