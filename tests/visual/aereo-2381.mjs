#!/usr/bin/env node
/* [giro 2381 · PO-2608] GUARDIANO DELL'AEROPLANO VIVO, corpi accesi, partita vera a passo fisso (film-1700, gi81 seme 22, gol riuscito).
   Misure sull'eroe in ogni fotogramma (sonda nella pagina, ossa del corpo disegnato dopo tutta la catena delle braccia):
   A. AEROPLANO (clip montata a peso >= 0,95): ala piu' alta <= 132 gradi dal fianco (prima 144-152); nei fotogrammi di virata (ali che
      differiscono di >= 30 gradi) gomito dell'ala alta >= 15 gradi (prima 3: dritto); busto inclinato >= 12 gradi almeno una volta.
   B. FIATO: dall'aeroplano al fiato nessun fotogramma con l'attesa sopra 0,2 di peso (prima 0,62: braccia giu' fra le due pose) e il fiato
      parte con le mani gia' sui fianchi (tempo della clip >= 0,25 della durata al primo fotogramma).
   C. IN GINOCCHIO (scivolata imposta, CPM_CEL=knee_slide): la posa tenuta gira in tondo (il tempo della clip torna indietro almeno una volta,
      prima restava fermo a fine clip).
   Verde: A, B e C. Rosso (__CPM_NO_G2381): tutte e tre cadono. «Non giudicato» = rosso. Braccio e motivo stampati per ultimi.
   Uso: node aereo-2381.mjs  ·  CPM_ROSSO=1 (braccio rosso) */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = `(function(){window.__G2381=[];function step(){requestAnimationFrame(step);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(!ph||ph.slice(0,3)!=='hl_')return;
const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const a=AV.find(x=>x&&x.proc&&x.proc._isHero);if(!a||!a.mx||!a.visualRoot)return;const T=THREE;
let sk=a.__sk2381;if(!sk){a.visualRoot.traverseVisible(x=>{if(x.isSkinnedMesh&&x.skeleton&&(!sk||x.skeleton.bones.length>sk.bones.length))sk=x.skeleton;});a.__sk2381=sk;}if(!sk)return;
const B=a.__b2381||(a.__b2381=Object.fromEntries(sk.bones.map(b=>[b.name,b])));const P=n=>B[n].getWorldPosition(new T.Vector3());
const up=P('neck_01').sub(P('spine_01')).normalize();const r=[+(+window.__CPM_SCENET||0).toFixed(3),a._gName||'',a._gAct?+a._gAct.getEffectiveWeight().toFixed(3):0,a._gAct?+a._gAct.time.toFixed(3):0,a._gAct?+a._gAct.getClip().duration.toFixed(3):0,a.idle?+a.idle.getEffectiveWeight().toFixed(3):0];
for(const k of ['l','r']){const U=P('upperarm_'+k),E=P('lowerarm_'+k),H=P('hand_'+k);const ua=E.clone().sub(U).normalize();r.push(Math.round(ua.angleTo(new T.Vector3(0,-1,0))*57.3),Math.round(ua.angleTo(H.clone().sub(E).normalize())*57.3));}
r.push(Math.round(up.angleTo(new T.Vector3(0,1,0))*57.3));if(window.__G2381.length<4000)window.__G2381.push(r);}catch(e){}}requestAnimationFrame(step);})();`;
function film(cel, heat) {
  const out = `/tmp/aereo-2381-${ROSSO ? 'r' : 'v'}-${cel}`; fs.rmSync(out, { recursive: true, force: true });
  const env = { ...process.env, CPM_OUT: out, CPM_SEME: '22', CPM_GI: '81', CPM_ESITO: 'success', CPM_SEC: '11.1', CPM_OGNI: '999', CPM_CEL: cel, CPM_INIT: SONDA, CPM_ARRAY: '__G2381' };
  if (heat != null) env.CPM_HEAT = String(heat); env.CPM_FLAGS = ROSSO ? '__CPM_NO_G2381,__CPM_NO_G2681' : '__CPM_NO_G2681';/* [giro 2681] da fermo l'aeroplano ora diventa l'urlo coi pugni (sembrava una T): qui si misura la posa dell'aeroplano, quindi lo si tiene */
  try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 400000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
  try { return JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) { return []; }
}
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
/* A + B */
const F = film('airplane', 1);
const aer = F.filter(r => r[1] === 'aereo577' && r[2] >= 0.95);
let alta = 0, gomMin = 999, vir = 0, busto = 0;
for (const r of aer) { const [abl, fll, abr, flr, bu] = r.slice(6); alta = Math.max(alta, abl, abr); busto = Math.max(busto, bu);
  if (Math.abs(abl - abr) >= 30) { vir++; gomMin = Math.min(gomMin, abl > abr ? fll : flr); } }
