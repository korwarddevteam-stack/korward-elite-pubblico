#!/usr/bin/env node
/* [giro 3314 · PO-3541] GUARDIANO: DA SEDUTI LA MANO APPOGGIA SULLA COSCIA. Spogliatoio, secondo 3: per ogni corpo con le mani sulle cosce si misura, vertice per vertice, quanto la pelle della mano sta sopra
   la coscia disegnata (pantaloncino compreso). Verde: base del palmo entro 14 mm, nocche entro 32 mm, polpastrelli di indice medio e anello fra -6 e +7 mm.
   Rosso (__CPM_NO_G3314): almeno otto mani con la base del palmo oltre 22 mm e le nocche oltre 38 (toccano solo le punte). Uso: node mano-coscia-3314.mjs · CPM_SOLO=verde|rosso */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const SEC = 3, conta = `const P=window.__P1610;if(!P||!P.s)return;const S0=window.__B80;S0.k9=(S0.k9||0)+1;if(S0.k9!==${SEC * 30})return;const R=S0.g3314=[];P.s.updateMatrixWorld(true);P.s.traverseVisible(m=>{if(m.isSkinnedMesh&&m.skeleton)m.skeleton.update();});
P.s.traverse(o=>{if(!o.userData||!o.userData.m1884)return;const Q=_coscia1884(o),T=THREE;
for(const l of ['l','r']){const G={};o.traverse(m=>{if(!m.isSkinnedMesh||!m.visible||!m.skeleton)return;const g=m.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,ps=g.attributes.position,a=new T.Vector3(),v=new T.Vector3();const B=m.skeleton.bones.map((b,k)=>new T.Matrix4().multiplyMatrices(b.matrixWorld,m.skeleton.boneInverses[k]).multiply(m.bindMatrix));
for(let i=0;i<ps.count;i++){let bk=0,bw=-1,tot=0;const q=[si.getX(i),si.getY(i),si.getZ(i),si.getW(i)],w=[sw.getX(i),sw.getY(i),sw.getZ(i),sw.getW(i)];for(let k=0;k<4;k++){tot+=w[k];if(w[k]>bw){bw=w[k];bk=q[k];}}const n=m.skeleton.bones[bk].name;if(!new RegExp('^(hand|index|middle|ring|pinky|thumb|lowerarm)[a-z0-9_]*_'+l+'$').test(n))continue;v.set(0,0,0);for(let k=0;k<4;k++)if(w[k])v.addScaledVector(a.fromBufferAttribute(ps,i).applyMatrix4(B[q[k]]),w[k]/tot);(G[n.replace('_'+l,'')]=G[n.replace('_'+l,'')]||[]).push(Math.round((v.y-Q(v.x,v.z))*1000));}});
const m=n=>Math.min(...(G[n]||[999])),f=['index','middle','ring'].map(x=>m(x+'_03'));R.push([l,m('hand'),Math.max(m('index_01'),m('middle_01')),Math.min(...f),Math.max(...f)]);}});`;
const srv = await startServer(), b = await launchBrowser(), KO = [];
for (const br of ['verde', 'rosso'].filter(x => !process.env.CPM_SOLO || process.env.CPM_SOLO === x)) {
  const r = await apri(b, srv.address().port, 'spogliatoio', { flag: br === 'rosso' ? ['__CPM_NO_G3314'] : [], sec: SEC + .1, conta }), g = r.g3314 || [];
  const ok = !(r.pe || []).length && g.length >= 8 && (br === 'verde' ? g.every(x => x[1] <= 14 && x[2] <= 32 && x[3] >= -6 && x[4] <= 7) : g.filter(x => x[1] > 22 && x[2] > 38).length >= 8);
  console.log(`${br} ${ok ? 'ok' : 'KO'}: [mano, base del palmo mm, nocche mm, polpastrelli min e max mm] ${JSON.stringify(g)} ${(r.pe || []).join(' ')}`); if (!ok) KO.push(br); }
await b.close(); srv.close(); console.log(KO.length ? `❌ mano-coscia-3314: ${KO.join(', ')}` : '✅ mano-coscia-3314: da seduti il palmo e le dita appoggiano sulla coscia' + (process.env.CPM_SOLO ? '' : ' (rosso confermato)')); process.exit(KO.length ? 1 : 0);
