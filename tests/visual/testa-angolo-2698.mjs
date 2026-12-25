#!/usr/bin/env node
/* [giro 2698, PO-2925] GUARDIANO — SUL CALCIO D'ANGOLO L'EROE STACCA E IL PALLONE ARRIVA ALLA TESTA.
   Partita vera seme 301 (nome «Prova 301») highlight 4, «CALCIO D'ANGOLO: IL PALLONE SPIOVE IN AREA», scelta «Colpo di testa in
   corsa» (variante header_diving). Prima: il pallone arrivava alla quota del tuffo (1,31) e l'eroe, che col corpo CGTrader colpisce in
   piedi con la clip 'header', si staccava di 0,08: pallone 0,18 sotto l'osso della testa (sotto il mento). Misura (film-1700, corpi
   accesi): quota del corpo durante il gesto 'header' col pallone entro 1,5 u, e scarto pallone - osso della testa nel primo fotogramma
   col pallone entro 0,5 u. Verde: stacco >= 0,20 e scarto >= -0,05. Rosso CPM_ROSSO=1 (__CPM_NO_G2698): stacco < 0,15 e scarto < -0,10.
   ~3 minuti a braccio. */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const ROSSO = !!process.env.CPM_ROSSO;
const INIT = "window.__HY2698=()=>{try{const AV=window.__CPM_AV1029?window.__CPM_AV1029():[];const a=AV.find(a=>a&&a.proc&&a.proc._isHero);if(!a||!a.root)return null;if(a.__hb2698===undefined){a.__hb2698=null;a.root.traverseVisible(o=>{if(!a.__hb2698&&o.isSkinnedMesh&&o.skeleton)a.__hb2698=o.skeleton.bones.find(b=>/head$/i.test(b.name)&&!/end|top|ik_/i.test(b.name))||null;});}if(!a.__hb2698)return null;const v=new a.proc.position.constructor();a.__hb2698.getWorldPosition(v);const B=window.__CPM_BALL&&window.__CPM_BALL();if(!B)return null;return [+a.proc.position.y.toFixed(3),+v.y.toFixed(3),a._gName||'',B.worldY,+(Math.hypot(B.x-50-a.proc.position.x,(B.y-50)*0.68-a.proc.position.z)).toFixed(2)];}catch(e){return null}};";
const OUT = `out/testa-angolo-2698${ROSSO ? '-rosso' : ''}`;
const r = spawnSync(process.execPath, ['film-1700.mjs'], { stdio: 'ignore', env: { ...process.env, CPM_OUT: OUT, CPM_INIT: INIT, CPM_SEME: '301', CPM_NOME: 'Prova 301', CPM_HL: '4', CPM_OGNI: '1', CPM_MAXF: '140', CPM_W: '384', CPM_H: '758', CPM_LEGGI: '__HY2698', CPM_FLAGS: ROSSO ? '__CPM_NO_G2698' : '' } });
if (r.status !== 0 || !fs.existsSync(OUT + '/indice.json')) { console.log('❌ SONDA FALLITA'); process.exit(2); }
const I = (JSON.parse(fs.readFileSync(OUT + '/indice.json', 'utf8')) || []).map(f => f.v && f.v.__HY2698).filter(Boolean);
const testa = I.filter(x => x[2] === 'header' && x[4] < 1.5);
const c = I.find(x => x[4] < 0.5);
if (testa.length < 2 || !c) { console.log(`❌ NON GIUDICATO: ${testa.length} fotogrammi di colpo di testa vicino al pallone, contatto ${c ? 'visto' : 'mai visto'}`); process.exit(2); }
const stacco = Math.max(...testa.map(x => x[0])), scarto = c[3] - c[1];
console.log(`${ROSSO ? '[rosso]' : '[verde]'} stacco ${stacco.toFixed(3)} · al contatto pallone ${c[3].toFixed(2)} osso della testa ${c[1].toFixed(2)} (scarto ${scarto.toFixed(2)})`);
if (ROSSO) { if (stacco < 0.15 && scarto < -0.10) { console.log('✅ prova del rosso riuscita: senza la correzione il pallone passa sotto il mento'); process.exit(0); } console.log('❌ PROVA DEL ROSSO FALLITA'); process.exit(2); }
if (stacco < 0.20 || scarto < -0.05) { console.log('❌ sull\'angolo l\'eroe non stacca o il pallone non arriva alla testa'); process.exit(2); }
console.log('✅ sull\'angolo l\'eroe stacca e colpisce di fronte');
