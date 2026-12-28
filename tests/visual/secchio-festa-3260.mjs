/* [giro 3260 · PO-3487] GUARDIANO: festa nello spogliatoio, il secchio dopo la gavettonata. Corpi accesi, orologio di scena a 1/30 s; si misura da quando il secchio, versata l'acqua, riscende.
     A  vuoto, in mano, sta fuori dai corpi: nessun vertice di maglia o pantaloncini oltre 4 cm dentro la parete (prima 10; ora 2)
     B  lasciato, cade: mai oltre 20 cm in un fotogramma (prima 106; ora 15) e alla fine sta a terra
   Braccio rosso __CPM_NO_G3260.     Uso: node secchio-festa-3260.mjs (~30 s) */
import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610,S=window.__B80;if(!P.s||!S.on)return;const T=THREE,D=S.g3260=S.g3260||{su:0,n:0,corpi:0,dentro:0,salto:0,y:null,pr:null};P.s.updateMatrixWorld(true);let se=null;const pelli=[];
  P.s.traverseVisible(o=>{if(o.isSkinnedMesh)pelli.push(o);else if(o.isMesh&&o.geometry.parameters&&o.geometry.parameters.radiusTop===0.17&&o.geometry.parameters.radiusBottom===0.13)se=o;});if(!se)return;
  const w=new T.Vector3().setFromMatrixPosition(se.matrixWorld);if(w.y>1.9)D.su=1;if(D.su===1&&w.y<1.6)D.su=2;if(D.su!==2)return;D.n++;if(D.pr)D.salto=Math.max(D.salto,w.distanceTo(D.pr));D.pr=w.clone();D.y=w.y;
  if(D.n%3||w.y<0.5)return;const inv=se.matrixWorld.clone().invert(),sc=se.getWorldScale(new T.Vector3()).x,v=new T.Vector3(),c=new Set();
  for(const m of pelli){if(!/shirt|short/i.test(m.name+' '+(m.material&&m.material.name||'')))continue;c.add(m.skeleton);m.skeleton.update();const a=m.geometry.attributes.position;for(let i=0;i<a.count;i+=3){v.fromBufferAttribute(a,i);m.boneTransform(i,v);v.applyMatrix4(m.matrixWorld).applyMatrix4(inv);if(Math.abs(v.y)>0.14)continue;D.dentro=Math.max(D.dentro,(0.15+v.y/0.28*0.04-Math.hypot(v.x,v.z))*sc);}}D.corpi=Math.max(D.corpi,c.size);`;
const srv = await startServer(), b = await launchBrowser();
const [v, r] = await Promise.all([[], ['__CPM_NO_G3260']].map(async flag => { const q = await apri(b, srv.address().port, 'festa', { sec: 12, subito: true, eti: '-g3260' + flag.length, flag, conta }), g = q.g3260 || {}; return { fot: g.n || 0, corpi: g.corpi, dentro: +(g.dentro * 100).toFixed(1), salto: +(g.salto * 100).toFixed(1), y: g.y == null ? null : +g.y.toFixed(2), err: q.pe && q.pe[0] }; }));
await b.close(); srv.close(); console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const giud = [v, r].every(x => x.fot >= 60 && x.corpi >= 2 && !x.err && x.y < 0.3), A = v.dentro <= 4, B = v.salto <= 20, R = r.dentro > 8 && r.salto > 80, ok = giud && A && B && R;
console.log(`${ok ? '✅' : '❌'} secchio-festa-3260 · A fuori dai corpi ${A} · B cade ${B} · rosso separa ${R}${giud ? '' : ' · NON GIUDICATO'}`); process.exit(ok ? 0 : 1);
