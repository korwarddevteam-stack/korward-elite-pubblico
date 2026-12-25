#!/usr/bin/env node
/* [giro 2320, PO-2547] GUARDIANO — IL COMPAGNO ARRIVA SUL PASSAGGIO COL PALLONE, NON PRIMA.
   Partita vera (film-1700, seme 88, nome 88, scena 3, __CPM_CONTA2178=0; segnalato dal thread che rivede i movimenti): sul passaggio a
   scavalcare dell'eroe (volo ~1,9 s) il ricevente arrivava sul suo punto col pallone ancora a 9 u e restava fermo davanti al portiere (0,7 s col pallone ancora in volo, poi la ricezione).
   Ora la corsa si dosa sul tempo di volo che resta (src/12, driver del ricevente, testimone __CPM_G2320).
   Misura: il corpo che poi monta `receive`; dal primo fotogramma di hl_result alla ricezione, la piu' lunga striscia di fotogrammi da fermo
   (meno di 0,02 u fra due campioni consecutivi) col pallone ancora a piu' di 1 u da lui. Verde <= 0,3 s (misurato 0). Rosso CPM_ROSSO=1
   (__CPM_NO_G2320) >= 0,6 s (misurato 0,69; con l'attesa dopo l'arrivo del pallone, che qui non si conta, era 1,3 s). ~1,5 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/arriva-col-pallone-2320' + (ROSSO ? '-rosso' : '');
const INIT = 'window.__RA2320=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const r=[];AV.forEach((a,i)=>{if(!a||!a.proc||a.proc._isHero||a._isGk)return;const p=a.proc.position;r.push([i,+p.x.toFixed(3),+p.z.toFixed(3),a._gName&&a._gAct&&a._gAct.getClip?a._gAct.getClip().name:""]);});return r;}catch(e){return null}};';
const OGNI = 3, DT = 0.033 * OGNI;
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: '88', CPM_NOME: '88', CPM_HL: '3', CPM_OGNI: String(OGNI), CPM_LEGGI: '__RA2320,__CPM_BALL', CPM_FLAGS: '__CPM_CONTA2178=0' + (ROSSO ? ',__CPM_NO_G2320' : '') } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).filter(f => f.ph === 'hl_result' && f.v && f.v.__RA2320 && f.v.__CPM_BALL);
let chi = null, fR = -1;
for (let k = 0; k < I.length && chi == null; k++) for (const x of I[k].v.__RA2320) if (/receive/.test(x[3])) { chi = x[0]; fR = k; break; }
if (chi == null) { console.log('❌ NON GIUDICATO: nessun compagno riceve il passaggio'); process.exit(2); }
let striscia = 0, max = 0, prev = null;
for (let k = 0; k <= fR; k++) { const a = I[k].v.__RA2320.find(x => x[0] === chi), B = I[k].v.__CPM_BALL; if (!a) { prev = null; continue; }
  const bx = B.x - 50, bz = (B.y - 50) * 0.68, lontano = Math.hypot(a[1] - bx, a[2] - bz) > 1;
  if (prev && lontano && Math.hypot(a[1] - prev[1], a[2] - prev[2]) < 0.02) { striscia++; max = Math.max(max, striscia); } else striscia = 0; prev = a; }
const sec = +(max * DT).toFixed(2);
console.log((ROSSO ? '[rosso] ' : '[verde] ') + `ricevente corpo ${chi} · fermo ad aspettare il pallone al massimo ${sec} s`);
if (ROSSO) { if (sec >= 0.6) { console.log('✅ prova del rosso riuscita: senza la correzione il compagno aspetta fermo'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (sec > 0.3) { console.log('❌ il compagno arriva troppo presto e aspetta fermo'); process.exit(2); }
console.log('✅ il compagno arriva col pallone');
