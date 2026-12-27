#!/usr/bin/env node
/* [giro 3124 · PO-3351] LE OMBRE DEI PIEDI SEGUONO IL PAVIMENTO CHE SI MUOVE. Sul pullman della parata il ponte dondola di 6 cm: le macchie sotto le scarpe restavano alla quota
   del primo fotogramma, quindi sparivano sotto il ponte o coprivano le scarpe di grigio. Per tutta la ripresa sul ponte: ogni macchia sta fra 0,5 e 3 cm sopra il ponte che le sta sotto.
   Rosso __CPM_NO_G3124 (girato qui dentro). */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s||!P.c)return;const W=window.__K3124=window.__K3124||{t0:P.t,n:0,mac:0,min:9,max:-9,male:0};const t=(P.t-W.t0)/1000;if(t<18.2||++W.n%6)return;const S=P.s,M=new THREE.Matrix4(),v=new THREE.Vector3(),F=[],R=new THREE.Raycaster();S.updateMatrixWorld(true);let I=null;
S.traverseVisible(o=>{if(o.name==='orme2900'){I=o;return;}if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.geometry.attributes.position&&!(o.material&&o.material.transparent)){let q=o,b=0;while(q){if(q.isBone)b=1;q=q.parent;}if(!b)F.push(o);}});if(!I)return;
for(let i=0;i<I.count;i++){I.getMatrixAt(i,M);v.setFromMatrixPosition(M);if(v.distanceTo(P.c.position)>7)continue;R.set(new THREE.Vector3(v.x,v.y+0.2,v.z),new THREE.Vector3(0,-1,0));R.far=0.45;const h=R.intersectObjects(F,false)[0];if(!h)continue;const d=v.y-h.point.y;W.mac++;W.min=Math.min(W.min,d);W.max=Math.max(W.max,d);if(d<0.005||d>0.03)W.male++;}`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0;
for (const rosso of [0, 1]) { let W = null;
  await apri(b, srv.address().port, 'parata', { sec: 23, conta, foto: [], props: { nome: 'Marco Ferrante' }, flag: rosso ? ['__CPM_NO_G3124'] : [], eti: '-3124', pagina: async p => { const c = p.context(), q = c.close.bind(c); c.close = async () => { W = await p.evaluate(() => window.__K3124).catch(() => null); return q(); }; } });
  const n = W ? W.mac : 0, ok = n >= 40 && (rosso ? W.male > n * 0.3 : W.male === 0); if (!ok) ko = 1;
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} ${ok ? 'ok' : 'NO'}: ${n} macchie sul ponte, da ${W ? (W.min * 100).toFixed(1) : '-'} a ${W ? (W.max * 100).toFixed(1) : '-'} cm sopra il pavimento, fuori posto ${W ? W.male : '-'}`); }
await b.close(); srv.close(); console.log(ko ? '✗ ombre-pullman-3124' : '✓ ombre-pullman-3124'); process.exit(ko);
