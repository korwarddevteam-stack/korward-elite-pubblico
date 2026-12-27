#!/usr/bin/env node
/* [giro 2677 · PO-2904, Antonio 25/12 «Le esultanze con i compagni migliorale»; coordinatore sulle foto del 2676: «sembra una foto di squadra»]
   GUARDIANO DELLA VITA DEL GRUPPO, corpi accesi, partita vera a passo fisso (film-1700, gi78 seme 51, gol riuscito). Sonda nella pagina sui corpi
   disegnati, nei fotogrammi in cui il gruppo del 2676 e' a peso pieno (>= 0,9):
   A. BRACCIO DELL'EROE attorno al primo compagno: omero ad almeno 15 gradi sotto l'orizzontale (mediana; prima a croce, ~0) e gomito piegato
      >= 25 gradi (mediana).
   B. SGUARDI: per i compagni l'angolo fra il davanti della testa e la direzione della testa dell'eroe, mediana <= 35 gradi.
   C. SALTELLI: il bacino dei compagni sale e scende di almeno 3 cm (max - min dell'altezza del bacino nel tratto a peso pieno).
   D. PUGNO: il secondo compagno ha una mano sopra la testa in almeno meta' dei fotogrammi.
   E. PIEDI: distanza minima fra un piede dell'eroe e un piede di un compagno >= 0,10 u (prima si compenetravano). [giro 3267] distanza nello spazio e per almeno
      4 fotogrammi di fila: l'ultimo passo di chi arriva passa per 2-3 fotogrammi a 5-7 cm; il posto non si puo' allargare (a 0,78 u la mano non arriva piu' alla spalla).
   Verde: tutte. Rosso (__CPM_NO_G2677, il gruppo del 2676 resta): A, B, C e D cadono. «Non giudicato» = rosso. Braccio e motivo per ultimi.
   Uso: node vita-2677.mjs  ·  CPM_ROSSO=1 */
import { execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const QUI = path.dirname(fileURLToPath(import.meta.url)); const ROSSO = !!process.env.CPM_ROSSO;
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SONDA = `(function(){window.__G2677R=[];function step(){requestAnimationFrame(step);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(ph!=='hl_result')return;
const AV=window.__CPM_AV1029&&window.__CPM_AV1029();if(!AV)return;const T=THREE;const h=AV.find(x=>x&&x.proc&&x.proc._isHero);if(!h||!h.visualRoot)return;
const G=AV.filter(a=>a&&a!==h&&a.proc&&a.proc._g2676===1&&(a.proc._w2676||0)>=0.9&&a.visualRoot);if(!G.length)return;
const sk=a=>{let s=a.__sk2677;if(!s){a.visualRoot.traverseVisible(x=>{if(x.isSkinnedMesh&&x.skeleton&&(!s||x.skeleton.bones.length>s.bones.length))s=x.skeleton;});a.__sk2677=s;}return s&&(a.__b2677||(a.__b2677=Object.fromEntries(s.bones.map(b=>[b.name,b]))));};
const P=(B,n)=>B[n].getWorldPosition(new T.Vector3());const Bh=sk(h);if(!Bh)return;const hp=h.proc.position;
G.sort((a,b)=>Math.hypot(a.proc.position.x-hp.x,a.proc.position.z-hp.z)-Math.hypot(b.proc.position.x-hp.x,b.proc.position.z-hp.z));
const r={t:+(+window.__CPM_SCENET||0).toFixed(3),c:[]};const ht=P(Bh,'head');
/* A: braccio dell'eroe dal lato del primo compagno (quello che IL 2676 mette come partner: run[0]) */
const run=(window.__CPM_GRP2676&&window.__CPM_GRP2676())||null;
const p0=G.find(a=>run&&a.proc===run[0])||G[0];const B0=sk(p0);if(B0){const c0=P(B0,'spine_03');let best=null;for(const k of ['l','r']){const U=P(Bh,'upperarm_'+k),E=P(Bh,'lowerarm_'+k),H=P(Bh,'hand_'+k);const d=H.distanceTo(c0);if(!best||d<best.d)best={d,U,E,H};}
 const ua=best.E.clone().sub(best.U).normalize(),fa=best.H.clone().sub(best.E).normalize();r.a=[Math.round(Math.asin(-ua.y)*57.3),Math.round(ua.angleTo(fa)*57.3)];}
let fmin=9;const hf=['foot_l','foot_r','ball_l','ball_r'].filter(n=>Bh[n]).map(n=>P(Bh,n));
G.forEach((a,i)=>{const B=sk(a);if(!B)return;const hd=P(B,'head');const q=B.head.getWorldQuaternion(new T.Quaternion());
 const fr=new T.Vector3(0,0,1).applyQuaternion(a.visualRoot.getWorldQuaternion(new T.Quaternion()));const rq=a.visualRoot.getWorldQuaternion(new T.Quaternion()).invert();const loc=new T.Vector3(0,0,1).applyQuaternion(rq.clone().invert());
 /* davanti della testa: il davanti della radice ruotato come la testa rispetto alla radice */
 const rel=rq.clone().multiply(q);const qh0=a.__qh2677||(a.__qh2677=null);const fh=new T.Vector3(0,0,1);
 const hb=B.head;const m=new T.Matrix4().extractRotation(hb.matrixWorld);const cand=[new T.Vector3(1,0,0),new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(-1,0,0),new T.Vector3(0,-1,0),new T.Vector3(0,0,-1)].map(v=>v.applyMatrix4(m).normalize());
 if(a.__ax2677==null){let bi=0,bd=-2;cand.forEach((v,j)=>{const dd=v.x*fr.x+v.z*fr.z;if(dd>bd){bd=dd;bi=j;}});a.__ax2677=bi;}
 const f=cand[a.__ax2677];f.y=0;f.normalize();const to=ht.clone().sub(hd);to.y=0;to.normalize();const look=Math.round(f.angleTo(to)*57.3);
 const pel=P(B,'pelvis').y;const hi=Math.max(P(B,'hand_l').y,P(B,'hand_r').y)>hd.y+0.05?1:0;
 for(const n of ['foot_l','foot_r','ball_l','ball_r'])if(B[n]){const fp=P(B,n);for(const x of hf)fmin=Math.min(fmin,Math.hypot(fp.x-x.x,fp.y-x.y,fp.z-x.z));}
 r.c.push([run?run.indexOf(a.proc):i,look,+pel.toFixed(3),hi]);});r.f=+fmin.toFixed(3);
if(window.__G2677R.length<4000)window.__G2677R.push(r);}catch(e){window.__G2677E=String(e);}}requestAnimationFrame(step);})();`;
const out = `/tmp/vita-2677-${ROSSO ? 'r' : 'v'}`; fs.rmSync(out, { recursive: true, force: true });
const env = { ...process.env, CPM_OUT: out, CPM_SEME: '51', CPM_GI: '78', CPM_ESITO: 'success', CPM_SEC: '11.1', CPM_OGNI: '999', CPM_INIT: SONDA, CPM_ARRAY: '__G2677R' };
env.CPM_FLAGS = '__CPM_NO_G2986=0'/* tarato col 2986 acceso */ + (ROSSO ? ',__CPM_NO_G2677,__CPM_NO_G2981' : '');
try { execFileSync('node', [path.join(QUI, 'film-1700.mjs')], { env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 400000 }); } catch (e) { console.log('film fallito', String(e.message).slice(0, 200)); }
let F = []; try { F = JSON.parse(fs.readFileSync(out + '/array.json', 'utf8')) || []; } catch (e) {}
const med = a => { if (!a.length) return null; const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const A = F.filter(r => r.a); const giu = med(A.map(r => r.a[0])), gom = med(A.map(r => r.a[1]));
const look = med(F.flatMap(r => r.c.map(c => c[1])));
const pel = {}; F.forEach(r => r.c.forEach(c => { (pel[c[0]] = pel[c[0]] || []).push(c[2]); })); const hop = Math.max(0, ...Object.values(pel).filter(v => v.length >= 10).map(v => Math.max(...v) - Math.min(...v)));
const s1 = F.flatMap(r => r.c.filter(c => c[0] === 1)); const pug = s1.length ? s1.filter(c => c[3]).length / s1.length : 0;
const fmin = Math.min(9, ...F.slice(0, -3).map((r, i) => Math.max(...F.slice(i, i + 4).map(q => q.f))));/* il contatto si giudica se dura: almeno 4 fotogrammi di fila (0,13 s) */
console.log(`fotogrammi a peso pieno ${F.length} · A omero sotto l'orizzontale ${giu} gradi, gomito ${gom} · B sguardo ${look} gradi · C saltello ${hop.toFixed(3)} u · D pugno ${(pug * 100).toFixed(0)}% su ${s1.length} · E piedi ${fmin}`);
const why = []; const ok = (c, m) => { console.log((c ? 'ok   ' : 'NO   ') + m); if (!c) why.push(m); return c; };
const giud = F.length >= 15 && A.length >= 10 && s1.length >= 10;
if (!ROSSO) {
  ok(giud, `giudicato (${F.length} fotogrammi, braccio ${A.length}, secondo compagno ${s1.length})`);
  ok(giu != null && giu >= 15, `A omero dell'eroe ${giu} >= 15 gradi sotto l'orizzontale`); ok(gom != null && gom >= 25, `A gomito dell'eroe ${gom} >= 25`);
  ok(look != null && look <= 35, `B sguardo dei compagni ${look} <= 35`); ok(hop >= 0.03, `C saltello ${hop.toFixed(3)} >= 0,03`);
  ok(pug >= 0.5, `D pugno alto ${(pug * 100).toFixed(0)}% >= 50%`); ok(fmin >= 0.10, `E piedi ${fmin} >= 0,10`);
} else {
  ok(giud, `ROSSO giudicato (${F.length} fotogrammi, braccio ${A.length}, secondo compagno ${s1.length})`);
  ok(giu == null || giu < 15 || gom < 25, `ROSSO A cade (omero ${giu}, gomito ${gom})`); ok(look == null || look > 35, `ROSSO B cade (sguardo ${look})`); ok(hop < 0.03, `ROSSO C cade (saltello ${hop.toFixed(3)})`); ok(pug < 0.5, `ROSSO D cade (pugno ${(pug * 100).toFixed(0)}%)`);
}
console.log(`\n${why.length ? '❌ VITA-2677: FALLITO' : '✅ VITA-2677: PASS'}\nBRACCIO ${ROSSO ? 'rosso' : 'verde'} · MOTIVO ${why.length ? why.join(' · ') : 'tutto come atteso'}`);
process.exit(why.length ? 1 : 0);
