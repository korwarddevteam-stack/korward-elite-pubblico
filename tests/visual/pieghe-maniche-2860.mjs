/* [giro 2860 · PO-3087] LE MANICHE HANNO LE PIEGHE. La manica lunga era un tubo di tinta piatta accanto a un busto con le pieghe. Si vestono tuta, giubbotto e camice su
   un corpo vero, luce uniforme, e si guarda il braccio disteso (gomito in alto, polso in basso) da davanti e da dietro: la luce lungo la manica deve muoversi al gomito
   e sopra il polsino, e restare quasi ferma a meta' avambraccio. Il busto non cambia. Rosso __CPM_NO_G2860 (tinta piatta, deve cadere).
   CPM_FOTO=<cartella> scrive la foto (sopra prima, sotto dopo). */
import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async()=>{const T=THREE,W=300,H=500,pkg=await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'),re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(W,H);re.outputEncoding=T.sRGBEncoding;
const ST=[null,'giubbotto','camice'],cv=document.createElement('canvas');cv.width=W*6;cv.height=H*2;const g=cv.getContext('2d'),M=[],busti=[];
for(let r=0;r<2;r++)for(let i=0;i<3;i++){window.__CPM_NO_G2860=r===0;const kit={shirt:i===1?'#7a6a52':'#8a1c2b',c2:'#ffd23c',shorts:'#2b3140',socks:'#2b3140',shoes:'#222222',pattern:'solid',...(ST[i]?{stile:ST[i],pantaloni:'#4a4238',camicia:'#e8e6df',scarpe:'#2a2622'}:{})};if(i===2)kit.shirt='#c9ccd0';
const K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null);K._vesti573(av,'tuta',kit);const o=av.isObject3D?av:av.root||av.visualRoot,s=new T.Scene();s.background=new T.Color(0x1e7a3c);s.add(new T.HemisphereLight(0xffffff,0xffffff,.8));s.add(o);
o.traverse(x=>{if(x.isMesh&&!/^HyperShirt/.test(x.material.name||''))x.visible=false});s.updateMatrixWorld(true);
const B={};o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld),E=P('lowerarm_l'),Q=P('hand_l'),ax=Q.clone().sub(E),L=ax.length();ax.normalize();
const lat=P('upperarm_l').sub(P('upperarm_r')).setY(0).normalize(),dav=new T.Vector3().crossVectors(lat,new T.Vector3(0,1,0));dav.addScaledVector(ax,-dav.dot(ax)).normalize();
/* inquadra da mezzo braccio sopra il gomito al polso: gomito alla riga 180, polso alla riga 440 */const px=260/L,m=E.clone().addScaledVector(ax,(H/2-180)/px),h=H/2/px;
[dav,dav.clone().negate()].forEach((d,f)=>{const k=new T.OrthographicCamera(-W/2/px,W/2/px,h,-h,.01,50*L);k.up.copy(ax).negate();k.position.copy(m).addScaledVector(d,L*6);k.lookAt(m);re.render(s,k);g.drawImage(re.domElement,(i*2+f)*W,r*H);
const D=g.getImageData((i*2+f)*W,r*H,W,H).data,st=(x,y)=>{const j=(y*W+x)*4;return !(D[j+1]>D[j]*1.5)},L_=(x,y)=>{const j=(y*W+x)*4;return .3*D[j]+.59*D[j+1]+.11*D[j+2]};
const fascia=(a,b)=>{const y0=180+Math.round(a*260),y1=180+Math.round(b*260);let S=0,n=0;for(let x=W/2-24;x<=W/2+24;x+=4){const v=[];for(let y=y0;y<y1;y++)if(st(x,y))v.push(L_(x,y));if(v.length<(y1-y0)*.95)continue;/* senza la pendenza: solo le onde */const N=v.length,mx=(N-1)/2,my=v.reduce((a,c)=>a+c,0)/N;let sxy=0,sxx=0;v.forEach((c,q)=>{sxy+=(q-mx)*(c-my);sxx+=(q-mx)**2});const kk=sxy/sxx;S+=Math.sqrt(v.reduce((a,c,q)=>a+(c-my-kk*(q-mx))**2,0)/N)/my;n++}return n?+(S/n).toFixed(3):null};
M.push({arm:r?'verde':'rosso',abito:ST[i]||'tuta',vista:f?'dietro':'davanti',gomito:fascia(-.25,.25),polsino:fascia(.68,.88),meta:fascia(.46,.60)})})}
return{u:cv.toDataURL(),M}});
await b.close();srv.close();
if(process.env.CPM_FOTO)fs.writeFileSync(process.env.CPM_FOTO+'/maniche-2860.png',Buffer.from(u.u.split(',')[1],'base64'));
let ko=pe.length;for(const m of u.M){const ok=m.gomito>=0.045&&m.gomito<=0.25&&m.polsino>=0.045&&m.meta!==null&&m.meta<=0.03;console.log(m.arm,JSON.stringify(m),ok?'ok':'cade');if(ok!==(m.arm==='verde'))ko++}
console.log(ko?`ROSSO: ${ko} prove ${pe[0]||''}`:'VERDE: pieghe a gomito e polsino su tuta, giubbotto e camice; il rosso cade');process.exit(ko?1:0);
