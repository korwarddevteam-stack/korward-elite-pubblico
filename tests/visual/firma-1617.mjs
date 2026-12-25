#!/usr/bin/env node
/* [giro 1617 · PO-1844, Antonio 23/12 «al movimento del braccio e relativa posizione umana» · scene 3D credibili]
   GUARDIANO DELLA FOTO DELLA FIRMA (sonda a passi braccia-passi-1610.mjs, telefono 412x915, ultimi secondi della scena):
   - QUADRO: la sciarpa intera e le teste intere dei due stanno nel quadro (coordinate di schermo fra -1 e 1);
   - POLLICI: nessuna falange dell'eroe davanti al tessuto dentro la sciarpa (prima il pollice bucava il nome del club).
   VERDE tutto dentro e pollici dietro · ROSSO __CPM_NO_G1617 sciarpa tagliata e pollici fuori. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const CONTA = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const T=THREE;let sc=null;P.s.traverseVisible(o=>{if(o.userData.sciarpa1019)sc=o;});if(!sc)return;const D=S.g1617=S.g1617||{n:0,sc:0,te:0,po:-9};if(++D.n<20||D.n%10)return;D.let=(D.let||0)+1;
P.s.updateMatrixWorld(true);P.c.updateMatrixWorld(true);const v=new T.Vector3();
sc.traverse(m=>{if(!m.isMesh)return;const a=m.geometry.attributes.position;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(m.matrixWorld).project(P.c);D.sc=Math.max(D.sc,Math.abs(v.x));}});
const inv=sc.matrixWorld.clone().invert(),vis=new Set();P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||vis.has(o.skeleton))return;vis.add(o.skeleton);for(const b of o.skeleton.bones){if(b.name==='head')for(const s of [-.12,.12]){v.setFromMatrixPosition(b.matrixWorld);v.x+=s;v.project(P.c);D.te=Math.max(D.te,Math.abs(v.x));}
 /* [giro 2777] le dita ora passano davanti e stringono il bordo (le giudica sciarpa-2777): dietro il tessuto resta il pollice */if(!/^thumb_0[23]_[lr]$/.test(b.name))continue;v.setFromMatrixPosition(b.matrixWorld);const q=new T.Vector3().setFromMatrixPosition(b.parent.matrixWorld);v.addScaledVector(q.sub(v).negate(),0.7).applyMatrix4(inv);if(Math.abs(v.x)<0.45&&Math.abs(v.y)<0.075)D.po=Math.max(D.po,v.z);}});`;
const srv = await startServer(), b = await launchBrowser();
const [V, R] = (await Promise.all([['v', []], ['r', ['__CPM_NO_G1617']]].map(([e, flag]) => apri(b, srv.address().port, 'firma', { sec: 14, eti: '-g1617' + e, flag, foto: [13.5], conta: CONTA })))).map(r => ({ letture: 0, ...(r.g1617 || {}), pe: (r.pe || []).length })); await b.close(); srv.close();
console.log('  verde: ' + JSON.stringify(V)); console.log('  rosso: ' + JSON.stringify(R));
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.let >= 8 && !V.pe, `VERDE giudicato: letture ${V.let}, errori ${V.pe}`);
ok(V.sc <= 1 && V.te <= 1, `VERDE quadro: sciarpa fino a ${(+V.sc).toFixed(2)}, teste fino a ${(+V.te).toFixed(2)} (<= 1)`);
ok(V.po < 0, `VERDE pollici dietro il tessuto: il piu' avanti a ${(+V.po).toFixed(3)} m (< 0)`);
ok(R.sc > 1.1, `ROSSO __CPM_NO_G1617 sciarpa tagliata: ${(+R.sc).toFixed(2)} (> 1,1)`);
ok(R.po > 0.005, `ROSSO __CPM_NO_G1617 pollice oltre il tessuto: ${(+R.po).toFixed(3)} m (> 0,005)`);
console.log(why.length ? '\n❌ FIRMA-1617: FALLITO' : '\n✅ FIRMA-1617: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
