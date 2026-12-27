#!/usr/bin/env node
/* [giro 1892, PO-2119] GUARDIANO — SULL'ASSIST CON SECONDA CONSEGNA QUALCUNO TOCCA IL PALLONE PRIMA CHE ENTRI IN PORTA.
   Segnalato dal thread della camera (24/12): assist riuscito con seconda consegna (assist_recv -> cross_goal -> in_net, gi28, gi29) e il pallone
   entrava in porta senza che nessuno lo toccasse. MISURATO (testimone __CPM_G1892 al momento della conclusione): il terzo uomo d'emergenza era
   a 14,5 e 20,3 u dal pallone (attesa di riserva _cgLate): aveva due guide (la sua corsa e il suo posto di reparto) e avanzava a 0,7 u/s.
   Ora ha una guida sola, e' il compagno piu' vicino al punto di caduta, la consegna va dove lui arriva e, lontano dalla porta, lui la calcia.
   Verde: in ogni scena giudicata chi conclude sta entro 3,3 u dal pallone (almeno 2 scene).
   Rosso CPM_ROSSO=1 (__CPM_NO_G1892 + __CPM_NO_G2138 + __CPM_NO_G2710): almeno 2 scene oltre 5 u. ~5 minuti a braccio. */
/* [giro 3169] nei due bracci il 3169 e' spento: col giro acceso chi riceve porta avanti il pallone e tira lui, la seconda consegna resta per lo scarico sulla fascia e per chi non arriva */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO, OUT = process.env.CPM_OUT || 'out/consegna-1892' + (ROSSO ? '-rosso' : '');
const r = spawnSync(process.execPath, ['misura-1887.mjs'], { stdio: 'inherit', env: { ...process.env, CPM_OUT: OUT, CPM_LISTA: process.env.CPM_LISTA || '28:1,29:0', CPM_ESITO: 'success', CPM_OGNI: '0', CPM_SEC: '9', CPM_ARRAY: '__CPM_G1892', CPM_FLAGS: ROSSO ? '__CPM_NO_G3169,__CPM_NO_G1892,__CPM_NO_G2138,__CPM_NO_G2710' : '__CPM_NO_G3169' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/array.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const W = JSON.parse(fs.readFileSync(OUT + '/array.json', 'utf8')) || [];
const per = {}; for (const w of W) if (w && (w.run || w.tiro)/* il calcio puo' partire prima della riga di consegna: vale lo stesso */ && w.es !== 'chance' && w.d != null && per[w.k] == null) per[w.k] = w.d; /* la prima conclusione di ogni scena */
const v = Object.entries(per), vicini = v.filter(([, d]) => d <= 3.3).length, lontani = v.filter(([, d]) => d > 5).length;
console.log((ROSSO ? '[rosso] ' : '[verde] ') + 'uomo-pallone alla conclusione: ' + v.map(([k, d]) => `scena ${k}: ${d} u`).join(' · ') + ` → scene ${v.length}, entro 3,3 u ${vicini}, oltre 5 u ${lontani}`);
if (v.length < 2) { console.log('❌ NON GIUDICATO: meno di 2 scene con la consegna d\'emergenza'); process.exit(2); }
if (ROSSO) { if (lontani >= 2) { console.log('✅ prova del rosso riuscita: senza la correzione il pallone entra senza tocco'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (vicini < v.length) { console.log('❌ la seconda consegna si conclude senza nessuno sul pallone'); process.exit(2); }
console.log('✅ sulla seconda consegna qualcuno tocca il pallone');
