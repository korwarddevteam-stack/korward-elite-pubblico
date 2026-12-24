#!/usr/bin/env node
/* [giro 2184 · PO-2411 «migliora tutti i dettagli 3D»] GUARDIANO: LA MANICA DELLA TUTA NON TRAPELA SULLA MANO E IL POLSINO E' UN TAGLIO DRITTO (corpi veri, tifosi in tuta degli autografi, due bracci).
   Si legge la maschera della pelle della trama delle braccia (esposta sul banco con __CPM_T1105) contro la forma vera del braccio:
   1 · CUCITURA: lungo i bordi dei pezzi di mano nella trama, un punto e mezzo FUORI dal bordo: quota di campioni gia' color manica. Sullo schermo erano la riga tratteggiata scura dalla nocca al polso;
   2 · POLSINO: dentro i triangoli, dove la pelle diventa manica: quanto quel confine si scosta da un piano di traverso all'avambraccio (mm, dal 2 al 98 per cento dei punti). Il gradino e la scheggia di prima si vedono qui.
   Soglie scritte dopo la prima misura, in fondo. «Non giudicato» (nessun braccio, pochi campioni, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser } = await import('./lib/harness.mjs'), { apri } = await import('./braccia-passi-1610.mjs');
const conta = `const P0=window.__P1610;window.__n=(window.__n||0)+1;if(window.__n!==40)return;const T=THREE,R=[],visti=new Set();
P0.s.traverseVisible(o=>{const m=Array.isArray(o.material)?o.material[0]:o.material;if(!o.isSkinnedMesh||!m||m.name!=='Material.001'||!m.map||!m.map.userData||!m.map.userData.mano1105)return;const g=o.geometry,id=m.map.uuid+g.uuid;if(visti.has(id))return;visti.add(id);
 const {M,S,F}=m.map.userData.mano1105,P=g.attributes.position,U=g.attributes.uv,I=g.index.array,B=o.skeleton,inv=n=>new T.Vector3().setFromMatrixPosition(B.boneInverses[B.bones.findIndex(b=>b.name===n)].clone().invert()),W=new Float32Array(P.count),v=new T.Vector3(),A={};for(const s of ['l','r']){const H=inv('hand_'+s),E=inv('lowerarm_'+s);A[s]={H,u:H.clone().sub(E).normalize()};}
 for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(o.bindMatrix);const a=v.distanceTo(A.l.H)<v.distanceTo(A.r.H)?A.l:A.r;W[i]=v.sub(a.H).dot(a.u)*1000;}
 const pelle=(x,y)=>{const q=Math.max(0,Math.min(S-1,Math.floor(y)))*S+Math.max(0,Math.min(S-1,Math.floor(x)));return F&&F[q]?F[q]/255:M[q];};
 const lati=new Map(),K=i=>U.getX(i).toFixed(5)+','+U.getY(i).toFixed(5);for(let t=0;t<I.length;t+=3)for(let j=0;j<3;j++){const a=I[t+j],b=I[t+(j+1)%3],c=I[t+(j+2)%3],k=[K(a),K(b)].sort().join('|');lati.set(k,lati.has(k)?null:[a,b,c]);}
 let n=0,neri=0;for(const e of lati.values()){if(!e||Math.min(W[e[0]],W[e[1]])<25)continue;const [a,b,c]=e.map(i=>[U.getX(i)*S,U.getY(i)*S]),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<.5)continue;let nx=dy/l,ny=-dx/l;if((c[0]-a[0])*nx+(c[1]-a[1])*ny>0){nx=-nx;ny=-ny;}for(let k=0;k<8;k++){const s=(k+.5)/8;n++;if(pelle(a[0]+dx*s+nx*1.5,a[1]+dy*s+ny*1.5)<.5)neri++;}}
 const D=[];for(let t=0;t<I.length;t+=3){const q=[I[t],I[t+1],I[t+2]],w=q.map(i=>W[i]);if(Math.max(...w)<-60||Math.min(...w)>60)continue;const [a,b,c]=q.map(i=>[U.getX(i)*S,U.getY(i)*S]),den=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1]);if(Math.abs(den)<1e-6)continue;const dentro=(x,y)=>{const l1=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/den,l2=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/den,l3=1-l1-l2;return l1>=0&&l2>=0&&l3>=0?l1*w[0]+l2*w[1]+l3*w[2]:null;};
  for(let y=Math.floor(Math.min(a[1],b[1],c[1]));y<=Math.max(a[1],b[1],c[1]);y++)for(let x=Math.floor(Math.min(a[0],b[0],c[0]));x<=Math.max(a[0],b[0],c[0]);x++){const p=pelle(x,y);for(const [hx,hy] of [[1,0],[0,1]]){const p2=pelle(x+hx,y+hy);if((p<.5)===(p2<.5))continue;const f=(.5-p)/(p2-p),d=dentro(x+.5+hx*f,y+.5+hy*f);if(d!==null)D.push(d);}}}
 D.sort((a,b)=>a-b);R.push({vert:P.count,n,neri,punti:D.length,denti:D.length?D[Math.floor(D.length*.98)]-D[Math.floor(D.length*.02)]:0,dove:D.length?D[D.length>>1]:0});});window.salva2184(R);`;
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { let out = null; const r = await apri(b, srv.address().port, 'autografi', { sec: 2, eti: '-g2184' + (rosso ? 1 : 0), flag: ['__CPM_T1105', ...(rosso ? ['__CPM_NO_G2184'] : [])], conta, pagina: p => p.exposeFunction('salva2184', d => { out = d; }) }); return { out: out || [], err: r.pe || [] }; };
const [V, R] = await Promise.all([gira(false), gira(true)]); await b.close(); srv.close();
const sunto = o => ({ q: o.reduce((a, x) => a + x.neri, 0) / (o.reduce((a, x) => a + x.n, 0) || 1), d: Math.max(0, ...o.map(x => x.denti)) }), v = sunto(V.out), q = sunto(R.out);
const dire = (o, s) => `${o.length} braccia: color manica appena fuori dalla mano ${(s.q * 100).toFixed(1)} %, polsino che si scosta dal piano ${s.d.toFixed(1)} mm (${o.map(x => `${x.vert}p ${x.neri}/${x.n} · ${x.denti.toFixed(1)} mm a ${x.dove.toFixed(0)}`).join('; ')})`;
console.log('[mano-2184] ROSSO (__CPM_NO_G2184): ' + dire(R.out, q)); console.log('[mano-2184] VERDE: ' + dire(V.out, v));
if (V.err.length || R.err.length || V.out.length < 2 || R.out.length !== V.out.length || [...V.out, ...R.out].some(x => x.n < 200 || x.punti < 20)) { console.log('NON GIUDICATO = rosso ' + (V.err[0] || R.err[0] || '')); process.exit(1); }
const okV = v.q <= .01 && v.d <= 3, okR = q.q >= .3 && q.d >= 8; console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
