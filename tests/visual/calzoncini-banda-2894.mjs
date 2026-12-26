/* [giro 2894 · PO-3121] I CALZONCINI HANNO LA BANDA DEL CLUB lungo il fianco. Si veste un corpo vero col numero, luce uniforme, vista dai due fianchi e di fronte: la banda deve esserci in (quasi)
   ogni riga fra la vita e l'orlo, di larghezza regolare; il numero davanti resta intero; senza numero (arbitro) niente banda. Il colore si sceglie: secondo colore se stacca, altrimenti la maglia.
   Rosso __CPM_NO_G2894 (deve cadere). CPM_FOTO=<cartella> scrive la foto (sopra prima, sotto dopo). */
import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async()=>{const T=THREE,W=400,H=400,pkg=await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'),re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(W,H);re.outputEncoding=T.sRGBEncoding;
const cv=document.createElement('canvas');cv.width=W*5;cv.height=H*2;const g=cv.getContext('2d'),M=[];
const col=typeof banda2894==='function'?[banda2894('#ffffff','#f7dd45','#b01030'),banda2894('#8a1c2b','#ffd23c','#8a1c2b'),banda2894('#ffffff','#ffffff','#ffffff')]:[];
for(let r=0;r<2;r++){window.__CPM_NO_G2894=r===0;const fai=(num,shorts)=>{const kit={shirt:'#1a49b0',c2:'#ff2020',shorts,socks:'#1a49b0',shoes:'#222222',pattern:'solid'};
const K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null,num);const o=av.isObject3D?av:av.root||av.visualRoot,s=new T.Scene();s.background=new T.Color(0x3a6ea8);s.add(new T.HemisphereLight(0xffffff,0xffffff,1.1));s.add(o);
o.traverse(x=>{if(x.isMesh&&!/^HyperShorts/.test(x.material.name||''))x.visible=false});s.updateMatrixWorld(true);return{s,o}};
const n=fai(9,'#ffffff'),d=fai(9,'#16203a'),a=fai(null,'#ffffff');const B={};n.o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=k=>new T.Vector3().setFromMatrixPosition(B[k].matrixWorld),L=P('thigh_l'),R=P('thigh_r'),lat=L.clone().sub(R).setY(0).normalize(),dav=new T.Vector3().crossVectors(lat,new T.Vector3(0,1,0));
const alt=L.y-P('foot_l').y,m=L.clone().add(R).multiplyScalar(.5);m.y-=alt*.16;const h=alt*.34;
[[n,lat,'sinistra'],[n,lat.clone().negate(),'destra'],[n,dav,'fronte'],[d,lat,'scuri'],[a,lat,'senza numero']].forEach(([q,v,nome],i)=>{const k=new T.OrthographicCamera(-h,h,h,-h,.01,50*alt);k.position.copy(m).addScaledVector(v,alt*6);k.lookAt(m);re.render(q.s,k);g.drawImage(re.domElement,i*W,r*H);
const D=g.getImageData(i*W,r*H,W,H).data,rosso=j=>D[j]>90&&D[j]>D[j+1]*2.2&&D[j]>D[j+2]*2.2,sf=j=>Math.abs(D[j]-58)+Math.abs(D[j+1]-110)+Math.abs(D[j+2]-168)<30,LA=[];let tot=0,c=0,nero=0;
for(let y=0;y<H;y++){let st=0,w=0;for(let x=0;x<W;x++){const j=(y*W+x)*4;if(!sf(j))st++;if(rosso(j))w++;if(D[j]<70&&D[j+1]<70&&D[j+2]<80)nero++}if(st>60){tot++;if(w>=4){c++;LA.push(w)}}}LA.sort((x,y)=>x-y);
M.push({arm:r?'verde':'rosso',vista:nome,tot,righe:+(c/Math.max(1,tot)).toFixed(3),largh:LA[LA.length>>1]||0,max:LA[LA.length-1]||0,nero})})}
return{u:cv.toDataURL(),M,col}});
await b.close();srv.close();
if(process.env.CPM_FOTO)fs.writeFileSync(process.env.CPM_FOTO+'/calzoncini-2894.png',Buffer.from(u.u.split(',')[1],'base64'));
let ko=pe.length;const no=(c,t)=>{if(!c){ko++;console.log('CADE',t)}};
for(const m of u.M){console.log(JSON.stringify(m));const lato=/sinistra|destra|scuri/.test(m.vista);
if(m.tot<150)no(false,'non giudicato '+m.vista);
if(lato)no((m.righe>=0.95&&m.largh>=8&&m.max<=m.largh*2)===(m.arm==='verde'),m.arm+' '+m.vista);
if(m.vista==='senza numero')no(m.righe===0,'banda senza numero');}
const F=a=>u.M.find(m=>m.arm===a&&m.vista==='fronte');no(F('verde').nero>150&&Math.abs(F('verde').nero-F('rosso').nero)<=F('rosso').nero*.06,'numero davanti cambiato');
console.log(JSON.stringify(u.col));no(u.col[0]==='#b01030'&&u.col[1]==='#ffd23c'&&u.col[2]===null,'scelta del colore');
console.log(ko?`ROSSO: ${ko} prove ${pe[0]||''}`:'VERDE: banda del club dalla vita all\'orlo sui due fianchi, numero intero, niente senza numero; il rosso cade');process.exit(ko?1:0);