console.log(`A  fotogrammi d'aeroplano ${aer.length} · virate ${vir} · ala alta max ${alta} · gomito ala alta min ${gomMin} · busto max ${busto}`);
let iF = F.findIndex(r => r[1] === 'fiato577'), iA = -1; for (let i = 0; i < (iF < 0 ? 0 : iF); i++) if (F[i][1] === 'aereo577') iA = i;
let idleMax = null, t0 = null;
if (iF > 0 && iA >= 0) { idleMax = 0; for (let i = iA; i <= Math.min(F.length - 1, iF + 25); i++) idleMax = Math.max(idleMax, F[i][5]); t0 = F[iF][4] ? F[iF][3] / F[iF][4] : 0; }
console.log(`B  aeroplano fino al fotogramma ${iA} · fiato dal ${iF} · attesa max nel passaggio ${idleMax} · fiato parte a u ${t0 == null ? '-' : t0.toFixed(2)}`);
/* C */
const G = film('knee_slide', 3); const gin = G.filter(r => r[1] === 'ginocchia577' && r[2] >= 0.5);
let indietro = 0; for (let i = 1; i < gin.length; i++) if (gin[i][3] < gin[i - 1][3] - 0.2) indietro++;
const fine = gin.filter(r => r[4] && r[3] >= r[4] - 0.03).length;
console.log(`C  fotogrammi in ginocchio ${gin.length} · giri in tondo ${indietro} · fotogrammi fermi a fine clip ${fine}`);
const giud = aer.length >= 20 && vir >= 3 && iF > 0 && iA >= 0 && gin.length >= 30;
if (!ROSSO) {
  ok(giud, `giudicato (aeroplano ${aer.length}, virate ${vir}, passaggio ${iA}->${iF}, ginocchio ${gin.length})`);
  ok(alta <= 132, `A ala alta ${alta} <= 132`); ok(gomMin >= 15, `A gomito dell'ala alta in virata ${gomMin} >= 15`); ok(busto >= 12, `A busto ${busto} >= 12`);
  ok(idleMax != null && idleMax <= 0.2, `B attesa nel passaggio ${idleMax} <= 0,2`); ok(t0 != null && t0 >= 0.25, `B fiato parte a u ${t0} >= 0,25`);
  ok(indietro >= 1, `C la posa in ginocchio gira in tondo (${indietro})`);
} else {
  ok(giud, `ROSSO giudicato (aeroplano ${aer.length}, virate ${vir}, passaggio ${iA}->${iF}, ginocchio ${gin.length})`);
  ok(alta > 132 || gomMin < 15, `ROSSO A cade (ala ${alta}, gomito ${gomMin})`); ok(idleMax == null || idleMax > 0.2 || t0 < 0.25, `ROSSO B cade (attesa ${idleMax}, u ${t0})`); ok(indietro === 0, `ROSSO C cade (giri ${indietro})`);
}
console.log(`\n${why.length ? '❌ AEREO-2381: FALLITO' : '✅ AEREO-2381: PASS'}\nBRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${why.length ? why.join(' · ') : 'tutto come atteso'}`);
process.exit(why.length ? 1 : 0);
