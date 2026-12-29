#!/usr/bin/env node
/* [giro 3315 · PO-3542] GUARDIANO: LA SPALLA DEL FISIOTERAPISTA. Seduto sullo sgabello, secondi 3 e 7: di quanti gradi ogni omero si e' spostato dalla posa di costruzione, rispetto alla clavicola.
   Verde: tutte e due le braccia sotto 110 gradi (la maglia piega senza spigolo). Rosso (__CPM_NO_G3315): il braccio sinistro oltre 125, passava di la' dal mezzo del petto.
   Uso: node spalla-fisio-3315.mjs · CPM_SOLO=verde|rosso */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s)return;const S0=window.__B80;S0.k9=(S0.k9||0)+1;if(S0.k9!==90&&S0.k9!==210)return;const R=S0.g3315=S0.g3315||[];P.s.updateMatrixWorld(true);const visti=new Set();
P.s.traverse(a=>{if(!a.userData||!a.userData.f2607)return;a.traverse(m=>{if(!m.isSkinnedMesh||!m.visible||!m.skeleton||visti.has(m.skeleton.bones[0]))return;visti.add(m.skeleton.bones[0]);const B=m.skeleton.bones,ix=n=>B.findIndex(b=>b.name===n),
 q=M=>new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(M)),q0=i=>q(new THREE.Matrix4().copy(m.skeleton.boneInverses[i]).invert());
 R.push(['l','r'].map(l=>{const c=ix('clavicle_'+l),u=ix('upperarm_'+l),ax=B[ix('lowerarm_'+l)].position.clone().normalize(),r0=q0(c).invert().multiply(q0(u)),r1=q(B[c].matrixWorld).invert().multiply(q(B[u].matrixWorld)),v=ax.clone().applyQuaternion(r0.invert().multiply(r1).normalize());return Math.round(Math.acos(Math.max(-1,Math.min(1,v.dot(ax))))*57.3);}));});});`;
const srv = await startServer(), b = await launchBrowser(), KO = [];
await Promise.all(['verde', 'rosso'].filter(x => !process.env.CPM_SOLO || process.env.CPM_SOLO === x).map(async br => {
  const r = await apri(b, srv.address().port, 'fisio', { flag: br === 'rosso' ? ['__CPM_NO_G3315'] : [], sec: 7.1, eti: '-g3315' + br, conta }), g = r.g3315 || [];
  const ok = !(r.pe || []).length && g.length >= 2 && (br === 'verde' ? g.every(x => x[0] <= 110 && x[1] <= 110) : g.every(x => Math.max(...x) >= 125));
  console.log(`${br} ${ok ? 'ok' : 'KO'}: [gradi omero sinistro, destro] ${JSON.stringify(g)} ${(r.pe || []).join(' ')}`); if (!ok) KO.push(br); }));
await b.close(); srv.close(); console.log(KO.length ? `❌ spalla-fisio-3315: ${KO.join(', ')}` : `✅ spalla-fisio-3315: ${process.env.CPM_SOLO ? 'braccio ' + process.env.CPM_SOLO + ' come atteso' : 'braccia davanti al petto (rosso confermato)'}`); process.exit(KO.length ? 1 : 0);
