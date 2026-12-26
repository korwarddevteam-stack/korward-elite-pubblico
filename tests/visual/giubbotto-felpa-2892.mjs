/* [giro 2892 · PO-3119] GIUBBOTTO, FELPA E MAGLIONE DISEGNATI COME VERI. Un corpo vero per capo, luce uniforme, vista dritta sul davanti. Giubbotto: l'apertura si allarga salendo (almeno 1,3 volte) e ha la
   cerniera di metallo ai due lati; felpa: il bordo scuro del cappuccio gira sul petto; maglione: il girocollo a coste gira sul petto. Rosso __CPM_NO_G2892, deve cadere. CPM_FOTO=<cartella> scrive la foto. */
import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async()=>{const T=THREE,N=700,re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(N,N);re.outputEncoding=T.sRGBEncoding;const cv=document.createElement('canvas');cv.width=3*N;cv.height=2*N;const g=cv.getContext('2d'),M=[];
for(let r=0;r<2;r++)for(let i=0;i<3;i++){window.__CPM_NO_G2892=r===0;const st=['giubbotto','felpa','maglione'][i];const pkg=await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'),kit={stile:st,shirt:['#6b4a35','#a03040','#3f5f88'][i],c2:'#e9e4d6',camicia:'#f4f4f2',shorts:'#2b3140',socks:'#2b3140',shoes:'#2a2622',pattern:'solid'};
const K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null);K._vesti573(av,'tuta',kit);const o=av.isObject3D?av:av.root||av.visualRoot,s=new T.Scene();s.background=new T.Color(0x88aa99);s.add(new T.HemisphereLight(0xffffff,0xffffff,1.6));s.add(o);o.updateMatrixWorld(true);
const B={};o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld),L=P('upperarm_l'),R=P('upperarm_r'),lat=L.clone().sub(R),w=lat.length();lat.setY(0).normalize();const dav=new T.Vector3().crossVectors(lat,new T.Vector3(0,1,0));if(P('ball_l').sub(P('foot_l')).setY(0).dot(dav)<0)dav.negate();const m=L.clone().add(R).multiplyScalar(.5);m.y-=w*.6;
const h=w*.95,k=new T.OrthographicCamera(-h,h,h,-h,.01,50*w);k.position.copy(m).addScaledVector(dav,w*6);k.lookAt(m);re.render(s,k);g.drawImage(re.domElement,i*N,r*N);
const D=g.getImageData(i*N,r*N,N,N).data,l=(x,y)=>{const q=(y*N+x)*4;return .3*D[q]+.59*D[q+1]+.11*D[q+2]};
const px=(x,y)=>{const q=(y*N+x)*4;return[D[q],D[q+1],D[q+2]]};let v=0,w2=0;
if(i===0){const R=[];let met=[0,0];for(let y=90;y<620;y++){let n=0;for(let x=290;x<410;x++){const c=px(x,y),mn=Math.min(...c),mx=Math.max(...c);if(mx-mn<32&&mn>=190)n++;else if(mx-mn<22&&mn>70&&mn<190)met[x<350?0:1]++}if(n>10)R.push(n)}
const med=a=>a.sort((p,c)=>p-c)[a.length>>1];v=+(med(R.slice(R.length*.10|0,R.length*.35|0))/med(R.slice(R.length*.8|0,R.length*.95|0))).toFixed(2);w2=Math.min(...met)}
if(i===1){const L0=l(350,330);for(let y=60;y<190;y++)for(let x=240;x<460;x++){const c=px(x,y);if(l(x,y)<L0*.72&&c[0]>c[1]*1.6)v++}}
if(i===2){const L0=l(350,170);for(let y=88;y<125;y++)for(let x=270;x<430;x++){const c=px(x,y);if(l(x,y)<L0*.82&&c[2]>c[0]*1.3)v++}}
M.push({arm:r?'verde':'rosso',abito:st,valore:v,metallo:w2})}
return{u:cv.toDataURL(),M}});await b.close();srv.close();
if(process.env.CPM_FOTO)fs.writeFileSync(process.env.CPM_FOTO+'/giubbotto-felpa-2892.png',Buffer.from(u.u.split(',')[1],'base64'));
let ko=pe.length;for(const m of u.M){const ok=m.abito==='giubbotto'?m.valore>=1.3&&m.metallo>=900:m.abito==='felpa'?m.valore>=500:m.valore>=800;console.log(JSON.stringify(m),ok?'ok':'cade');if(ok!==(m.arm==='verde'))ko++}
console.log(ko?`ROSSO: ${ko} prove ${pe[0]||''}`:'VERDE: cerniera, cappuccio e girocollo; il rosso cade');process.exit(ko?1:0);
