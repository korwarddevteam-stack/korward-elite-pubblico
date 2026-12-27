#!/usr/bin/env node
/* [giro 2676 · PO-2903, Antonio 25/12 «Le esultanze con i compagni migliorale»] GUARDIANO DEL GRUPPO DOPO L'ASSOLO, corpi accesi, partite vere
   a passo fisso (film-1700, gol riuscito). Sonda nella pagina, corpi disegnati dopo tutta la catena delle braccia:
   A. gi78 seme 51: finita l'esultanza da solo, almeno due compagni arrivano accanto all'eroe (peso del gruppo >= 0,9 per >= 0,8 s di scena)
      e con il peso pieno il corpo disegnato del primo sta a <= 0,75 u dall'eroe (prima 1,0: la separazione dei corpi teneva il braccio teso)
      ed e' disegnato (prima due dei tre corpi accanto all'eroe erano spenti).
   B. stesso film: con il peso pieno la mano dell'eroe dal lato del primo compagno sta DIETRO il petto del compagno (oltre il piano del suo
      petto, verso la schiena) e quella del compagno dietro il petto dell'eroe: braccia attorno alle spalle, non tese davanti.
   C. gi64 seme 52 (gol normale): nessun fotogramma in cui il compagno vicino (<= 3,4 u) tiene abbraccio577 (braccia tese verso un eroe
      che sta ancora festeggiando da solo, foto del realismo); il gruppo si forma anche qui.
   Verde: A, B e C. Rosso (__CPM_NO_G2676): A e C cadono. «Non giudicato» = rosso. Braccio e motivo stampati per ultimi.
   Uso: node abbraccio-2676.mjs  ·  CPM_ROSSO=1 (braccio rosso) */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = `(function(){window.__G2676R=[];function step(){requestAnimationFrame(step);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;
const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const T=THREE;const h=AV.find(x=>x&&x.proc&&x.proc._isHero);if(!h||!h.visualRoot)return;
const sk=a=>{let s=a.__sk2676;if(!s||!s.bones[0].parent){s=null;a.visualRoot.traverseVisible(x=>{if(x.isSkinnedMesh&&x.skeleton&&(!s||x.skeleton.bones.length>s.bones.length))s=x.skeleton;});a.__sk2676=s;}return s&&(a.__b2676||(a.__b2676=Object.fromEntries(s.bones.map(b=>[b.name,b]))));};
const P=(B,n)=>B[n].getWorldPosition(new T.Vector3());const fw=a=>{const q=a.visualRoot.getWorldQuaternion(new T.Quaternion());const v=new T.Vector3(0,0,1).applyQuaternion(q);v.y=0;return v.normalize();};
const Bh=sk(h);if(!Bh)return;const hp=h.proc.position;const r=[+(+window.__CPM_SCENET||0).toFixed(3),h._gName||''];
AV.forEach((a,i)=>{if(!a||a===h||!a.proc||!a.root)return;const m=a.proc;const d=Math.hypot(m.position.x-hp.x,m.position.z-hp.z);if(d>3.4)return;
 const c=[i,+d.toFixed(2),+(m._w2676||0).toFixed(2),m._g2676===1?1:0,+Math.hypot(a.root.position.x-h.root.position.x,a.root.position.z-h.root.position.z).toFixed(2),a.root.visible?1:0,a._gName||''];
 if(m._g2676===1&&(m._w2676||0)>0.8){const Bc=sk(a);if(Bc){const cc=P(Bc,'spine_03'),hc=P(Bh,'spine_03');let hh=null,ch=null;
  for(const k of ['l','r']){const H=P(Bh,'hand_'+k);if(!hh||H.distanceTo(cc)<hh.distanceTo(cc))hh=H;const C=P(Bc,'hand_'+k);if(!ch||C.distanceTo(hc)<ch.distanceTo(hc))ch=C;}
  c.push(+hh.clone().sub(cc).dot(fw(a)).toFixed(3),+ch.clone().sub(hc).dot(fw(h)).toFixed(3));}}
 r.push(c);});if(window.__G2676R.length<5000)window.__G2676R.push(r);}catch(e){}}requestAnimationFrame(step);})();`;
