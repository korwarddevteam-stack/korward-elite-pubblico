#!/usr/bin/env node
/* [giro 2530, PO-2757] GUARDIANO — ANCHE L'ANTICIPO NON E' UN AFFONDO. Stesso strumento di allungo-2431.
   Collaudo 7.999.711, partita vera seme 31 highlight 2 («Anticipa sul primo controllo», riuscito): anticipo582 apriva una spaccata con la
   gamba dietro piegata, bacino a 0,81 della quota in piedi. Misura (film-1700, corpi accesi): quota del bacino del corpo DISEGNATO
   (scheletro della SkinnedMesh visibile) sopra la radice, durante anticipo582, rispetto alla quota del bacino nello stesso highlight
   quando l'eroe non ha gesto. Verde: il punto piu' basso sta ad almeno 0,90 della quota in piedi. Rosso CPM_ROSSO=1 (__CPM_NO_G2530):
   sotto 0,86. ~3 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = 'window.__RB2431=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const a=AV.find(a=>a&&a.proc&&a.proc._isHero);if(!a||!a.root)return null;let sk=null;a.root.traverseVisible(o=>{if(!sk&&o.isSkinnedMesh&&o.skeleton)sk=o.skeleton;});if(!sk)return null;const b=sk.bones.find(b=>/pelvis/i.test(b.name));if(!b)return null;const v=new b.position.constructor();b.getWorldPosition(v);const r=new b.position.constructor();a.root.getWorldPosition(r);const c=a._gName&&a._gAct&&a._gAct.getClip?(a._gAct.getClip().name||""):"";return [Math.round((v.y-r.y)*1000)/1000,c];}catch(e){return null}};';
const OUT = `out/anticipo-2530${ROSSO ? '-rosso' : ''}`;
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: '31', CPM_HL: '2', CPM_OGNI: '2', CPM_LEGGI: '__RB2431', CPM_FLAGS: ROSSO ? '__CPM_NO_G2530' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).map(f => f.v && f.v.__RB2431).filter(Boolean);
const piedi = I.filter(x => !x[1]).map(x => x[0]).sort((a, b) => a - b);
const giu = I.filter(x => /^anticipo582/.test(x[1])).map(x => x[0]);
if (piedi.length < 5 || giu.length < 3) { console.log(`❌ NON GIUDICATO: ${piedi.length} fotogrammi senza gesto, ${giu.length} in anticipo582`); process.exit(2); }
const ref = piedi[Math.floor(piedi.length / 2)], min = Math.min(...giu), q = min / ref;
console.log(`${ROSSO ? '[rosso]' : '[verde]'} bacino in piedi ${ref.toFixed(3)} · minimo in anticipo582 ${min.toFixed(3)} (${giu.length} fotogrammi) · rapporto ${q.toFixed(2)}`);
if (ROSSO) { if (q < 0.86) { console.log('✅ prova del rosso riuscita: senza la correzione l\'anticipo e\' una spaccata'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (q < 0.90) { console.log('❌ l\'anticipo e\' ancora una spaccata'); process.exit(2); }
console.log('✅ l\'anticipo e\' un passo, non un affondo');
