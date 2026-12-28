#!/usr/bin/env node
/* [giro 1710, Antonio 23/12 «al movimento del braccio e relativa posizione umana, in molte scene sembrano contorcersi»]
   GUARDIANO DELL'EROE SEDUTO in infermeria, in fisioterapia e in sala stampa (qui mani sul tavolo e nessun cartello: si giudicano collo e spalle) (sonda a passi braccia-passi-1610.mjs). Misure sulle ossa disegnate:
   inclinazione base del collo -> testa rispetto alla verticale, quota delle spalle sotto la base del collo, apertura laterale dei gomiti rispetto alle
   spalle (cm), polso lungo la coscia e sopra il suo asse (cm), cartello del reparto coperto dalla finestra (raggi dalla camera vera).
   VERDE: collo diritto, spalle su, gomiti stretti, mani appoggiate a meta' coscia. ROSSO __CPM_NO_G1710: la posa della clip. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const T=THREE,D=S.g1710=S.g1710||{n:0};if(++D.n!==60)return;P.s.updateMatrixWorld(true);const visti=new Set(),R=[];
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||visti.has(o.skeleton.bones[0]))return;visti.add(o.skeleton.bones[0]);const B={};o.skeleton.bones.forEach(b=>B[b.name]=b);if(!B.pelvis||!B.head||!B.thigh_l)return;for(let a=o;a;a=a.parent)if(a.userData&&a.userData.f2607)return;/* [giro 2627] si giudica l'eroe: il fisioterapista sullo sgabello ha la sua prova, fisio-mani-2627 */const p=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld);
 const cs=p('calf_l').sub(p('thigh_l'));if(cs.y<-0.2)return;/* in piedi */const X=p('thigh_l').sub(p('thigh_r'));X.y=0;X.normalize();const Z=new T.Vector3().crossVectors(X,new T.Vector3(0,1,0)),v=p('head').sub(p('neck_01')),sp=p('upperarm_l').add(p('upperarm_r')).multiplyScalar(0.5),q={collo:Math.atan2(v.dot(Z),v.y)*57.2958,spalle:100*(p('neck_01').y-sp.y)};
 for(const l of ['l','r']){const sg=l==='l'?1:-1,A=p('thigh_'+l),u=p('calf_'+l).sub(A).normalize(),h=p('hand_'+l).sub(A),k=h.dot(u);q['gomito_'+l]=100*sg*p('lowerarm_'+l).sub(p('upperarm_'+l)).dot(X);q['lungo_'+l]=100*k;q['sopra_'+l]=100*(h.y-u.y*k);}
 for(const k in q)q[k]=+q[k].toFixed(1);R.push(q);});D.r=R;
const c=P.s.getObjectByName('cartello1710');if(c){const e=P.c.getWorldPosition(new T.Vector3()),alt=[];P.s.traverseVisible(o=>{if(o.isMesh&&!o.isSkinnedMesh&&o!==c)alt.push(o);});let n=0,cop=0;for(let i=1;i<20;i++)for(let j=1;j<4;j++){const w=c.localToWorld(new T.Vector3(-1.3+2.6*i/20,-0.2+0.4*j/4,0)),d=w.sub(e),L=d.length();n++;const rc=new T.Raycaster(e,d.normalize(),0.05,L-0.005);if(rc.intersectObjects(alt,false).length)cop++;}D.cartello=+(cop/n).toFixed(2);}`;
const srv = await startServer(), b = await launchBrowser(), port = srv.address().port, R = {};
for (const sc of ['infermeria', 'fisio', 'sala']) { const [v, r] = await Promise.all([['v', []], ['r', ['__CPM_NO_G1710', '__CPM_NO_G3391'/* giro 3391: il cartello e' piu' corto, il rosso vuole quello lungo */, '__CPM_NO_G2019'/* dal giro 2019 la quota delle spalle la tiene la regola unica */]]].map(([e, flag]) => apri(b, port, sc, { sec: 4, eti: '-g1710' + e, flag, conta: CONTA })));
  const f = q => ({ ...((q.g1710 || {}).r || [])[0], quanti: ((q.g1710 || {}).r || []).length, cartello: (q.g1710 || {}).cartello, pe: (q.pe || []).length }); R[sc] = [f(v), f(r)]; }
/* [giro 2626] braccio rosso dei gomiti: con l'apertura delle altre scene sedute (__CPM_NO_G2626) tornano oltre i 4 cm */
const g26 = await apri(b, port, 'infermeria', { sec: 4, eti: '-g2626r', flag: ['__CPM_NO_G2626'], conta: CONTA }), GR = ((g26.g1710 || {}).r || [])[0] || {};
await b.close(); srv.close();
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
for (const sc in R) { const [V, Q] = R[sc], tav = sc === 'sala', CV = tav ? 33 : 42, CR = tav ? 40 : 45; /* in sala stampa lo sguardo ai giornalisti alza gia' la testa: soglie sue */ if (tav) V.cartello = 0; console.log(`  ${sc} verde: ${JSON.stringify(V)}\n  ${sc} rosso: ${JSON.stringify(Q)}`); const gm = q => Math.max(q.gomito_l, q.gomito_r);
  ok(V.quanti === 1 && Q.quanti === 1 && !V.pe && V.cartello != null, `${sc}: giudicato un corpo seduto e il cartello, errori ${V.pe}`);
  ok(V.collo <= CV, `${sc} VERDE collo a ${V.collo} gradi (<= ${CV})`);
  ok(V.spalle <= 14, `${sc} VERDE spalle ${V.spalle} cm sotto la base del collo (<= 14)`);
  if (!tav) ok(gm(V) <= 4, `${sc} VERDE gomiti di lato di ${gm(V)} cm (<= 4)`);
  if (!tav) for (const l of ['l', 'r']) ok(V['lungo_' + l] >= 22 && V['lungo_' + l] <= 38 && V['sopra_' + l] >= 11 && V['sopra_' + l] <= 20, `${sc} VERDE mano ${l} sulla coscia: ${V['lungo_' + l]} cm dall'anca (22-38), ${V['sopra_' + l]} sopra l'osso (11-20)`);
  if (!tav) ok(V.cartello <= 0.05, `${sc} VERDE cartello coperto per ${V.cartello} (<= 0,05)`);
  ok(Q.collo > CR && Q.spalle > 15.5 && (tav || Q.cartello > 0.2), `${sc} ROSSO __CPM_NO_G1710: collo ${Q.collo} (> ${CR}), spalle ${Q.spalle} (> 15,5), ${tav ? 'come nella clip' : `cartello coperto ${Q.cartello} (> 0,2)`}`); }
ok(Math.max(GR.gomito_l, GR.gomito_r) > 4, `infermeria ROSSO __CPM_NO_G2626: gomiti di lato di ${Math.max(GR.gomito_l, GR.gomito_r)} cm (> 4)`);
console.log(why.length ? '\n❌ SEDUTO-1710: FALLITO' : '\n✅ SEDUTO-1710: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
