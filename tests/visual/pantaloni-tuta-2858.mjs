/* [giro 2858 · PO-3085] LA RIGA SUI PANTALONI DELLA TUTA. La giacca ha la riga del club lungo la manica, i pantaloni erano una macchia scura tinta unita.
   Si veste un corpo vero con la tuta, luce uniforme, vista di lato sulle due gambe: la riga del colore del club deve esserci in (quasi) ogni riga dell'immagine
   fra la vita e l'orlo, di larghezza regolare; di fronte non deve comparire all'interno della gamba. L'abito dei ruoli (stile) non la porta mai.
   Rosso __CPM_NO_G2858 (deve cadere). CPM_FOTO=<cartella> scrive la foto (sopra prima, sotto dopo; fronte, due lati, abito). */
import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async()=>{const T=THREE,W=400,H=600,pkg=await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'),re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(W,H);re.outputEncoding=T.sRGBEncoding;
const cv=document.createElement('canvas');cv.width=W*4;cv.height=H*2;const g=cv.getContext('2d'),M=[];
for(let r=0;r<2;r++){window.__CPM_NO_G2858=r===0;const fai=stile=>{const kit={shirt:'#8a1c2b',c2:'#ffd23c',shorts:'#8a1c2b',socks:'#8a1c2b',shoes:'#222222',pattern:'solid',...(stile?{stile,pantaloni:'#4a4238',camicia:'#e8e6df',scarpe:'#2a2622'}:{})};
const K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null);K._vesti573(av,'tuta',kit);const o=av.isObject3D?av:av.root||av.visualRoot,s=new T.Scene();s.background=new T.Color(0x3a6ea8);s.add(new T.HemisphereLight(0xffffff,0xffffff,1.1));s.add(o);
/* le gambe sole: la giacca e le mani coprirebbero il fianco */o.traverse(x=>{if(x.isMesh&&!/^Hyper(Leg|Shorts|Boots|Socks)/.test(x.material.name||''))x.visible=false});s.updateMatrixWorld(true);return{s,o}};
const tu=fai(null),ab=fai('giacca');const B={};tu.o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld),L=P('thigh_l'),R=P('thigh_r'),lat=L.clone().sub(R).setY(0).normalize(),dav=new T.Vector3().crossVectors(lat,new T.Vector3(0,1,0));
const pie=P('foot_l').y,alt=L.y-pie,m=L.clone().add(R).multiplyScalar(.5);m.y=pie+alt*.5;const h=alt*.66;
[[tu,dav],[tu,lat],[tu,lat.clone().negate()],[ab,lat]].forEach(([q,d],i)=>{const k=new T.OrthographicCamera(-h*W/H,h*W/H,h,-h,.01,50*alt);k.position.copy(m).addScaledVector(d,alt*6);k.lookAt(m);re.render(q.s,k);g.drawImage(re.domElement,i*W,r*H);
const D=g.getImageData(i*W,r*H,W,H).data,LA=[];let n=0,c=0,dentro=0;for(let y=70;y<510;y++){n++;let w=0;if(!i)for(let x=145;x<255;x++){const j=(y*W+x)*4;if(D[j]>120&&D[j+1]>90&&D[j+2]<D[j]*.6)dentro++}for(let x=0;x<W;x++){const j=(y*W+x)*4;if(D[j]>120&&D[j+1]>90&&D[j+2]<D[j]*.6)w++}if(w>=4){c++;LA.push(w)}}LA.sort((a,b)=>a-b);
M.push({arm:r?'verde':'rosso',vista:['fronte','sinistra','destra','abito'][i],righe:+(c/n).toFixed(3),largh:LA[LA.length>>1]||0,max:LA[LA.length-1]||0,dentro})})}
return{u:cv.toDataURL(),M}});
await b.close();srv.close();
if(process.env.CPM_FOTO)fs.writeFileSync(process.env.CPM_FOTO+'/pantaloni-2858.png',Buffer.from(u.u.split(',')[1],'base64'));
let ko=pe.length;for(const m of u.M){const lato=/sinistra|destra/.test(m.vista),ok=lato?m.righe>=0.97&&m.largh>=6&&m.max<=m.largh*2:m.vista==='abito'?m.righe===0:m.dentro===0,att=lato?m.arm==='verde':true;console.log(m.arm,JSON.stringify(m),ok?'ok':'cade');if(ok!==att)ko++}
console.log(ko?`ROSSO: ${ko} prove ${pe[0]||''}`:'VERDE: riga intera dalla vita all\'orlo su tutt\'e due le gambe, mai sugli abiti; il rosso cade');process.exit(ko?1:0);
