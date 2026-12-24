#!/usr/bin/env node
/* [giro 2141, PO-2368] GUARDIANO — IL COMPAGNO CHE SBAGLIA LA CONCLUSIONE NON RESTA IMPALATO.
   Visto in partite vere (film-1700, politica «assist», notte): seme 223 highlight 2 «Filtrante» tiro del compagno parato, seme 221
   highlight 1 «Uno-due» tiro del compagno fuori. Finito il calcio il compagno restava fermo nella posa di riposo per 2-3 s mentre il
   pallone rotolava via. Ora fa il disappunto (lo stesso gesto dell'eroe, mani alla testa) 0,3 s dopo il suo gesto di conclusione.
   Per highlight: fotogrammi dell'esito (uno ogni 4, 132 ms) in cui un corpo di movimento che non e' l'eroe ha montato il disappunto con
   peso > 0,5; verde >= 4 in ogni highlight. Rosso CPM_ROSSO=1 (__CPM_NO_G2141): nessun highlight lo mostra. ~4 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, BASE = process.env.CPM_OUT || 'out/compagno-sbaglia-2141' + (ROSSO ? '-rosso' : '');
const LISTA = (process.env.CPM_LISTA || '223:2,221:1').split(',');
const INIT = `window.__G2141=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const r=[];for(const a of AV){if(!a||!a.proc||a.proc._isHero||a._isGk||!a._gAct)continue;const c=a._gAct.getClip?a._gAct.getClip().name:'';if(/disappunt/i.test(c))r.push(+(+a._gw||0).toFixed(2));}return r;}catch(e){return ['err'];}};`;
const esiti = [];
for (const v of LISTA) { const [seme, hl] = v.split(':'), OUT = BASE + '/' + seme + '-' + hl;
  const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_SEME: seme, CPM_HL: hl, CPM_OGNI: '4', CPM_POLITICA: 'assist', CPM_TOD: 'night', CPM_INIT: INIT, CPM_LEGGI: '__G2141', CPM_FLAGS: ROSSO ? '__CPM_NO_G2141' : '' } });
  if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA su ' + v); process.exit(2); }
  const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
  const fr = I.filter(x => x.ph === 'hl_result' && x.v && Array.isArray(x.v.__G2141));
  const si = fr.filter(x => x.v.__G2141.some(w => +w > 0.5)).length;
  esiti.push({ v, fr: fr.length, si, ok: si >= 4 }); }
console.log((ROSSO ? '[rosso] ' : '[verde] ') + esiti.map(e => `seme ${e.v}: disappunto del compagno in ${e.si} fotogrammi su ${e.fr} ${e.ok ? 'ok' : 'NO'}`).join(' · '));
if (esiti.some(e => e.fr < 10)) { console.log('❌ NON GIUDICATO: esito troppo corto'); process.exit(2); }
if (ROSSO) { if (esiti.every(e => !e.ok)) { console.log('✅ prova del rosso riuscita: senza la correzione il compagno resta fermo'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (esiti.some(e => !e.ok)) { console.log('❌ il compagno che sbaglia resta fermo'); process.exit(2); }
console.log('✅ il compagno che sbaglia la conclusione reagisce');
