#!/usr/bin/env node
/* [giro 2144, PO-2371] GUARDIANO — CHI ASPETTA IL CROSS BASSO NON SCAPPA DAL PALLONE.
   Visto in partita vera (film-1700, seme 6, scena 1 «Cross a rientrare»): il pallone arriva sul piede del compagno a 0,8 u e continua a
   venirgli incontro; il suo punto (1,6 u dietro il pallone) gli finisce alle spalle e lui scivolava all'indietro di 0,6 u in 4 fotogrammi
   (4,5 u/s) prima che il calcio lo fermasse in un fotogramma. Ora col pallone entro 2,4 u non arretra.
   Testimone __CPM_G2144 {n: fotogrammi col pallone vicino e il punto alle spalle, back: arretramento vero in u}.
   Verde: n >= 1 e back <= 0,05. Rosso CPM_ROSSO=1 (__CPM_NO_G2144): back >= 0,3. ~1 minuto a braccio.
   [27/12] Dal giro 2708 il pallone va giocato al volo: provate 33 azioni di cross, l'uomo non aspetta piu' col pallone vicino in nessuna.
   La regola resta come rete di sicurezza e si prova da sola: otto cross forzati di fila (gi102 azione 0 e' il caso; dipende da dove i corpi arrivano dalle scene prima) con le regole venute prima e dopo spente in
   ENTRAMBI i bracci (1892, 2140, 2708, 2969). Misurato nel rosso: 0,41 u all'indietro in un fotogramma. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/cross-basso-2144' + (ROSSO ? '-rosso' : '');
const INIT = "(function(){window.__AC=[];let l='';function s(){requestAnimationFrame(s);try{const w=window.__CPM_G2144;if(!w)return;const k=w.n+' '+w.back;if(k!==l){l=k;window.__AC.push({n:w.n,back:w.back})}}catch(e){}}requestAnimationFrame(s)})()";
fs.rmSync(OUT + '/array.json', { force: true });
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_ARRAY: '__AC', CPM_GI: '16,17,42,46,50,84,91,102', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '3.6', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_DSF: '0.3', CPM_FLAGS: '__CPM_NO_G1892,__CPM_NO_G2140,__CPM_NO_G2708,__CPM_NO_G2969' + (ROSSO ? ',__CPM_NO_G2144' : '') } });
if (r.status !== 0 || !fs.existsSync(OUT + '/array.json')) { console.log('❌ SONDA FALLITA', r.status); process.exit(2); }
const W = JSON.parse(fs.readFileSync(OUT + '/array.json', 'utf8')).pop() || null;
console.log((ROSSO ? '[rosso] ' : '[verde] ') + (W ? `fotogrammi col pallone vicino ${W.n} · arretramento ${W.back} u` : 'testimone vuoto'));
if (!W || !W.n) { console.log('❌ NON GIUDICATO: il compagno non ha aspettato un cross basso'); process.exit(2); }
if (ROSSO) { if (W.back >= 0.3) { console.log('✅ prova del rosso riuscita: senza la correzione il compagno arretra'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (W.back > 0.05) { console.log('❌ il compagno arretra davanti al cross basso'); process.exit(2); }
console.log('✅ il compagno aspetta il cross basso dove sta e calcia');
