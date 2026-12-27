#!/usr/bin/env node
/* [giro 1613 · PO-1840, Antonio 23/12 «al movimento del braccio e relativa posizione umana, in molte scene sembrano contorcersi»]
   GUARDIANO DEGLI AUTOGRAFI DA VICINO, sonda a passi di 1/30 s braccia-passi-1610.mjs, scena intera (13 s). Si misura a ogni passo:
   - SCIARPA: i vertici della sciarpa contro la base del collo, negli assi del corpo. I capi devono scendere sul petto (0,25-0,50 m sotto il collo),
     davanti (il busto si china: fino a 0,04 m dietro il collo) e non di lato (entro 0,19 m), e niente deve salire sopra il mento (0,12 m).
   - APPLAUSO: mani vicine (meno di 0,9 larghezze di spalle) all'altezza della faccia (oltre 0,1 larghezze sopra le spalle) = la gente si copre il volto.
   VERDE: sciarpe a posto, volti coperti sotto la soglia, polsi sotto i 100 gradi. ROSSO __CPM_NO_G1613: sciarpe di traverso e volti coperti.
   [giro 3175 · PO-3402] il rosso spegne anche il 2977: con l'omero piu' lungo le mani scendono da sole e il braccio rosso dava 6 volti coperti come il verde. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const T=THREE,D=S.g1613=S.g1613||{sc:[],ma:[]};const p=o=>new T.Vector3().setFromMatrixPosition(o.matrixWorld);
P.s.updateMatrixWorld(true);D.n=(D.n||0)+1;const visti=new Set();
P.s.traverseVisible(o=>{if(o.isSkinnedMesh){const k=o.skeleton,id=k._b80&&k._b80.id;if(id==null||visti.has(id))return;visti.add(id);const B=k._bb||(k._bb=Object.fromEntries(k.bones.map(b=>[b.name,b])));if(!B.upperarm_l||!B.hand_l||!B.middle_01_l)return;
 const ul=p(B.upperarm_l),ur=p(B.upperarm_r),hl=p(B.hand_l),hr=p(B.hand_r),sw=ul.distanceTo(ur);const w=(a,h,m)=>p(m).sub(h).angleTo(h.clone().sub(p(a)))*57.2958;
 D.ma.push([id,hl.distanceTo(hr)/sw,(hl.y+hr.y-ul.y-ur.y)/2/sw,Math.max(w(B.lowerarm_l,hl,B.middle_01_l),w(B.lowerarm_r,hr,B.middle_01_r))]);return;}
 if(!o.userData.sciarpa1023||D.n%10!==1)return;let nk=null,av=o;for(let q=o;q;q=q.parent){if(q.name==='neck_01')nk=q;if(q.name==='spine_03'&&!nk)q.traverse(z=>{if(z.name==='neck_01')nk=z;});if(!q.isBone&&q.children.some(z=>z.isSkinnedMesh)){av=q;break;}}
 if(!nk)return;const c=p(nk),qi=av.getWorldQuaternion(new T.Quaternion()).invert(),v=new T.Vector3();const V=[];o.traverse(m=>{if(!m.isMesh)return;const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld).sub(c).applyQuaternion(qi);V.push([v.x,v.y,v.z]);}});
 const y0=Math.min(...V.map(x=>x[1])),b=V.filter(x=>x[1]<y0+.06);D.sc.push([Math.max(...V.map(x=>x[1])),y0,Math.max(...V.map(x=>Math.abs(x[0]))),Math.min(...b.map(x=>x[2]))]);});`;
const srv = await startServer(), b = await launchBrowser();
const [EV, ER] = await Promise.all([['v', []], ['r', ['__CPM_NO_G1613', '__CPM_NO_G2977']]].map(([e, flag]) => apri(b, srv.address().port, 'autografi', { sec: 13, eti: '-g1613' + e, flag, conta: CONTA }))); await b.close(); srv.close();
const giudica = r => { const D = r.g1613 || { sc: [], ma: [] }; const storta = D.sc.filter(([su, giu, lato, av]) => su > 0.12 || giu > -0.25 || giu < -0.5 || lato > 0.19 || av < -0.04).length;
  const vicine = D.ma.filter(x => x[1] < 0.9); return { passi: D.n || 0, corpi: new Set(D.ma.map(x => x[0])).size, sciarpe: D.sc.length, storta, vicine: vicine.length, volto: vicine.filter(x => x[2] > 0.1).length, polso: Math.round(Math.max(0, ...D.ma.map(x => x[3]))), pe: (r.pe || []).length }; };
const V = giudica(EV), R = giudica(ER); console.log('  verde: ' + JSON.stringify(V)); console.log('  rosso: ' + JSON.stringify(R));
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.passi >= 300 && V.corpi >= 9 && V.sciarpe >= 80 && V.vicine >= 300 && !V.pe, `VERDE giudicato: passi ${V.passi}, corpi ${V.corpi}, letture di sciarpe ${V.sciarpe}, mani vicine ${V.vicine}, errori ${V.pe}`);
ok(V.storta === 0, `VERDE sciarpe sul petto: storte ${V.storta} (0)`);
ok(V.volto < R.volto * 0.5, `VERDE applausi davanti al petto: mani sulla faccia ${V.volto} contro ${R.volto} (meno della meta')`);
ok(V.polso < 105, `VERDE polsi: il piu' piegato ${V.polso} gradi (< 105)`);
ok(R.storta >= 40, `ROSSO __CPM_NO_G1613 sciarpe: storte ${R.storta} (>= 40)`);
ok(R.volto >= 120, `ROSSO __CPM_NO_G1613 applausi: mani sulla faccia ${R.volto} (>= 120)`);
console.log(why.length ? '\n❌ AUTOGRAFI-1613: FALLITO' : '\n✅ AUTOGRAFI-1613: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
