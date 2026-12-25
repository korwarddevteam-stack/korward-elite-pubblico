#!/usr/bin/env node
/* [giro 2700, PO-2927] GUARDIANO — L'ANGOLO LO BATTE CHI LO BATTE NEL MOTORE.
   Partita vera seme 301 (nome «Prova 301») highlight 4: il motore dichiara l'angolo con crossatore SPENCER; nel 3D batteva il compagno
   piu' vicino alla bandierina, THORNTON. Misura (film-1700): chi calcia il volo d'origine nel 3D (testimone __CPM_BATT2700, nome della
   mesh che crossa) e se calcia davvero (__CPM_ORIG26 calcia). Verde: SPENCER e calcia. Rosso CPM_ROSSO=1 (__CPM_NO_G2700): un altro.
   ~2 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const OUT = `out/battitore-2700${ROSSO ? '-rosso' : ''}`;
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_SEME: '301', CPM_NOME: 'Prova 301', CPM_HL: '4', CPM_OGNI: '4', CPM_MAXF: '200', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__CPM_BATT2700,__CPM_ORIG26', CPM_FLAGS: '__CPM_BATT2700REC' + (ROSSO ? ',__CPM_NO_G2700' : '') } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || [];
const v = (I.length && I[I.length - 1].v) || {};
const b = v.__CPM_BATT2700, o = (v.__CPM_ORIG26 || []).filter(x => x && x.kind === 'angolo').pop();
if (!b || !o) { console.log(`❌ NON GIUDICATO: ${b ? '' : 'battitore non registrato '}${o ? '' : 'angolo d\'origine non visto'}`); process.exit(2); }
console.log(`${ROSSO ? '[rosso]' : '[verde]'} angolo battuto nel 3D da ${b.nm} (a ${b.d} u dal pallone), calcia ${o.calcia}`);
if (ROSSO) { if (b.nm !== 'SPENCER') { console.log('✅ prova del rosso riuscita: senza la correzione batte il piu\' vicino alla bandierina'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (b.nm !== 'SPENCER' || !o.calcia) { console.log('❌ l\'angolo non lo batte il crossatore del motore'); process.exit(2); }
console.log('✅ l\'angolo lo batte il crossatore del motore');
