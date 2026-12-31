/* [giro 2859 · PO-3086] I PANTALONI HANNO LE PIEGHE. Le gambe di tuta e completo erano due tubi lisci accanto a una giacca con le pieghe.
   Si vestono tuta e abito su un corpo vero, luce uniforme: la luce lungo la gamba deve muoversi a ginocchio, caviglia e coscia (pieghe), restare quasi ferma a
   meta' polpaccio, e la cucitura del fianco deve vedersi sull'abito. Rosso __CPM_NO_G2859 (tinta liscia, deve cadere). CPM_FOTO=<cartella> scrive la foto (sopra prima, sotto dopo). */
import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async()=>{const T=THREE,W=400,H=600,pkg=await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'),re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(W,H);re.outputEncoding=T.sRGBEncoding;
const cv=document.createElement('canvas');cv.width=W*4;cv.height=H*2;const g=cv.getContext('2d'),M=[];
for(let r=0;r<2;r++){window.__CPM_NO_G2859=r===0;window.__CPM_NO_G2895=true;window.__CPM_NO_G3987=true;/* giro 3987: qui si giudica il pantalone di prima *//* giro 2895: le cuciture vere della scarpa confonderebbero la prova «la cucitura dei pantaloni non scende sulla scarpa» */const fai=stile=>{const kit={shirt:'#8a1c2b',c2:'#ffd23c',shorts:'#8a1c2b',socks:'#8a1c2b',shoes:'#222222',pattern:'solid',...(stile?{stile,pantaloni:'#4a4238',camicia:'#e8e6df',scarpe:'#2a2622'}:{})};
const K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null);K._vesti573(av,'tuta',kit);const o=av.isObject3D?av:av.root||av.visualRoot,s=new T.Scene();s.background=new T.Color(0x3a6ea8);s.add(new T.HemisphereLight(0xffffff,0xffffff,1.1));s.add(o);
/* le gambe sole: la giacca e le mani coprirebbero il fianco */o.traverse(x=>{if(x.isMesh&&!/^Hyper(Leg|Shorts|Boots|Socks)/.test(x.material.name||''))x.visible=false});s.updateMatrixWorld(true);return{s,o}};
const tu=fai(null),ab=fai('giacca');const B={};tu.o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld),L=P('thigh_l'),R=P('thigh_r'),lat=L.clone().sub(R).setY(0).normalize(),dav=new T.Vector3().crossVectors(lat,new T.Vector3(0,1,0));
const pie=P('foot_l').y,alt=L.y-pie,m=L.clone().add(R).multiplyScalar(.5);m.y=pie+alt*.5;const h=alt*.66;
[[tu,dav],[tu,lat],[tu,lat.clone().negate()],[ab,lat]].forEach(([q,d],i)=>{const k=new T.OrthographicCamera(-h*W/H,h*W/H,h,-h,.01,50*alt);k.position.copy(m).addScaledVector(d,alt*6);k.lookAt(m);re.render(q.s,k);g.drawImage(re.domElement,i*W,r*H);
const D=g.getImageData(i*W,r*H,W,H).data,L=(x,y)=>{const j=(y*W+x)*4;return .3*D[j]+.59*D[j+1]+.11*D[j+2]},st=(x,y)=>{const j=(y*W+x)*4;return D[j+2]<=D[j]*1.05};
/* fascia y0..y1: per ogni colonna sulla stoffa, scarto medio della luce diviso la media (la riga gialla della tuta e' esclusa) */
const fascia=(y0,y1)=>{let S=0,n=0;for(let x=20;x<W-20;x+=3){const v=[];for(let y=y0;y<y1;y++){const j=(y*W+x)*4;if(!st(x,y)||D[j]>110)break;v.push(L(x,y))}if(v.length<y1-y0)continue;const m=v.reduce((a,c)=>a+c,0)/v.length;S+=Math.sqrt(v.reduce((a,c)=>a+(c-m)**2,0)/v.length)/m;n++}return n?+(S/n).toFixed(3):null};
let c=0,n=0;for(let y=120;y<500;y++){n++;let best=0;for(let x=30;x<W-30;x++){if(!st(x-5,y)||!st(x+5,y))continue;best=Math.max(best,1-2*L(x,y)/(L(x-5,y)+L(x+5,y)))}if(best>.15)c++}
let sc=0;for(let y=536;y<572;y++)for(let x=60;x<W-60;x++)if(st(x-5,y)&&st(x+5,y)&&1-2*L(x,y)/(L(x-5,y)+L(x+5,y))>.15){sc++;break}
M.push({arm:r?'verde':'rosso',vista:['tuta fronte','tuta sinistra','tuta destra','abito sinistra'][i],ginocchio:fascia(240,320),caviglia:fascia(465,515),polpaccio:fascia(385,430),cucitura:+(c/n).toFixed(2),scarpa:sc})})}
return{u:cv.toDataURL(),M}});
await b.close();srv.close();
if(process.env.CPM_FOTO)fs.writeFileSync(process.env.CPM_FOTO+'/pieghe-2859.png',Buffer.from(u.u.split(',')[1],'base64'));
let ko=pe.length;for(const m of u.M){const ok=m.ginocchio>=0.05&&m.caviglia>=0.05&&m.polpaccio<=0.03&&m.ginocchio<=0.25&&(m.vista!=='abito sinistra'||m.cucitura>=0.95&&m.scarpa<=12);console.log(m.arm,JSON.stringify(m),ok?'ok':'cade');if(ok!==(m.arm==='verde'))ko++}
console.log(ko?`ROSSO: ${ko} prove ${pe[0]||''}`:'VERDE: pieghe a ginocchio e caviglia, polpaccio liscio, cucitura sul fianco; il rosso cade');process.exit(ko?1:0);
