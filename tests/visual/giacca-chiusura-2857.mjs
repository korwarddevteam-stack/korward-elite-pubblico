/* [giro 2857 · PO-3084] LA GIACCA SI CHIUDE COME UNA GIACCA VERA. La chiusura correva sul centro del petto, dove la trama e' tagliata in due: usciva a
   pezzi, coi bottoni doppi. Si vestono giacca e camice su un corpo vero, luce uniforme, vista dritta sul petto: sotto lo
   scollo l'orlo si deve vedere in (quasi) ogni riga dell'immagine, tutto dalla parte destra di chi la veste.
   Rosso __CPM_NO_G2857 (deve cadere). CPM_FOTO=<cartella> scrive la foto (sopra prima, sotto dopo). */
import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async([ST,ZO])=>{const T=THREE,pkg=await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'),re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(500,500);re.outputEncoding=T.sRGBEncoding;const cv=document.createElement('canvas');cv.width=500*ST.length;cv.height=1000;const g=cv.getContext('2d');
for(let r=0;r<2;r++)for(let i=0;i<ST.length;i++){window.__CPM_NO_G2890=window.__CPM_NO_G2891=true;/* [giro 2890] la giacca ha un disegno nuovo: qui si giudica quello di allora, vale anche per camice e polo (2891) */window.__CPM_NO_G2857=r===0;const kit={stile:ST[i],shirt:'#5c7391',c2:'#b02a38',shorts:'#2b3140',socks:'#2b3140',camicia:'#e8e6df',pantaloni:'#4a4238',scarpe:'#2a2622',shoes:'#2a2622',pattern:'solid',banda:1};if(ST[i]==='camice')kit.shirt='#eef0f2';
const K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null);K._vesti573(av,'tuta',kit);const o=av.isObject3D?av:av.root||av.visualRoot;const s=new T.Scene();s.background=new T.Color(0x88aa99);s.add(new T.HemisphereLight(0xffffff,0x888888,1.1));const d=new T.DirectionalLight(0xffffff,.5);s.add(d);s.add(o);o.updateMatrixWorld(true);
const B={};o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld);const L=P('upperarm_l'),R=P('upperarm_r'),lat=L.clone().sub(R),w=lat.length();lat.setY(0).normalize();const dav=new T.Vector3().crossVectors(lat,new T.Vector3(0,1,0));if(P('ball_l').sub(P('foot_l')).setY(0).dot(dav)<0)dav.negate();const m=L.clone().add(R).multiplyScalar(.5);m.y-=w*.7;d.position.copy(dav).add(new T.Vector3(0,1,0));
const h=w*ZO,k=new T.OrthographicCamera(-h,h,h,-h,.01,50*w);k.position.copy(m).addScaledVector(dav,w*6);k.lookAt(m);re.render(s,k);g.drawImage(re.domElement,i*500,r*500)}
/* misura: righe fra scollo e orlo (240-395), colonne 205-295 */const M=[];for(let r=0;r<2;r++)for(let i=0;i<2;i++){const D=g.getImageData(i*500,r*500,500,500).data,l=(x,y)=>{const q=(y*500+x)*4;return .3*D[q]+.59*D[q+1]+.11*D[q+2]};let c=0,n=0;const X=[];
for(let y=245;y<395;y++){n++;let best=0,bx=0;for(let x=205;x<295;x++){const k=(l(x-6,y)+l(x+6,y))/2-Math.min(l(x,y),l(x+1,y));if(k>best){best=k;bx=x}}if(best>(i?8:14)){c++;X.push(bx)}}X.sort((a,b)=>a-b);
M.push({arm:r?'verde':'rosso',abito:ST[i],visibile:+(c/n).toFixed(2),x:X[X.length>>1]||0});}
return {u:cv.toDataURL(),M}},['giacca,camice,giubbotto'.split(','),0.9]);
await b.close();srv.close();
if(process.env.CPM_FOTO)fs.writeFileSync(process.env.CPM_FOTO+'/chiusura-2857.png',Buffer.from(u.u.split(',')[1],'base64'));
const ok=m=>m.visibile>=0.97&&m.x>=215&&m.x<=242;
let ko=pe.length;for(const m of u.M){const k=ok(m);console.log(m.arm,m.abito,JSON.stringify(m),k?'ok':'cade');if(k!==(m.arm==='verde'))ko++;}
console.log(ko?`ROSSO: ${ko} prove ${pe[0]||''}`:'VERDE: orlo intero, da una parte sola; il rosso cade');process.exit(ko?1:0);
