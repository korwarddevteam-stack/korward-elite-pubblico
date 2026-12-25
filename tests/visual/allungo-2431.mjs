#!/usr/bin/env node
/* [giro 2379] la scena misurata qui dal giro 2379 monta il contrasto in piedi: il guardiano spegne il 2379 per guardare ancora allungo582. */
/* [giro 2431, PO-2658] GUARDIANO — L'ALLUNGO NON SI SIEDE.
   Collaudo 7.999.709, partita vera seme 32 highlight 1 («Contrasto pulito senza fallo», perso): l'eroe suonava allungo582 seduto sul
   tallone della gamba d'appoggio, busto a un palmo da terra. Misura (film-1700, corpi accesi): quota del bacino del corpo DISEGNATO
   (scheletro della SkinnedMesh visibile) sopra la radice, durante allungo582, rispetto alla quota del bacino nello stesso highlight
   quando l'eroe non ha gesto. Verde: il punto piu' basso sta ad almeno 0,80 della quota in piedi (giro 2531; era 0,70 col 2431). Rosso CPM_ROSSO=1 (__CPM_NO_G2431):
   sotto 0,62. ~3 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = 'window.__RB2431=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const a=AV.find(a=>a&&a.proc&&a.proc._isHero);if(!a||!a.root)return null;let sk=null;a.root.traverseVisible(o=>{if(!sk&&o.isSkinnedMesh&&o.skeleton)sk=o.skeleton;});if(!sk)return null;const b=sk.bones.find(b=>/pelvis/i.test(b.name));if(!b)return null;const v=new b.position.constructor();b.getWorldPosition(v);const r=new b.position.constructor();a.root.getWorldPosition(r);const c=a._gName&&a._gAct&&a._gAct.getClip?(a._gAct.getClip().name||""):"";return [Math.round((v.y-r.y)*1000)/1000,c];}catch(e){return null}};';
const OUT = `out/allungo-2431${ROSSO ? '-rosso' : ''}`;
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: '32', CPM_HL: '1', CPM_OGNI: '2', CPM_LEGGI: '__RB2431', CPM_FLAGS: ROSSO ? '__CPM_NO_G2431,__CPM_NO_G2379' : '__CPM_NO_G2379' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).map(f => f.v && f.v.__RB2431).filter(Boolean);
const piedi = I.filter(x => !x[1]).map(x => x[0]).sort((a, b) => a - b);
const giu = I.filter(x => /^allungo582/.test(x[1])).map(x => x[0]);
if (piedi.length < 5 || giu.length < 3) { console.log(`❌ NON GIUDICATO: ${piedi.length} fotogrammi senza gesto, ${giu.length} in allungo582`); process.exit(2); }
const ref = piedi[Math.floor(piedi.length / 2)], min = Math.min(...giu), q = min / ref;
console.log(`${ROSSO ? '[rosso]' : '[verde]'} bacino in piedi ${ref.toFixed(3)} · minimo in allungo582 ${min.toFixed(3)} (${giu.length} fotogrammi) · rapporto ${q.toFixed(2)}`);
if (ROSSO) { if (q < 0.62) { console.log('✅ prova del rosso riuscita: senza la correzione l\'eroe si siede'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (q < 0.80) {/* [giro 2531] alzato da 0,70: col 2531 misurato 0,83, col solo 2431 0,76 */ console.log('❌ l\'allungo e\' ancora seduto'); process.exit(2); }
console.log('✅ l\'allungo tiene il bacino alto');
