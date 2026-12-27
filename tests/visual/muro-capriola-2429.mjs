#!/usr/bin/env node
/* [giro 2429, PO-2656] GUARDIANO — IL MURO NON FA LA CAPRIOLA.
   Partita vera (film-1700, seme 1, scena 1, __CPM_FORCE_KIND=blocked): il difensore che mura il tiro (canale del muro, src/12) suonava
   mx-soccer-tackle, che dopo la scivolata cade all'indietro con una gamba e un braccio al cielo (una capriola sul posto) e resta disteso
   sulla schiena. Ora sul muro si pesca la scivolata che finisce di fianco (mx-soccer-tackle-2; src/12 _scegliGesto23, testimone __CPM_G2429).
   Misura: la clip di contrasto montata da un corpo non eroe e non portiere nell'esito. Verde: mx-soccer-tackle-2 e mai mx-soccer-tackle.
   Rosso CPM_ROSSO=1 (__CPM_NO_G2429): torna mx-soccer-tackle. ~1,5 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/muro-capriola-2429' + (ROSSO ? '-rosso' : '');
const INIT = 'window.__RZ2429=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const r=[];AV.forEach((a,i)=>{if(!a||!a.proc||a.proc._isHero||a._isGk)return;r.push([i,a._gName&&a._gAct&&a._gAct.getClip?a._gAct.getClip().name:""]);});return r;}catch(e){return null}};';
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: '1', CPM_HL: '1', CPM_OGNI: '3', CPM_LEGGI: '__RZ2429,__CPM_G2429', CPM_FLAGS: '__CPM_FORCE_KIND=blocked' + (ROSSO ? ',__CPM_NO_G2429' : '') } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).filter(f => f.ph === 'hl_result' && f.v && f.v.__RZ2429);
const clip = new Set();
for (const f of I) for (const [, c] of f.v.__RZ2429) if (/tackle/.test(c)) clip.add(c);
const L = [...clip];
console.log((ROSSO ? '[rosso] ' : '[verde] ') + `scivolate nell'esito: ${L.join(', ') || 'nessuna'}`);
if (!L.length) { console.log('❌ NON GIUDICATO: nessun difensore mura il tiro'); process.exit(2); }
/* il sorteggio puo' pescare la clip giusta anche senza la correzione: fa fede il mazzo da cui pesca il muro (testimone __CPM_G2429) */
const mazzo = [...new Set(I.flatMap(f => (f.v.__CPM_G2429 || []).flatMap(x => x.pool || [])))];
console.log(`  mazzo del muro: ${mazzo.join(', ') || 'nessuno'}`);
if (!mazzo.length) { console.log('❌ NON GIUDICATO: il muro non ha pescato'); process.exit(2); }
const capriola = L.includes('mx-soccer-tackle') || mazzo.includes('mx-soccer-tackle');
if (ROSSO) { if (capriola) { console.log('✅ prova del rosso riuscita: senza la correzione il muro fa la capriola'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (capriola || !L.includes('mx-soccer-tackle-2')) { console.log('❌ il muro fa ancora la scivolata che cade all\'indietro'); process.exit(2); }
console.log('✅ il muro si butta di fianco, niente capriola');
