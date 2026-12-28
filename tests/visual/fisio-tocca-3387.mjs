#!/usr/bin/env node
/* [giro 3387 · PO-3614] LE MANI DEL FISIOTERAPISTA TOCCANO LA GAMBA (scena vera di fisioterapia, corpi accesi, orologio finto a 1/30 s), a 3, 5 e 7 secondi.
   MANI   ogni mano ha almeno due punte su quattro entro 2 cm dalla gamba o dalla fascia disegnate (verde 4 su 4 mani-momento; rosso: la mano bassa e la alta nessuna punta);
   POLSI  i due polsi stanno ad almeno 8 cm (rosso: meno di 8, una manica dentro l'altra);
   CAVI   i due cavi dello stimolatore non passano attraverso il fisioterapista: nessun punto dell'asse entro 4 mm dalla sua superficie (rosso: lo attraversano).
   Uso: node fisio-tocca-3387.mjs (~30 s). Rosso __CPM_NO_G3387 */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const conta = `const P=window.__P1610;if(!P||!P.s)return;const t=(P.t-(window.__B80.t0||0))/1000,W=window.__W3387=window.__W3387||[],T=[3,5,7];if(W.length>=3||t<T[W.length])return;P.s.updateMatrixWorld(true);
 let M=null,E=null,F=null;const C=[];P.s.traverse(o=>{if(o.userData.f2607)M=o;if(o.userData.n2441==='fascia')F=o;if(o.isMesh&&o.geometry.type==='TubeGeometry'&&/^(ef4444|3b82f6)$/.test(o.material.color.getHexString()))C.push(o);});if(!M||!F||C.length!==2){W.push({ko:'mancano '+[!!M,!!F,C.length].join()});return;}
 P.s.traverseVisible(o=>{if(!E&&o.isSkinnedMesh){let a=o;while(a.parent&&a.parent!==P.s)a=a.parent;if(a!==M)E=a;}});const N={};M.traverse(o=>{if(o.isBone&&!N[o.name])N[o.name]=o;});const V=()=>new THREE.Vector3(),p=n=>N[n].getWorldPosition(V());
 const c=new THREE.Box3().setFromObject(F).getCenter(V()),nube=_punti3358(E,c,0.22),q=F.geometry.attributes.position,I=F.geometry.index;for(let k=0;k<I.count;k+=3){const [a,b,d]=[0,1,2].map(e=>V().fromBufferAttribute(q,I.getX(k+e)));for(let i=0;i<=5;i++)for(let j=0;j<=5-i;j++){const z=5-i-j;nube.push((a.x*i+b.x*j+d.x*z)/5,(a.y*i+b.y*j+d.y*z)/5,(a.z*i+b.z*j+d.z*z)/5);}}
 const min=(L,v)=>{let m=9;for(let i=0;i<L.length;i+=3){const d=(L[i]-v.x)**2+(L[i+1]-v.y)**2+(L[i+2]-v.z)**2;if(d<m)m=d;}return Math.sqrt(m)*100;};
 const mani=['l','r'].map(l=>['index','middle','ring','pinky'].map(f=>{const b=p(f+'_02_'+l),e=p(f+'_03_'+l);return +min(nube,e.clone().add(e.clone().sub(b).multiplyScalar(0.8))).toFixed(1);}));
 const cavi=C.map(o=>{const g=o.geometry.attributes.position,R=[];for(let i=0;i<g.count;i+=6){const s=V();for(let k=0;k<5;k++)s.add(V().fromBufferAttribute(g,i+k));R.push(s.multiplyScalar(0.2).applyMatrix4(o.matrixWorld));}let n=0,m=9;for(let i=0;i+1<R.length;i++){const S=Math.ceil(R[i].distanceTo(R[i+1])/0.02),L=_punti3358(M,R[i].clone().lerp(R[i+1],0.5),R[i].distanceTo(R[i+1])/2+0.01);if(!L.length)continue;for(let k=0;k<S*5;k++){const d=min(L,R[i].clone().lerp(R[i+1],k/(S*5)));m=Math.min(m,d);if(d<0.4)n++;}}return [n,+m.toFixed(1)];});
 W.push({mani,polsi:+(p('hand_l').distanceTo(p('hand_r'))*100).toFixed(1),cavi});`;
const srv = await startServer(), b = await launchBrowser(); let ko = 0; const dice = [];
await Promise.all([false, true].map(async rosso => { let w = null; const n = rosso ? 'ROSSO' : 'verde';
  const r = await apri(b, srv.address().port, 'fisio', { sec: 7.6, eti: 'g3387' + (rosso ? 'r' : 'v'), flag: rosso ? ['__CPM_NO_G3387'] : [], conta, foto: [], pagina: async p => { const c = p.context(), k = c.close.bind(c); c.close = async () => { w = await p.evaluate(() => window.__W3387 || null).catch(() => null); return k(); }; } });
  if (!w || w.length < 3 || w.some(x => x.ko)) { ko++; dice.push(`✗ ${n}: NON GIUDICATO ${JSON.stringify(w)} ${r.pe.join('|')}`); return; }
  const mani = w.every(x => x.mani.every(m => m.filter(d => d <= 2).length >= 2)), polsi = w.every(x => x.polsi >= 8), cavi = w.every(x => x.cavi.every(c => c[0] === 0)), ok = rosso ? !mani && !polsi && !cavi : mani && polsi && cavi && !r.pe.length;
  if (!ok) ko++; dice.push(`${ok ? '✓' : '✗'} ${n}: mani ${mani} · polsi ${polsi} · cavi ${cavi} · ${w.map(x => `punte ${x.mani.map(m => m.join('/')).join(' e ')} cm, polsi ${x.polsi}, cavi [punti dentro, minimo cm] ${JSON.stringify(x.cavi)}`).join(' | ')} ${r.pe.join('|')}`); }));
await b.close(); srv.close(); console.log(dice.join('\n')); console.log(ko ? '✗ fisio-tocca-3387' : '✅ fisio-tocca-3387'); process.exit(ko ? 1 : 0);
