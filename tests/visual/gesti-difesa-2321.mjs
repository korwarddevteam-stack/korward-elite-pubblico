#!/usr/bin/env node
/* [giro 2321, PO-2548] GUARDIANO — UN GESTO PER OGNI INTERVENTO DIFENSIVO DELL'EROE.
   Collaudo sulla 7.999.706 (5 partite vere, corpi accesi): «Contrasto pulito senza fallo», «Chiusura immediata», «Anticipo» e il duello
   perso montavano tutti allungo582, l'affondo seduto sulla gamba d'appoggio col busto a 20-30 cm da terra. Ora a intervento riuscito:
   contrasto -> contrasto582 (in piedi), chiusura -> chiusura582 (di traverso sulla linea), anticipo -> anticipo582 (passo lungo).
   Partite vere (film-1700): seme 1 scena 2 «Contrasto pulito senza fallo» riuscito · seme 2 scena 2 «Chiusura immediata» riuscita.
   Verde: in ogni scena l'eroe monta il gesto della sua scelta e mai allungo582, e le due scene hanno gesti diversi.
   Rosso CPM_ROSSO=1 (__CPM_NO_G2321): l'eroe torna ad allungo582 in tutte e due. ~3 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = 'window.__RH2321=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const a=AV.find(a=>a&&a.proc&&a.proc._isHero);if(!a||!a._gName||!a._gAct||!a._gAct.getClip)return "";return a._gAct.getClip().name||"";}catch(e){return ""}};';
const SCENE = [{ seme: 1, hl: 2, vuole: /^contrasto582/ }, { seme: 2, hl: 2, vuole: /^chiusura582/ }];
const esiti = [];
for (const s of SCENE) {
  const OUT = `out/gesti-difesa-2321-${s.seme}-${s.hl}${ROSSO ? '-rosso' : ''}`;
  const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: String(s.seme), CPM_HL: String(s.hl), CPM_OGNI: '3', CPM_LEGGI: '__RH2321', CPM_FLAGS: ROSSO ? '__CPM_NO_G2321' : '' } });
  if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA su seme ' + s.seme); process.exit(2); }
  const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
  const clip = [...new Set(I.filter(f => f.ph === 'hl_result' && f.v && f.v.__RH2321).map(f => f.v.__RH2321))];
  esiti.push({ s, clip });
  console.log(`${ROSSO ? '[rosso]' : '[verde]'} seme ${s.seme} scena ${s.hl}: gesti dell'eroe ${clip.join(', ') || 'nessuno'}`);
}
if (esiti.some(e => !e.clip.length)) { console.log('❌ NON GIUDICATO: un eroe senza gesto'); process.exit(2); }
const allungo = esiti.filter(e => e.clip.some(c => /^allungo582/.test(c))).length;
if (ROSSO) { if (allungo === esiti.length) { console.log('✅ prova del rosso riuscita: senza la correzione ogni intervento e\' lo stesso affondo'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
const giusti = esiti.filter(e => e.clip.some(c => e.s.vuole.test(c)) && !e.clip.some(c => /^allungo582/.test(c))).length;
if (allungo || giusti !== esiti.length) { console.log('❌ l\'eroe non fa il gesto del suo intervento'); process.exit(2); }
console.log('✅ ogni intervento ha il suo gesto, e nessuno e\' l\'affondo a terra');