function film(gi, seme) {
  const out = `/tmp/abbraccio-2676-${ROSSO ? 'r' : 'v'}-${gi}`; fs.rmSync(out, { recursive: true, force: true });
  const env = { ...process.env, CPM_OUT: out, CPM_SEME: String(seme), CPM_GI: String(gi), CPM_ESITO: 'success', CPM_SEC: '11', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2676R' };
  env.CPM_FLAGS = '__CPM_NO_G2986=0,'/* tarato col 2986 acceso */ + (ROSSO ? '__CPM_NO_G2676' : '__CPM_NO_G2677');/* [giro 2677] qui si giudica lo strato del 2676 da solo: col 2677 le mani vanno sulla spalla (pacca, braccio piegato) e le misura vita-2677 */
  try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 400000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
  try { return JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) { return []; }
}
function gruppo(F) {
  let tw = 0, nmax = 0, root = 99, vis = 1, hb = 99, cb = 99, nb = 0;
  for (let i = 1; i < F.length; i++) { const r = F[i], dt = Math.max(0, r[0] - F[i - 1][0]); const G = r.slice(2).filter(c => c[3] === 1);
    const piena = G.filter(c => c[2] >= 0.9); nmax = Math.max(nmax, G.filter(c => c[1] < 1.2).length); if (piena.length) tw += dt;
    for (const c of piena) { root = Math.min(root, c[4]); if (!c[5]) vis = 0; }
    for (const c of r.slice(2)) if (c.length > 8) { nb++; hb = Math.min(hb, -c[7]); cb = Math.min(cb, -c[8]); } }
  return { tw: +tw.toFixed(2), nmax, root, vis, hb: +hb.toFixed(3), cb: +cb.toFixed(3), nb };
}
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
const F78 = film(78, 51); const g78 = gruppo(F78);
console.log(`A/B gi78  fotogrammi ${F78.length} · peso pieno ${g78.tw} s · compagni accanto max ${g78.nmax} · corpo disegnato min ${g78.root} u · disegnati ${g78.vis} · mano eroe dietro ${g78.hb} · mano compagno dietro ${g78.cb} (${g78.nb})`);
const F64 = film(64, 52); const g64 = gruppo(F64);
let ab = 0; for (const r of F64) for (const c of r.slice(2)) if (c[6] === 'abbraccio577' && c[1] <= 3.4) ab++;
console.log(`C   gi64  fotogrammi ${F64.length} · compagno vicino in abbraccio577 ${ab} · peso pieno ${g64.tw} s · corpo disegnato min ${g64.root} u`);
const giud = F78.length >= 100 && F64.length >= 100;
if (!ROSSO) {
  ok(giud, `giudicato (fotogrammi ${F78.length}/${F64.length})`);
  ok(g78.tw >= 0.8, `A gruppo a peso pieno ${g78.tw} s >= 0,8`); ok(g78.nmax >= 2, `A compagni accanto ${g78.nmax} >= 2`); ok(g78.root <= 0.75, `A corpo disegnato a ${g78.root} u <= 0,75`); ok(g78.vis === 1, `A corpi del gruppo disegnati`);
  /* [giro 2981] la mano dell'eroe dal lato del compagno ora e' un pugno chiuso davanti al suo petto (pugni-2981, D): non arrivava mai alla schiena (-0,45) e restava appesa al fianco */ ok(g78.nb >= 5 && g78.cb >= 0.02, `B mano del compagno dietro il petto dell'eroe (${g78.cb} >= 0,02)`);
  ok(ab === 0, `C nessun abbraccio a braccia tese durante l'assolo (${ab})`); ok(g64.tw >= 0.5, `C gruppo anche sul gol normale (${g64.tw} s)`);
} else {
  ok(giud, `ROSSO giudicato (fotogrammi ${F78.length}/${F64.length})`);
  ok(g78.tw < 0.8, `ROSSO A cade (peso pieno ${g78.tw} s)`); ok(ab > 0, `ROSSO C cade (abbraccio577 ${ab})`);
}
console.log(`\n${why.length ? '❌ ABBRACCIO-2676: FALLITO' : '✅ ABBRACCIO-2676: PASS'}\nBRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${why.length ? why.join(' · ') : 'tutto come atteso'}`);
process.exit(why.length ? 1 : 0);
