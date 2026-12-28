#!/usr/bin/env node
/* [giro 3311 · PO-3538] GUARDIANO: NESSUN TRIANGOLO SCURO NELLA PIEGA DEL GOMITO. Spogliatoio, secondo 9: i compagni applaudono da seduti, gomiti piegati. Primo piano di ogni gomito
   disegnato due volte nello stesso istante: com'e' nel gioco (A) e col giudizio di prima, dalla faccia del triangolo (B: attributo aV3311 a zero).
   Verde: almeno 3 gomiti dove B ha una macchia (>= 60 pixel piu' scuri di A di un terzo) e, in quei punti, A ha la luce della pelle attorno (rapporto >= 0,7) e nessun punto di A e' molto piu' scuro di B
   (escluso il quarto alto della foto: dentro l'orlo della manica si vede l'interno del braccio, che ora e' giustamente in ombra).
   «Molto piu' scuro» fino a 150 pixel: misurati 0-81 a braccio sano (il margine dell'ombra).
   Giro 3427: la foto si fa piu' da vicino (da 0,75 a 0,5 stature: 2,25 volte i pixel, tetto del margine d'ombra da 150 a 340), perche' cambiata la posa degli applausi le macchie erano scese sotto i 60 pixel.
   Si guardano quattro istanti dell'applauso, non uno: la piega cambia con la mano.
   Rosso (__CPM_NO_G3311): l'attributo non c'e', A e B uguali. Uso: node gomito-luce-3311.mjs · CPM_SOLO=verde|rosso */
import { apri } from './braccia-passi-1610.mjs'; import { startServer, launchBrowser } from './lib/harness.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s)return;const S0=window.__B80;S0.k9=(S0.k9||0)+1;if(![150,190,230,270].includes(S0.k9))return;const R=S0.g3311=S0.g3311||{gomiti:[]};R.mesh=R.versi=0;P.s.updateMatrixWorld(true);
const v=q=>new THREE.Vector3().setFromMatrixPosition(q.matrixWorld),L=[],geo=new Set(),seen=new Set();P.s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const m=[].concat(o.material)[0];if(m&&m.name==='Material.001'){R.mesh++;const a=o.geometry.attributes.aV3311;if(a){R.versi++;geo.add(a);}}
 const r=o.skeleton.bones.find(q=>q.name==='pelvis');if(!r||seen.has(r))return;seen.add(r);const B={};r.traverse(q=>{if(q.isBone&&!B[q.name])B[q.name]=q;});if(B.head&&B.hand_l&&B.hand_r)L.push(B);});
const on=S0.on;S0.on=false;P.salta=false;const el=P.r.domElement,cam=new THREE.PerspectiveCamera(20,el.width/el.height,.01,500),cv=document.createElement('canvas');cv.width=el.width;cv.height=el.height;const cx=cv.getContext('2d');
const scatta=()=>{P.r.render(P.s,cam);cx.drawImage(el,0,0);return cx.getImageData(0,0,cv.width,cv.height).data;};
for(const B of L)for(const l of ['l','r']){const s=v(B['lowerarm_'+l]),pe=v(B.head).sub(v(B.pelvis)),H=pe.length()*1.75,f=new THREE.Vector3().crossVectors(pe,v(B.upperarm_r).sub(v(B.upperarm_l))).normalize();const to=v(B.ball_l||B.foot_l).sub(v(B.foot_l));if(f.dot(to)<0&&B.ball_l)f.negate();f.y=0;f.normalize();
 cam.position.copy(s).addScaledVector(f,H*.5);cam.position.y+=H*.08;cam.lookAt(s);cam.updateMatrixWorld(true);const A=scatta(),salva=[...geo].map(a=>a.array.slice());for(const a of geo){a.array.fill(0);a.needsUpdate=true;}const Z=scatta();[...geo].forEach((a,i)=>{a.array.set(salva[i]);a.needsUpdate=true;});
 let n=0,peggio=0,sa=0;const lu=(D,i)=>D[i]*.3+D[i+1]*.59+D[i+2]*.11,W=cv.width,q=[];for(let i=0;i<A.length;i+=4){const a=lu(A,i),b=lu(Z,i);if(b<a*.67&&a>40){n++;sa+=a;q.push(i>>2);}else if(a<b*.67&&b>40&&i>A.length/4)peggio++;}
 let sv=0,nv=0;const M=new Set(q);for(const i of q)for(const d of [-12,12,-12*W,12*W]){const j=i+d;if(j<0||j*4>=A.length||M.has(j))continue;const r=Z[j*4],g=Z[j*4+1],bb=Z[j*4+2];if(r>g*1.1&&g>bb&&r<255){sv+=lu(Z,j*4);nv++;}}R.gomiti.push([n,peggio,n&&nv?+((sa/n)/(sv/nv)).toFixed(2):null]);}
P.salta=true;S0.on=on;`;
const srv = await startServer(), b = await launchBrowser(), KO = [];
for (const br of ['verde', 'rosso'].filter(x => !process.env.CPM_SOLO || process.env.CPM_SOLO === x)) {
  const r = await apri(b, srv.address().port, 'spogliatoio', { flag: br === 'rosso' ? ['__CPM_NO_G3311'] : [], sec: 9.1, conta }), g = r.g3311 || { gomiti: [], versi: 0, mesh: 0 }, m = g.gomiti.filter(x => x[0] >= 60);
  const ok = !(r.pe || []).length && g.gomiti.length >= 8 && (br === 'verde' ? g.versi === g.mesh && m.length >= 3 && m.every(x => x[2] !== null && x[2] >= 0.7) && g.gomiti.every(x => x[1] < 340) : g.versi === 0 && !m.length);
  console.log(`${br} ${ok ? 'ok' : 'KO'}: ${g.gomiti.length} gomiti, ${g.versi}/${g.mesh} braccia col verso, ${m.length} macchie tolte · [pixel, peggiorati, luce/pelle] ${JSON.stringify(g.gomiti)} ${(r.pe || []).join(' ')}`); if (!ok) KO.push(br); }
await b.close(); srv.close(); console.log(KO.length ? `❌ gomito-luce-3311: ${KO.join(', ')}` : '✅ gomito-luce-3311: la piega del gomito ha la luce della pelle (rosso confermato)'); process.exit(KO.length ? 1 : 0);
