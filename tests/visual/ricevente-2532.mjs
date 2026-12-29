#!/usr/bin/env node
/* [giro 2532, PO-2759] GUARDIANO — IL FILTRANTE VA AL COMPAGNO NOMINATO.
   Segnalazione del thread degli highlights (7.999.713): «Filtrante per SPENCER» ma riceve e tira OLIVARES (seme 157 h2), «Filtrante per
   RUSSELL» ma riceve HOWARD (seme 154 h3). Causa: il copione del build-up dava al ricevente nominato dal motore una corsa di sostegno
   dietro l'eroe, e al passaggio il ramo del 3D lo scartava perche' dietro la palla. Misura (film-1700, partita vera, esito fallito,
   politica dribble): testimone B4 (__CPM_B4REC) del ramo del passaggio — ricevente del motore usato o scartato, e chi riceve al lancio.
   Verde: in entrambe le scene il nominato e' usato e chi riceve al lancio e' lui. Rosso CPM_ROSSO=1 (__CPM_NO_G2532 e __CPM_NO_B4RIC): almeno una scena
   torna a servire un altro. Circa un minuto a braccio.
   [giro 3680] nel rosso si spegne anche la scelta del motore (B4RIC): il solo 2532 spento non cambia piu' il ricevente (18 partite vere, 40 passaggi, nessuno a un altro
   compagno), perche' le regole nate dopo lo proteggono. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const SCENE = [['157', '2'], ['154', '3']];
let buone = 0, giudicate = 0;
for (const [s, h] of SCENE) {
  const OUT = `out/ricevente-2532-${s}${ROSSO ? '-rosso' : ''}`;
  fs.rmSync(OUT, { recursive: true, force: true });
  const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_SEME: s, CPM_NOME: s, CPM_HL: h, CPM_ESITO: 'fail', CPM_POLITICA: 'dribble', CPM_W: '384', CPM_H: '758', CPM_OGNI: '8', CPM_LEGGI: '__CPM_B4RIC,__CPM_B4', CPM_FLAGS: '__CPM_CONTA2178=0,__CPM_B4REC=1' + (ROSSO ? ',__CPM_NO_G2532,__CPM_NO_B4RIC' : '') } });
  if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log(`❌ SONDA FALLITA seme ${s}`); process.exit(2); }
  const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
  const v = (I[I.length - 1] || {}).v || {};
  const W = v.__CPM_B4RIC || {}, B = v.__CPM_B4 || {};
  const L = Object.values(B).map(e => e && e.lancio).filter(x => x && x.brain != null);
  if (!L.length) { console.log(`[seme ${s} h${h}] nessun passaggio col ricevente del motore: non giudicata`); continue; }
  giudicate++;
  const ok = (W.usato | 0) > 0 && !(W.scartato | 0) && L.every(x => x.idx === x.brain);
  if (ok) buone++;
  console.log(`${ROSSO ? '[rosso]' : '[verde]'} seme ${s} h${h}: usato ${W.usato | 0} · scartato ${W.scartato | 0} · al lancio ${L.map(x => `${x.idx} (motore ${x.brain})`).join(', ')} ${ok ? 'buona' : '—'}`);
}
if (giudicate < SCENE.length) { console.log(`❌ NON GIUDICATO: ${giudicate}/${SCENE.length} scene`); process.exit(2); }
if (ROSSO) { if (buone < giudicate) { console.log('✅ prova del rosso riuscita: senza la correzione il filtrante va a un altro'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (buone < giudicate) { console.log(`❌ il filtrante va ancora a un altro compagno (${buone}/${giudicate})`); process.exit(2); }
console.log('✅ il filtrante va al compagno nominato');
