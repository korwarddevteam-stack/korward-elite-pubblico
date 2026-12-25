#!/usr/bin/env node
/* [giro 2432, PO-2659] GUARDIANO — OGNI COMPITO HA IL SUO GESTO.
   Dopo il giro 2428 i vicini del pallone vanno al loro posto nell'esito, ma tutti con la stessa corsa: nessun corpo senza palla faceva un
   gesto. Ora chi si offre di lato chiama palla (chiamata582) e chi chiude fa il pressing (pressing582). Partite vere (film-1700, corpi
   accesi): seme 4 scena 3 e seme 3 scena 3. Verde: in ogni scena, nell'esito, almeno un compagno o avversario (non eroe, non portiere)
   chiama palla e almeno uno fa il pressing. Rosso CPM_ROSSO=1 (__CPM_NO_G2432): nessuno chiama palla (il pressing c'e' anche da altri canali). ~4 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = 'window.__RC2432=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const o=[];for(const a of AV){if(!a||!a.proc||a.proc._isHero||a._isGk||!a._gName||!a._gAct||!a._gAct.getClip)continue;const n=a._gAct.getClip().name||"";if(/^(chiamata|pressing)582/.test(n))o.push(n.slice(0,9));}return o;}catch(e){return []}};';
let ok = true;
for (const [seme, hl] of [[4, 3], [3, 3]]) {
  const OUT = `out/compiti-2432-${seme}${ROSSO ? '-rosso' : ''}`;
  const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: String(seme), CPM_HL: String(hl), CPM_OGNI: '2', CPM_LEGGI: '__RC2432', CPM_FLAGS: ROSSO ? '__CPM_NO_G2432' : '' } });
  if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA su seme ' + seme); process.exit(2); }
  const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).filter(f => f.ph === 'hl_result');
  if (I.length < 20) { console.log(`❌ NON GIUDICATO: seme ${seme}, ${I.length} fotogrammi d'esito`); process.exit(2); }
  const v = I.flatMap(f => (f.v && f.v.__RC2432) || []);
  const c = v.filter(x => x === 'chiamata5').length, p = v.filter(x => x === 'pressing5').length;
  console.log(`${ROSSO ? '[rosso]' : '[verde]'} seme ${seme} scena ${hl}: ${I.length} fotogrammi d'esito · chiama palla ${c} · pressing ${p}`);
  ok = ok && (ROSSO ? c === 0 : (c > 0 && p > 0)); /* il pressing esiste anche fuori da questo giro (misurato: 8 fotogrammi nel rosso del seme 3): il rosso giudica la chiamata */
}
if (ROSSO) { if (ok) { console.log('✅ prova del rosso riuscita: senza la correzione nessuno chiama palla'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (!ok) { console.log('❌ un compito senza gesto'); process.exit(2); }
console.log('✅ chi si offre chiama palla e chi chiude fa il pressing');
