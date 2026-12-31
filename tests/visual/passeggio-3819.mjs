/* [giro 3819 · PO-4046] GUARDIANO «chi passeggia ha le braccia sciolte, e il padre guarda il bimbo».
   Antonio 30/12: «Nelle scene del ritiro sembrano zombie, camminano spaesati. Brutta anche la passeggiata
   con il bimbo, innaturale». Misura sui corpi veri (ossa), due bracci: verde e rosso (__CPM_NO_G3819).
   A ritiro «arrivo»: chi cammina ha le mani in media entro 0,06 della statura davanti al bacino (prima 0,11)
     e nessuno cammina con le mani al petto (quota media delle mani oltre 0,10·H sopra il bacino: era l'applauso del 3751).
   B estate «monti» col figlio di 5 anni: mentre camminano il padre ha le mani entro 0,06·H davanti al bacino
     e per almeno il 15% dei passi guarda il bimbo (viso girato in pianta di almeno 25 gradi dalla sua parte).
     3819b: e lo tiene per mano (polso sinistro del padre a meno di 20 cm dalle nocche del bimbo, misurato 14 cm a presa chiusa, per meta' dei passi).
     3819d: in A chi e' arrivato al suo posto (almeno 3) non tiene le mani giunte al petto.
     3819e: in A chi porta il borsone lo tiene al polso col braccio giu', poi lo posa sul prato senza toccare piedi o polpacci; zaini con le cinghie sul petto zero (rosso __CPM_NO_G3819E).
     4010: nessuno cammina attraverso un borsone gia' posato (rosso rossoP, __CPM_NO_G4010).
   Uscita 0 solo se il verde passa e il rosso cade su A e su B. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
const CLUB = { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 55, c: '#6c1f2e', c2: '#f5f5f4', nat: '🇮🇹', lg: 'Lega A' };
SCENE.estate3819 = ['EstateStage2950', { player: { name: 'Probe Uno', nation: 'Italia', avatarId: 3, season: 6, week: 1, age: 24, club: CLUB, teammates: [{ name: 'Luca Bassani' }], life: { stage: 'genitore', name: 'Giulia', since: { s: 1, w: 1 } } }, k: 'vacanza', ep: 1, v: 0 }, 915];
const misuraMani = `const T=THREE;const BO=a=>a.B19=a.B19||(()=>{const o={};a.traverse(b=>{if(b.isBone&&!o[b.name])o[b.name]=b;});return o;})();
const mani=(av,r)=>{const B=BO(av),pe=B.pelvis,he=B.head;if(!pe||!B.hand_l||!B.hand_r||!he)return;const P=pe.getWorldPosition(new T.Vector3()),H=he.getWorldPosition(new T.Vector3()).y||1.8,f=new T.Vector3(Math.sin(av.rotation.y),0,Math.cos(av.rotation.y));
 for(const hb of [B.hand_l,B.hand_r]){const q=hb.getWorldPosition(new T.Vector3()).sub(P);r.a.push(q.dot(f)/H);r.y.push(q.y/H);}};`;
const contaA = `const D=window.__CPM_R481_DBG;if(!D)return;const W=window.__G19=window.__G19||{};${misuraMani}
/* 3819e: borsone in mano (manico nel polso, braccio che pende) e poi posato sul prato accanto ai piedi; zaini con le cinghie sul petto = 0 */
const BG=W.bg=W.bg||{n:0,mano:0,giu:0,pos:0,tocco:0,terra:0,zaini:0};D.scene.traverse(o=>{if(o.name==='zaino3819'&&o.visible){let v=true,p=o;while(p){if(!p.visible)v=false;p=p.parent;}if(v)BG.zaini++;}});
for(const u of D.uomini){const Z=u._borsa3819;if(!Z||!Z.g.visible||!u.av.visible)continue;const B=BO(u.av),l=Z.m.slice(-1),h=B['hand_'+l],sp=B['upperarm_'+l];if(!h||!sp)continue;
 if(Z.st===0){BG.n++;const hp=h.getWorldPosition(new T.Vector3());if(Z.g.position.distanceTo(hp)<0.05)BG.mano++;if(sp.getWorldPosition(new T.Vector3()).y-hp.y>=0.42)BG.giu++;}
 else if(Z.st===2){BG.pos++;const c=Z.g.position.clone();c.y-=Z.off;if(Math.abs(c.y-Z.r)<0.03)BG.terra++;const ax=new T.Vector3(Math.sin(Z.g.rotation.y),0,Math.cos(Z.g.rotation.y)),L=0.29;let md=9;
  for(const q of D.uomini){if(!q.av.visible)continue;const Bq=BO(q.av);for(const fb of [Bq.foot_l,Bq.foot_r,Bq.calf_l,Bq.calf_r]){if(!fb)continue;const f=fb.getWorldPosition(new T.Vector3()).sub(c);f.y=0;const t=Math.max(-L,Math.min(L,f.dot(ax)));md=Math.min(md,f.sub(ax.clone().multiplyScalar(t)).length());}}if(md<Z.r+0.03)BG.tocco++;}}
