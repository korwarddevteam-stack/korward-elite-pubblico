/* [giro 2890 · PO-3117] LA GIACCA DEL PRESIDENTE HA I RISVOLTI DI UNA GIACCA, NON IL BORDO DI UN CARDIGAN. Si veste un corpo vero (due livelli di dettaglio), luce uniforme, vista dritta sul petto.
   Il risvolto deve allargarsi dal bottone alla punta: larghezza in alto almeno 1,7 volte quella in basso, sui due lati (prima 1,1). E la cravatta si deve vedere intera a meta' petto.
   Rosso __CPM_NO_G2890, deve cadere.
   CPM_FOTO=<cartella> scrive la foto (sopra prima, sotto dopo). */
import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async()=>{const T=THREE,N=700,re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(N,N);re.outputEncoding=T.sRGBEncoding;const cv=document.createElement('canvas');cv.width=2*N;cv.height=2*N;const g=cv.getContext('2d'),M=[];
for(let r=0;r<2;r++)for(let i=0;i<2;i++){window.__CPM_NO_G2890=r===0;const pkg=await loadGLB(`./assets/cgtrader-review-lod${i}-kit-adapter.glb`),kit={...kitPres1902('#8a1c2b','#ffd23c'),shirt:'#4a5468'};/* blu piu' chiaro: si misura meglio */
const K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null);K._vesti573(av,'tuta',kit);const o=av.isObject3D?av:av.root||av.visualRoot,s=new T.Scene();s.background=new T.Color(0x88aa99);s.add(new T.HemisphereLight(0xffffff,0xffffff,1.6));s.add(o);o.updateMatrixWorld(true);
const B={};o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld),L=P('upperarm_l'),R=P('upperarm_r'),lat=L.clone().sub(R),w=lat.length();lat.setY(0).normalize();const dav=new T.Vector3().crossVectors(lat,new T.Vector3(0,1,0));if(P('ball_l').sub(P('foot_l')).setY(0).dot(dav)<0)dav.negate();const m=L.clone().add(R).multiplyScalar(.5);m.y-=w*.35;
const h=w*.62,k=new T.OrthographicCamera(-h,h,h,-h,.01,50*w);k.position.copy(m).addScaledVector(dav,w*6);k.lookAt(m);re.render(s,k);g.drawImage(re.domElement,i*N,r*N);
const D=g.getImageData(i*N,r*N,N,N).data,l=(x,y)=>{const q=(y*N+x)*4;return .3*D[q]+.59*D[q+1]+.11*D[q+2]};
/* stoffa della giacca: mediana a destra e a sinistra della stessa riga; risvolto = piu' chiaro di quella, camicia esclusa */const riga=(y,v)=>{const rif=l(350+v*165,y);let n=0;for(let x=8;x<150;x++){const c=l(350+v*x,y),q=(y*N+350+v*x)*4,blu=D[q+2]>D[q]*1.05;if(blu&&c>rif*1.10&&c<rif*1.8)n++}return n};
const med=(y0,v)=>{const a=[];for(let y=y0-8;y<=y0+8;y++)a.push(riga(y,v));return a.sort((p,q)=>p-q)[8]};
let rosso=0;for(let x=300;x<400;x++){const q=(330*N+x)*4;if(D[q]>D[q+1]*2)rosso++}
M.push({arm:r?'verde':'rosso',corpo:'lod'+i,alto:[med(225,-1),med(225,1)],basso:[med(400,-1),med(400,1)],cravatta:rosso})}
return{u:cv.toDataURL(),M}});await b.close();srv.close();
if(process.env.CPM_FOTO)fs.writeFileSync(process.env.CPM_FOTO+'/risvolti-2890.png',Buffer.from(u.u.split(',')[1],'base64'));
let ko=pe.length;for(const m of u.M){const ok=[0,1].every(j=>m.basso[j]>=15&&m.alto[j]>=1.7*m.basso[j])&&m.cravatta>=40;console.log(JSON.stringify(m),ok?'ok':'cade');if(ok!==(m.arm==='verde'))ko++}
console.log(ko?`ROSSO: ${ko} prove ${pe[0]||''}`:'VERDE: risvolti che si allargano fino alla punta sui due lati; il rosso cade');process.exit(ko?1:0);
