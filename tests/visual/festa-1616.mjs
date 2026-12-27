#!/usr/bin/env node
/* [giro 1616 · PO-1843, Antonio 23/12 «al movimento del braccio e relativa posizione umana, in molte scene sembrano contorcersi»]
   GUARDIANO DELLA FESTA NELLO SPOGLIATOIO, sonda a passi di 1/30 s braccia-passi-1610.mjs (16 s dall'apertura). Si misura:
   - APPLAUSO: mani vicine (meno di 0,9 larghezze di spalle) all'altezza della faccia (oltre 0,1 larghezze sopra le spalle);
   - SECCHIO: prima dell'alzata, i vertici dei corpi che cadono dentro il secchio (cono vero, dal suo fondo al suo bordo): a che profondita'.
   VERDE: volti scoperti e secchio fuori dai corpi. ROSSO __CPM_NO_G1616: mani in faccia e secchio nella pancia di chi lo porta. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const T=THREE,D=S.g1616=S.g1616||{ma:[],se:[],n:0};const p=o=>new T.Vector3().setFromMatrixPosition(o.matrixWorld);
P.s.updateMatrixWorld(true);D.n++;const visti=new Set(),pelli=[];let se=null,alza=false;P.s.traverseVisible(o=>{if(o.isMesh&&!o.isSkinnedMesh&&o.geometry.parameters&&o.geometry.parameters.radiusTop===0.17)alza=p(o);});if(alza&&alza.y>1.6)D.su=1;
P.s.traverseVisible(o=>{if(o.isMesh&&!o.isSkinnedMesh&&o.geometry.parameters&&o.geometry.parameters.radiusTop===0.17&&o.geometry.parameters.radiusBottom===0.13)se=o;if(!o.isSkinnedMesh)return;pelli.push(o);
 const k=o.skeleton,id=k._b80&&k._b80.id;if(id==null||visti.has(id))return;visti.add(id);const B=k._bb||(k._bb=Object.fromEntries(k.bones.map(b=>[b.name,b])));if(!B.upperarm_l||!B.hand_l)return;
 const ul=p(B.upperarm_l),ur=p(B.upperarm_r),hl=p(B.hand_l),hr=p(B.hand_r),sw=ul.distanceTo(ur);if(alza&&(hl.distanceTo(alza)<0.45||hr.distanceTo(alza)<0.45))return;/* [giro 3260] chi ha il secchio in mano lo alza, non applaude */D.ma.push([id,D.n,hl.distanceTo(hr)/sw,(hl.y+hr.y-ul.y-ur.y)/2/sw]);});
if(se&&!D.su&&D.n%6===0){const inv=se.matrixWorld.clone().invert(),sc=se.getWorldScale(new T.Vector3()).x,v=new T.Vector3(),alt=p(se).y,X={};
 for(const m of pelli){if(!/shirt|short|body|pant|legs/i.test(m.name+' '+(m.material&&m.material.name||'')))continue;const id=m.skeleton._b80&&m.skeleton._b80.id;m.skeleton.update();const a=m.geometry.attributes.position,c=m.getWorldPosition(new T.Vector3());let mx=0;
  for(let i=0;i<a.count;i+=3){v.fromBufferAttribute(a,i);m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld).applyMatrix4(inv);if(Math.abs(v.y)>0.14)continue;const r=0.15+v.y/0.28*0.04,d=(r-Math.hypot(v.x,v.z))*sc;if(d>mx){mx=d;}}
  X[id]=Math.max(X[id]||0,mx);}
 D.se.push([D.n,+alt.toFixed(2),X]);}`;
export async function misura1616(b, porta, eti, flag, extra) { return apri(b, porta, 'festa', { sec: 16, eti: '-g1616' + eti, flag, conta: CONTA, ...(extra || {}) }); }
if (process.argv[1] && process.argv[1].endsWith('festa-1616.mjs')) {
const srv = await startServer(), b = await launchBrowser();
const [EV, ER] = await Promise.all([['v', []], ['r', ['__CPM_NO_G1616', '__CPM_NO_G2977'/* l'omero piu' lungo del 2977 tiene giu' le mani anche da solo */]]].map(([e, f]) => misura1616(b, srv.address().port, e, f))); await b.close(); srv.close();
const giudica = r => { const D = r.g1616 || { ma: [], se: [], n: 0 }, vic = D.ma.filter(x => x[2] < 0.9), bas = D.se/* [giro 3260] solo prima dell'alzata: la scena parte con un ritardo variabile, il tempo fisso prendeva anche il secchio gia' vuoto (secchio-festa-3260) */;
  const per = {}; for (const [, , X] of bas) for (const k in X) per[k] = +Math.max(per[k] || 0, X[k]).toFixed(3);
  return { passi: D.n, corpi: new Set(D.ma.map(x => x[0])).size, vicine: vic.length, volto: vic.filter(x => x[3] > 0.1).length, secchio: bas.length, dentro: Math.max(0, ...Object.values(per)), per, pe: (r.pe || []).length }; };
const V = giudica(EV), R = giudica(ER); console.log('  verde: ' + JSON.stringify(V)); console.log('  rosso: ' + JSON.stringify(R));
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.passi >= 400 && V.corpi >= 7 && V.vicine >= 300 && V.secchio >= 8 && !V.pe, `VERDE giudicato: passi ${V.passi}, corpi ${V.corpi}, mani vicine ${V.vicine}, letture del secchio ${V.secchio}, errori ${V.pe}`);
ok(V.volto < R.volto * 0.4, `VERDE applausi davanti al petto: mani sulla faccia ${V.volto} contro ${R.volto} (meno del 40%)`);
ok(V.dentro < 0.03, `VERDE secchio fuori dai corpi: ${V.dentro} m (< 0,03)`);
ok(R.volto >= 200, `ROSSO __CPM_NO_G1616 applausi: mani sulla faccia ${R.volto} (>= 200)`);
ok(R.dentro > 0.08, `ROSSO __CPM_NO_G1616 secchio nella pancia: ${R.dentro} m (> 0,08)`);
console.log(why.length ? '\n❌ FESTA-1616: FALLITO' : '\n✅ FESTA-1616: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0); }