for(const u of D.uomini){if(!u.av.visible)continue;const c=u.cur?u.cur.getClip().name:'-';if(u._f19){const k='f'+D.uomini.indexOf(u);const r=W[k]=W[k]||{a:[],y:[],f:1};mani(u.av,r);continue;}if(!/walk/.test(c))continue;const k='u'+D.uomini.indexOf(u);const r=W[k]=W[k]||{a:[],y:[]};mani(u.av,r);}`;
const contaB = `const D=window.__CPM_PALCO_DBG;if(!D)return;const W=window.__G19=window.__G19||{p:{a:[],y:[]},g:0,n:0};${misuraMani}
const G=(D.S.gente||[]).filter(e=>e&&e.av&&e.av.visible);const e=G.find(x=>(x.ruolo||(x.o&&x.o.ruolo))==='eroe')||G.find(x=>!x.rig&&x.fig);let kid=null;D.scene.traverse(o=>{if(!kid&&o.isSkinnedMesh&&o.visible&&/kid|bimbo/i.test(o.name+(o.parent&&o.parent.name||'')))kid=o;});
W.k=W.k||G.map(x=>Object.keys(x).join('.')+'|'+(x.ruolo||x.o&&x.o.ruolo)).join(' ; ');if(!e)return;const av=e.av,p=av.position;if(W.lx!=null&&Math.abs(p.x-W.lx)>0.004){mani(av,W.p);const B=BO(av);if(B.head){const h=B.head.getWorldPosition(new T.Vector3());let kt=null;
 for(const x of D.S.gente||[])if(x&&x!==e&&x.rig&&x.rig.kid){kt=x.rig.kid.getWorldPosition(new T.Vector3());kt.y+=0.95;let km=null;x.rig.kid.traverse(o=>{if(!km&&o.isBone&&o.name==='R_Mid1')km=o;});const hl=B.hand_l;if(km&&hl){W.mn=(W.mn||0)+1;if(km.getWorldPosition(new T.Vector3()).distanceTo(hl.getWorldPosition(new T.Vector3()))<0.20)W.mt=(W.mt||0)+1;}}
 if(!kt&&W.kid0)kt=W.kid0;if(kt){const q=B.head.getWorldQuaternion(new T.Quaternion()),AX=[[1,0,0],[0,1,0],[0,0,1],[-1,0,0],[0,-1,0],[0,0,-1]].map(a=>new T.Vector3(...a).applyQuaternion(q)),fw=new T.Vector3(Math.sin(av.rotation.y),0,Math.cos(av.rotation.y));W.ax=W.ax||[0,0,0,0,0,0];AX.forEach((d,i)=>W.ax[i]+=d.dot(fw));const dir=AX[4]/* il naso della testa e' il -y locale: misurato, 0,99 col passo dritto */,to=kt.clone().sub(h);to.y=0;to.normalize();dir.y=0;dir.normalize();/* 3819b: col bimbo per mano (0,6 m) la testa non piega di 48 gradi: si giudica il giro del viso in pianta */W.n++;W.dirs=W.dirs||[];W.dirs.push(dir.toArray().map(v=>+v.toFixed(2)));if(Math.acos(Math.max(-1,Math.min(1,dir.dot(fw))))>25*Math.PI/180&&dir.dot(to)>fw.dot(to)+0.15)W.g++;/* 3819b: il viso si gira di almeno 25 gradi DALLA PARTE del bimbo (misurato: ~40 gradi verso il bimbo a 0,7 m di lato) */}}}W.lx=p.x;`;
const srv = await startServer(), b = await launchBrowser();
const giro = async (caso, props, conta, fl, sec) => { let W; await apri(b, srv.address().port, caso, { props, sec, conta, flag: fl, pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__G19); return k(); }; } }); return W; };
const med = a => a.length ? a.reduce((s, x) => s + x, 0) / a.length : NaN;
const esito = {};
for (const [br, fl] of [['verde', []], ['rosso', ['__CPM_NO_G3819']], ['rossoE', ['__CPM_NO_G3819E']], ['rossoP', ['__CPM_NO_G4010']]]) {
  const A = await giro('ritiro', { modo: 'arrivo' }, contaA, fl, 8) || {};
  const bg = A.bg || { n: 0 }; delete A.bg;
  const okBG = bg.zaini === 0 && bg.n >= 30 && bg.mano / bg.n >= 0.95 && bg.giu / bg.n >= 0.9 && bg.pos >= 30 && bg.terra / bg.pos >= 0.95 && bg.tocco / bg.pos <= 0.02;
  console.log(`${br} A borsoni: zaini col petto ${bg.zaini} · in mano ${bg.n} (manico al polso ${(100 * bg.mano / (bg.n || 1)).toFixed(0)}% · braccio giu' ${(100 * bg.giu / (bg.n || 1)).toFixed(0)}%) · posati ${bg.pos || 0} (sul prato ${(100 * (bg.terra || 0) / (bg.pos || 1)).toFixed(0)}% · contro un piede ${(100 * (bg.tocco || 0) / (bg.pos || 1)).toFixed(0)}%) → ${okBG ? 'ok' : 'NO'}`);
  if (br === 'rossoE' || br === 'rossoP') { esito[br] = { A: okBG }; continue; }
  const R = Object.values(A).filter(r => !r.f && r.a.length > 40), av = med(R.map(r => med(r.a))), petto = R.filter(r => med(r.y) > 0.10).length;
  const F = Object.values(A).filter(r => r.f && r.a.length > 40), pettoF = F.filter(r => med(r.y) > 0.10).length;/* 3819d: chi e' arrivato non sta con le mani giunte al petto */
  const okA = okBG && R.length >= 3 && av <= 0.06 && petto === 0 && (br === 'rosso' || (F.length >= 3 && pettoF === 0));
  console.log(`${br} A ritiro arrivo: camminatori ${R.length} · mani avanti ${av.toFixed(3)} (<=0,06) · mani al petto ${petto} · fermi ${F.length}, mani al petto da fermi ${pettoF} → ${okA ? 'ok' : 'NO'}`);
  const Bm = await giro('estate3819', {}, contaB, fl, 6) || {};
  const avB = med(Bm.p ? Bm.p.a : []), gq = Bm.n ? Bm.g / Bm.n : 0, mq = Bm.mn ? (Bm.mt || 0) / Bm.mn : 0, okB = (Bm.n || 0) >= 20 && avB <= 0.06 && gq >= 0.15 && mq >= 0.5;
  console.log(`${br} B estate monti col bimbo: passi ${Bm.n || 0} · mani del padre avanti ${avB.toFixed(3)} (<=0,06) · guarda il bimbo ${(gq * 100).toFixed(0)}% (>=15%) · per mano ${(mq * 100).toFixed(0)}% (>=50%, polso del padre a meno di 20 cm dalle nocche del bimbo) → ${okB ? 'ok' : 'NO'}`);
  console.log('  assi ' + (Bm.ax || []).map(v => (v / (Bm.n || 1)).toFixed(2)).join(' '));
  if (!Bm.n) console.log('  gente: ' + (Bm.k || '-'));
  esito[br] = { A: okA, B: okB };
}
console.log(JSON.stringify(esito));
await b.close(); srv.close();
const ok = esito.verde.A && esito.verde.B && !esito.rosso.A && !esito.rosso.B && !esito.rossoE.A && !esito.rossoP.A; console.log(ok ? 'PASSEGGIO-3819 VERDE' : 'PASSEGGIO-3819 ROSSO'); process.exit(ok ? 0 : 1);
