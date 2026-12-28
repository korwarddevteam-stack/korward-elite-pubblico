#!/usr/bin/env node
/* [giro 2319, PO-2546] GUARDIANO — I GESTI D'AZIONE DEL MOTORE NON PARTONO PRIMA DELLA SCENA.
   Partita vera (film-1700, politica pass, seme e nome 23, scena 2; fino al 27/12 seme 5, dove il caso non capita piu'): il motore della partita consegna gli eventi della scena gia' durante
   la scelta, e BRAIN_GESTI montava subito il calcio del compagno e la scivolata del difensore col pallone a 15 u; poi la scena li
   rigiocava al loro momento (ricezione, calcio, muro dai fotogrammi 156-174). Ora in lettura i gesti d'azione li suona solo la scena.
   Verde: nei primi 18 fotogrammi di hl_result nessun corpo di movimento non eroe monta calcio/passaggio/intervento/ricezione, e poi il
   calcio del compagno c'e'. Rosso CPM_ROSSO=1 (__CPM_NO_G2319): il gesto anticipato c'e'. ~1,5 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/anticipo-2319' + (ROSSO ? '-rosso' : '');
const INIT = 'window.__RA2319=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const r=[];AV.forEach((a,i)=>{if(!a||!a.proc||a.proc._isHero||a._isGk)return;if(a._gName)r.push([i,a._gAct&&a._gAct.getClip?a._gAct.getClip().name:""]);});return r;}catch(e){return null}};';
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_POLITICA: 'pass', CPM_SEME: '23', CPM_NOME: '23', CPM_HL: '2', CPM_OGNI: '3', CPM_LEGGI: '__RA2319', CPM_FLAGS: '__CPM_CONTA2178=0' + (ROSSO ? ',__CPM_NO_G2319' : '') } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
const AZ = /kick|pass|tackle|receive|corto|lungo|cross/i;
let f0 = null; const presto = new Set(), dopo = new Set();
for (const f of I) { if (f.ph !== 'hl_result') continue; const n = parseInt(f.f, 10); if (f0 == null) f0 = n; const R = (f.v && f.v.__RA2319) || [];
  for (const x of R) if (AZ.test(x[1])) (n - f0 < 18 ? presto : dopo).add(x[1]); }
console.log((ROSSO ? '[rosso] ' : '[verde] ') + `hl_result dal fotogramma ${f0} · gesti d'azione in anticipo: ${[...presto].join(', ') || 'nessuno'} · dopo: ${[...dopo].join(', ') || 'nessuno'}`);
if (f0 == null || !dopo.size) { console.log('❌ NON GIUDICATO: la scena non ha gesti d\'azione dei compagni o degli avversari'); process.exit(2); }
if (ROSSO) { if (presto.size) { console.log('✅ prova del rosso riuscita: senza la correzione il gesto parte prima della scena'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (presto.size) { console.log('❌ un gesto d\'azione parte prima della scena'); process.exit(2); }
console.log('✅ i gesti d\'azione partono al loro momento nella scena');
