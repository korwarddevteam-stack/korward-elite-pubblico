#!/usr/bin/env node
/* [giro 2379, PO-2606] GUARDIANO — IL CONTRASTO DELL'EROE SI SCEGLIE DA COME ARRIVA, NON E' SEMPRE L'AFFONDO BASSO.
   Rapporto dei movimenti 7.999.712 (foto 41): seme 32 scena 1 «Contrasto pulito senza fallo», perso, montava allungo582 (l'affondo
   seduto) con la gamba destra, mentre pallone e avversario stanno alla sinistra dell'eroe. Ora a intervento perso col pallone vicino il
   contrasto resta in piedi col corpo e la gamba e' quella dal lato del pallone; chi arriva di corsa va spalla a spalla; il resto e'
   l'allungo corto. I tempi non cambiano: la famiglia del gesto (_gName) resta quella chiesta.
   Partite vere (film-1700, politica «shot»): seme 32 scena 1 com'e' (contrasto582 specchiato), poi la stessa scena con la posa forzata
   dal banco (__CPM_FORZA2379, solo ?cpmtest=1) su spalla e corto, per provare che le due pose nuove si montano.
   Verde: nessun allungo582, ogni scena monta il gesto atteso e _gName resta «allungo».
   Rosso CPM_ROSSO=1 (__CPM_NO_G2379): seme 32 scena 1 torna ad allungo582. ~4 minuti il verde, ~1 il rosso. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = 'window.__RH2379=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const a=AV.find(a=>a&&a.proc&&a.proc._isHero);if(!a||!a._gName||!a._gAct||!a._gAct.getClip)return "";return (a._gAct.getClip().name||"")+"|"+a._gName;}catch(e){return ""}};';
const SCENE = ROSSO ? [{ forza: '', vuole: /^allungo582/ }]
  : [{ forza: '', vuole: /^contrasto582~m$/ }, { forza: 'spalla', vuole: /^spalla582~m$/ }, { forza: 'corto', vuole: /^corto582~m$/ }];
const esiti = [];
for (const s of SCENE) {
  const OUT = `out/contrasti-2379-${s.forza || 'vera'}${ROSSO ? '-rosso' : ''}`;
  const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_POLITICA: 'shot', CPM_INIT: INIT + (s.forza ? `window.__CPM_FORZA2379='${s.forza}';` : ''), CPM_SEME: '32', CPM_HL: '1', CPM_OGNI: '3', CPM_LEGGI: '__RH2379', CPM_FLAGS: ROSSO ? '__CPM_NO_G2379' : '' } });
  if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA (' + (s.forza || 'vera') + ')'); process.exit(2); }
  const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
  const v = [...new Set(I.filter(f => f.ph === 'hl_result' && f.v && f.v.__RH2379).map(f => f.v.__RH2379))];
  const clip = [...new Set(v.map(x => x.split('|')[0]))], fam = [...new Set(v.map(x => x.split('|')[1]))];
  esiti.push({ s, clip, fam });
  console.log(`${ROSSO ? '[rosso]' : '[verde]'} seme 32 scena 1 ${s.forza ? 'forzata ' + s.forza : 'com\'e\''}: gesti dell'eroe ${clip.join(', ') || 'nessuno'} · famiglia ${fam.join(', ')}`);
}
if (esiti.some(e => !e.clip.length)) { console.log('❌ NON GIUDICATO: un eroe senza gesto'); process.exit(2); }
const buoni = esiti.filter(e => e.clip.some(c => e.s.vuole.test(c))).length;
if (ROSSO) { if (buoni === esiti.length) { console.log('✅ prova del rosso riuscita: senza la correzione il contrasto perso e\' di nuovo l\'affondo basso'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
const allungo = esiti.filter(e => e.clip.some(c => /^allungo582/.test(c))).length;
const tempi = esiti.every(e => e.fam[0] === 'allungo' && e.fam.slice(1).every(f => /^(miss|sconforto577|fiato577)$/.test(f)));/* dopo l'intervento perso l'eroe mostra il disappunto: e' un altro gesto, non un cambio di famiglia */
if (allungo || buoni !== esiti.length || !tempi) { console.log(`❌ gesti attesi ${buoni}/${esiti.length} · affondi bassi ${allungo} · famiglia invariata ${tempi}`); process.exit(2); }
console.log('✅ contrasto perso in piedi col piede dal lato del pallone, spalla e allungo corto si montano, tempi invariati');
