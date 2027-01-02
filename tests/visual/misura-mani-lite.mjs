#!/usr/bin/env node
/* Sonda: la lite nello spogliatoio, scelta «Mi metto in mezzo». Quanto entrano nei corpi dei due compagni le mani dell'eroe?
   Per ogni fotogramma misurato: per ogni punto della mano dell'eroe (polso, nocche, punte) la profondita' dentro il busto del compagno piu' vicino,
   con la superficie letta dai vertici disegnati del busto (vertici legati a bacino, spina, collo, clavicole) nel settore d'angolo attorno all'asse del busto.
   Uso: node misura-mani-lite.mjs [nomi A,B,C,D separati da |] · CPM_FLAG=... · CPM_FOTO=1 foto zoom · CPM_T1 (secondo della scelta, 2) */
import fs from 'node:fs';
import { apri } from './braccia-passi-1610.mjs'; import { SCENE } from './zfight-scene-1241.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const E = process.env, T1 = +(E.CPM_T1 || 2);
const club = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const serie = (E.CPM_NOMI || 'Sergi Busquet,Tiago Damião,Luca Pacheco,Ivo Kone').split('|');
const conta = `const P=window.__P1610;if(!P||!P.s||!P.t)return;const W=window.__K9=window.__K9||{f:[],n:0,w:0};const S0=window.__CPM_S2576;if(!S0||S0.corpi<5){window.__CPM_S2576_T=0;W.w++;return;}W.n++;window.__CPM_S2576_T=W.n/30;if(W.n%3)return;
const T=THREE,v=new T.Vector3(),corpi=[];P.s.updateMatrixWorld(true);const vis=new Set();
P.s.traverseVisible(o=>{if(!o.isSkinnedMesh)return;const bn={};for(const x of o.skeleton.bones)bn[x.name]=x;if(!bn.pelvis||!bn.spine_03)return;let c=corpi.find(k=>k.pelvis===bn.pelvis);if(!c){c={pelvis:bn.pelvis,B:bn,m:[]};corpi.push(c);}c.m.push(o);});
let eroe=W.eroe?corpi.find(c=>c.pelvis===W.eroe):null;if(!eroe){const E0=new T.Vector3(0.10,0,-1.72);let dm=9;for(const c of corpi){const p=c.pelvis.getWorldPosition(new T.Vector3());const d=Math.hypot(p.x-E0.x,p.z-E0.z);if(d<dm){dm=d;eroe=c;}}if(eroe)W.eroe=eroe.pelvis;}
const ord=W.ord||(W.ord=corpi.filter(c=>c!==eroe).map(c=>[c.pelvis,c.pelvis.getWorldPosition(new T.Vector3()).x]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]));
if(!eroe)return;const out={t:+(W.n/30).toFixed(2),m:{}};const RX=/^(pelvis|spine_0[1-5]|neck_0[12]|clavicle_[lr])$/;
const chi=c=>c===eroe?'E':'c'+ord.indexOf(c.pelvis);
for(const X of corpi){const punti=[];for(const l of ['l','r'])for(const n of ['hand_','middle_01_','middle_03_','index_03_','pinky_03_','thumb_03_']){const b=X.B[n+l];if(b)punti.push([chi(X)+l+':'+n,b.getWorldPosition(new T.Vector3())]);}
for(const l of ['l','r']){const a=X.B['middle_02_'+l],b=X.B['middle_03_'+l];if(a&&b){const pa=a.getWorldPosition(new T.Vector3()),pb=b.getWorldPosition(new T.Vector3());punti.push([chi(X)+l+':punta',pb.clone().addScaledVector(pb.clone().sub(pa),0.9)]);}}
for(const c of corpi){if(c===X)continue;const ax=c.B.spine_03.getWorldPosition(new T.Vector3());
  const vicini=punti.filter(([k,p])=>Math.hypot(p.x-ax.x,p.z-ax.z)<0.45&&p.y>ax.y-0.55&&p.y<ax.y+0.35);if(!vicini.length)continue;
  const sup=vicini.map(()=>0);
  for(const m of c.m){const g=m.geometry,pos=g.attributes.position,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,bones=m.skeleton.bones;if(!pos||!si)continue;
    for(let i=0;i<pos.count;i++){let bi=si.getX(i),bw=sw.getX(i);if(sw.getY(i)>bw){bi=si.getY(i);bw=sw.getY(i);}if(sw.getZ(i)>bw){bi=si.getZ(i);bw=sw.getZ(i);}const bb=bones[bi];if(!bb||!RX.test(bb.name))continue;
      v.fromBufferAttribute(pos,i);m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld);
      vicini.forEach(([k,p],j)=>{if(Math.abs(v.y-p.y)>0.035)return;const a1=Math.atan2(v.z-ax.z,v.x-ax.x),a2=Math.atan2(p.z-ax.z,p.x-ax.x);let da=Math.abs(a1-a2);if(da>Math.PI)da=2*Math.PI-da;if(da>0.16)return;const r=Math.hypot(v.x-ax.x,v.z-ax.z);if(r>sup[j])sup[j]=r;});}}
  vicini.forEach(([k,p],j)=>{if(!sup[j])return;const d=sup[j]-Math.hypot(p.x-ax.x,p.z-ax.z);const kk=k+'>'+chi(c);const q=out.m[kk];if(q==null||d>q)out.m[kk]=+d.toFixed(3);});}}
W.m62=window.__CPM_S2576&&window.__CPM_S2576.mani4162;W.f.push(out);`;
const srv = await startServer(), b = await launchBrowser();
const nomi = serie.map((n, i) => ({ name: n, jerseyNum: [14, 24, 23, 8][i] }));
SCENE.lite9 = ['StaffStage2576', { tipo: 'lite', liv: 1, variante: 0, club, avatarId: +(E.CPM_AV || 3), nome: 'Antonio Vairo', heroNum: 77, val: { num: 77, insegna: 'Spogliatoio', due: nomi.slice(0, 2), altri: nomi.slice(2, 4), regia: { s: +(E.CPM_S || 0), t1: T1 } } }, 915];
let W = null; const foto = E.CPM_FOTO ? E.CPM_FOTO.split(',').map(Number) : [];
const r = await apri(b, srv.address().port, 'lite9', { sec: +(E.CPM_SEC || 8), conta, foto, zoom: E.CPM_ZOOM ? E.CPM_ZOOM.split(',').map(x => x === '-' ? null : +x) : null, dsf: 2, prepara: E.CPM_NOPREP ? null : serie.concat(['Antonio Vairo']), flag: (E.CPM_FLAG || '').split(',').filter(Boolean), eti: E.CPM_ETI || '', pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K9).catch(() => null); return q(); }; } });
await b.close(); srv.close();
const F = (W && W.f) || []; let max = { d: -9 }; const per = {};
for (const f of F) for (const [k, d] of Object.entries(f.m)) { if (d > max.d) max = { d, k, t: f.t }; const h = k.split(':')[0].slice(0,-1) + k.split('>')[1]; if (d > 0.005) per[h] = (per[h] || 0) + 1; }
const mx = {}; for (const f of F) for (const [k, d] of Object.entries(f.m)) { const h = k.split(':')[0].slice(0,-1) + k.split('>')[1]; if (!(mx[h] >= d)) mx[h] = d; } console.log((E.CPM_ETI||'verde')+' massimi per coppia (cm):', Object.entries(mx).map(([k, d]) => k + ' ' + (d * 100).toFixed(1)).join(' · '));
const dentro = F.filter(f => Object.values(f.m).some(d => d > 0.01)).length;
console.log(`errori ${r.pe.length ? r.pe[0] : 0} · fotogrammi misurati ${F.length} · con un punto oltre 1 cm dentro ${dentro} · peggiore ${(max.d * 100).toFixed(1)} cm (${max.k}, t ${max.t}) · per mano ${JSON.stringify(per)}`);
if (E.CPM_TUTTO) for (const f of F) if (Math.abs(f.t - +E.CPM_TUTTO) < 0.06) console.log(f.t, JSON.stringify(f.m));
if (E.CPM_DUMP) for (const f of F) { const w = Object.entries(f.m).sort((a, c) => c[1] - a[1])[0]; if (w) console.log(f.t, w[0], (w[1] * 100).toFixed(1)); }
console.log((E.CPM_ETI||'verde')+' testimone',JSON.stringify(W&&W.m62));const eroeMax = Math.max(-9, ...Object.entries(mx).filter(([k]) => k.startsWith('E')).map(([, d]) => d)); console.log('RIS ' + JSON.stringify({ eroeMax, fot: F.length, err: r.pe.length, mani: W && W.m62 }));
if (!E.CPM_ZITTO) console.log(r.files.join('\n'));
