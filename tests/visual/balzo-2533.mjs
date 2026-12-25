#!/usr/bin/env node
/* [giro 2533, PO-2760] GUARDIANO — DOPO LA FINTA L'EROE NON TORNA INDIETRO.
   Censimento del 25/12 (semi nuovi): seme 241 highlight 2 «Finta e cambio di passo» riuscita, esito chance: il blocco 7.999.92 (chi riparte
   col pallone) prendeva il punto di partenza all'elezione, il corpo intanto avanzava col suo driver per 0,3 s, e la prima scrittura lo
   riportava indietro di 2,4 u in un fotogramma. Misura (film-1700, partita vera, politica dribble): trappola sul setter della x dell'eroe,
   salti all'indietro fra 0,8 e 6 u in un fotogramma durante hl_result (oltre i 6 u e' uno stacco di scena). Verde: nessuno. Rosso
   CPM_ROSSO=1 (__CPM_NO_G2533): almeno uno. ~2 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = "window.__B2533=[];window.__B2533N=0;(function w(){try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const a=AV.find(a=>a&&a.proc&&a.proc._isHero);if(a&&!a.proc.position._t2533){const p=a.proc.position;let x=p.x;p._t2533=1;Object.defineProperty(p,'x',{get(){return x},set(v){const ph=window.__CPM_PHASE?window.__CPM_PHASE():'';if(ph==='hl_result'){window.__B2533N++;const d=x-v;if(d>0.8&&d<6&&window.__B2533.length<20)window.__B2533.push([+x.toFixed(2),+v.toFixed(2)]);}x=v;},configurable:true});}}catch(e){}setTimeout(w,300);})();";
const OUT = `out/balzo-2533${ROSSO ? '-rosso' : ''}`;
fs.rmSync(OUT, { recursive: true, force: true });
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: '241', CPM_NOME: '241', CPM_HL: '2', CPM_POLITICA: 'dribble', CPM_W: '384', CPM_H: '758', CPM_OGNI: '6', CPM_LEGGI: '__B2533,__B2533N', CPM_FLAGS: '__CPM_CONTA2178=0' + (ROSSO ? ',__CPM_NO_G2533' : '') } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
const v = (I[I.length - 1] || {}).v || {};
const B = v.__B2533 || [], N = v.__B2533N | 0;
if (N < 30) { console.log(`❌ NON GIUDICATO: ${N} scritture dell'eroe in hl_result`); process.exit(2); }
console.log(`${ROSSO ? '[rosso]' : '[verde]'} scritture dell'eroe nell'esito ${N} · salti all'indietro ${B.length} ${B.map(b => b.join('→')).join(' ')}`);
if (ROSSO) { if (B.length) { console.log('✅ prova del rosso riuscita: senza la correzione l\'eroe torna indietro dopo la finta'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (B.length) { console.log('❌ dopo la finta l\'eroe torna ancora indietro'); process.exit(2); }
console.log('✅ dopo la finta l\'eroe riparte da dove e\'');
