#!/usr/bin/env node
/* [giro 1893, PO-2120] GUARDIANO — NELLA COSTRUZIONE DELL'AZIONE IL COMPAGNO CHE PASSA CALCIA, E IL PIEDE ARRIVA AL PALLONE.
   MISURATO (misura-1887, banco 113:1, 18:2, 162:1, esito fail, tiro murato): nei beat pass/give/through/cross di un compagno il pallone
   gli partiva dai piedi senza nessun gesto (nessun corpo non eroe con un gesto nei fotogrammi del build-up).
   Ora chi passa monta la clip «pass», armata mezzo secondo prima e tenuta sulla fase del contatto (_p1893).
   Verde: in ogni scena un compagno monta «pass» e il suo piede passa a <= 0,5 u dal pallone mentre la clip e' montata (almeno 2 scene).
   Rosso CPM_ROSSO=1 (__CPM_NO_G1893): in almeno 2 scene nessun compagno monta «pass». ~4 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/passaggio-1893' + (ROSSO ? '-rosso' : '');
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: process.env.CPM_LISTA || '25:1,94:1,165:1'/* [giro 3680] su un passaggio FALLITO la costruzione non ha piu' passaggi del compagno (censimento: 0 su 96 azioni): si guardano azioni riuscite, triangolo (25) e scambio prima del cross (94, 165) */, CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '3', CPM_FLAGS: '__CPM_CONTA2178=0' + (ROSSO ? ',__CPM_NO_G1893' : '') } });
if (r.status !== 0 || !fs.existsSync(OUT + '/scene.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const S = JSON.parse(fs.readFileSync(OUT + '/scene.json', 'utf8')) || {};
const v = Object.entries(S).map(([k, fr]) => { let n = 0, pd = null; for (const x of fr || []) for (const m of (x && x.mate) || []) if (m.gn && m.gn.split('~')[0] === 'pass') { n++; if (m.pd != null) pd = pd == null ? m.pd : Math.min(pd, m.pd); } return [k, n, pd]; });
const buoni = v.filter(([, n, pd]) => n > 0 && pd != null && pd <= 0.5).length, senza = v.filter(([, n]) => n === 0).length;
console.log((ROSSO ? '[rosso] ' : '[verde] ') + v.map(([k, n, pd]) => `scena ${k}: ${n} fotogrammi «pass», piede-pallone min ${pd}`).join(' · ') + ` → scene ${v.length}, buone ${buoni}, senza gesto ${senza}`);
if (v.length < 2) { console.log('❌ NON GIUDICATO: meno di 2 scene'); process.exit(2); }
if (ROSSO) { if (senza >= 2) { console.log('✅ prova del rosso riuscita: senza la correzione il compagno passa senza calciare'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (buoni < v.length) { console.log('❌ un compagno passa senza calciare o col piede lontano dal pallone'); process.exit(2); }
console.log('✅ nella costruzione il compagno che passa calcia il pallone');
