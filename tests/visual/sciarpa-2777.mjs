#!/usr/bin/env node
/* [giri 2777-2778 · PO-3004/3005] LA FOTO DELLA FIRMA (Antonio 25/12 «Occhio sempre alla naturalezza della braccia, mani» · «tutti i dettagli delle scene 3D»).
   Ultimi secondi della scena della firma, corpi veri, due eroi di statura diversa. Verde + rosso (__CPM_NO_G2777 · __CPM_NO_G2778):
   · SCIARPA: per ogni mano le punte di almeno tre dita stanno davanti al tessuto e sotto il bordo, le nocche dietro; polsi dell'eroe <= 50 gradi;
   · SPALLA: la mano del presidente sta sopra la tuta dell'eroe (ossa delle dita sopra la superficie), non dentro; polso <= 50. */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610;if(!P||!P.s)return;const M=window.__G77=window.__G77||{n:0};if(M.r)return;const T=THREE;let sc=null;P.s.traverseVisible(o=>{if(o.userData.sciarpa1019)sc=o;});if(!sc||++M.n<40)return;P.s.updateMatrixWorld(true);
 const C=[];P.s.traverse(o=>{if(o.isBone&&o.name==='pelvis'){const B={};o.traverse(b=>{B[b.name]=b;});if(B.hand_l)C.push(B);}});const g=(B,n)=>B[n].getWorldPosition(new T.Vector3());C.sort((a,b)=>g(a,'pelvis').x-g(b,'pelvis').x);const E=C[0],Q=C[1];
 const tesa=sc.children[0],gp=tesa.geometry.attributes.position,inv=tesa.matrixWorld.clone().invert(),D=['index','middle','ring','pinky'],R={mani:{},polsi:{}};
 const bordo=x=>{let y=-9,d=9;for(let i=0;i<gp.count;i++){const q=Math.abs(gp.getX(i)-x);if(q<d-1e-5||(q<d+1e-5&&gp.getY(i)>y)){d=q;y=gp.getY(i);}}return y;};
 const punta=(B,f,l)=>{const a=g(B,f+'_02_'+l),b=g(B,f+'_03_'+l);return b.clone().addScaledVector(b.clone().sub(a),0.75);};
 const polso=(B,l)=>{const e=g(B,'lowerarm_'+l),h=g(B,'hand_'+l),m=g(B,'middle_01_'+l);return +(h.clone().sub(e).angleTo(m.sub(h))*57.3).toFixed(0);};
 for(const l of ['l','r']){R.mani[l]=D.map(f=>{const p=punta(E,f,l).applyMatrix4(inv),k=g(E,f+'_01_'+l).applyMatrix4(inv);return {av:+(p.z*1000).toFixed(0),sotto:+((bordo(p.x)-p.y)*1000).toFixed(0),nocca:+(k.z*1000).toFixed(0)};});R.polsi['eroe '+l]=polso(E,l);}R.polsi.pres=polso(Q,'r');
 const V=[],v=new T.Vector3(),sp=g(E,'upperarm_r');P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton.bones.includes(E.pelvis))return;const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){if(p.getY(i)<1.2)continue;v.fromBufferAttribute(p,i);o.boneTransform(i,v);v.applyMatrix4(o.matrixWorld);if(v.y<sp.y+0.14&&v.distanceTo(sp)<0.3)V.push(v.clone());}});
 R.spalla=['hand_r',...D.map(f=>f+'_01_r'),...D.map(f=>f+'_02_r'),...D.map(f=>f+'_03_r')].map(n=>{const p=g(Q,n);let y=-9;for(const q of V)if(Math.hypot(q.x-p.x,q.z-p.z)<0.018&&q.y>y)y=q.y;return y>-9?+((p.y-y)*1000).toFixed(0):null;});M.r=R;`;
const srv = await startServer(), b = await launchBrowser(); let ok = true; const no = (c, m) => { if (!c) { ok = false; console.log('  ✗ ' + m); } };
async function braccio(rosso, avatarId) { let W = null;
  const r = await apri(b, srv.address().port, 'firma', { sec: 12, conta: CONTA, flag: rosso ? ['__CPM_NO_G2777', '__CPM_NO_G2778'] : [], props: { avatarId }, eti: 'sc', pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => ({ r: (window.__G77 || {}).r, e: (window.__CPM_F1019 || {}).errore, a: (window.__CPM_F1019 || {}).spalla2778 })).catch(() => null); return k(); }; } });
  no(!r.pe.length && W && W.r && !W.e, `misura mancata: ${r.pe.join('|')} ${JSON.stringify(W)}`); const R = (W && W.r) || { mani: { l: [], r: [] }, polsi: {}, spalla: [] };
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} avatar ${avatarId}\n  dita [davanti/sotto il bordo/nocca] mm: ` + ['l', 'r'].map(l => l + ' ' + R.mani[l].map(d => `${d.av}/${d.sotto}/${d.nocca}`).join(' ')).join(' · ') + `\n  polsi ${JSON.stringify(R.polsi)} · mano del presidente sopra la tuta (mm) ${R.spalla.join(' ')} · ${JSON.stringify(W && W.a)}`); return R; }
const prende = R => ['l', 'r'].every(l => R.mani[l].filter(d => d.av > 2 && d.sotto > 5 && d.nocca < 0).length >= 3), dentro = R => R.spalla.filter(x => x != null && x < 0).length, visti = R => R.spalla.filter(x => x != null).length;
for (const a of [3, 7]) { const v = await braccio(false, a); no(prende(v), 'verde: la sciarpa non e\' stretta'); no(Object.values(v.polsi).length === 3 && Object.values(v.polsi).every(x => x <= 50), 'verde: polso piegato'); no(visti(v) >= 6 && dentro(v) === 0, 'verde: mano del presidente dentro la spalla'); }
const x = await braccio(true, 3); await b.close(); srv.close(); no(!prende(x), 'rosso sciarpa: non e\' rosso'); no(x.polsi.pres > 65, 'rosso polso: non e\' rosso'); no(dentro(x) >= 3, 'rosso spalla: non e\' rosso');
console.log(ok ? '✅ sciarpa-2777 VERDE' : '❌ sciarpa-2777 ROSSO'); process.exit(ok ? 0 : 1);
