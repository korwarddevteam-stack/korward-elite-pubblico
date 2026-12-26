/* [giro 2899 · PO-3126] LA RIGA DEI PANTALONI DELLA TUTA SI VEDE DI FRONTE. Stava esattamente sul fianco: vista di fronte restava un filo spezzettato.
   Un corpo vero in tuta, luce uniforme, sole gambe, di fronte: in ogni riga dell'immagine fra la vita e l'orlo si misura quanto e' larga la riga del club su
   ciascuna gamba. Verde: una banda (almeno 4 pixel su 600) in almeno il 95 % delle righe, nessun punto all'interno gamba. Rosso __CPM_NO_G2899: un filo.
   La vista di lato e gli abiti li giudica pantaloni-tuta-2858. CPM_FOTO=<cartella> scrive la foto (sinistra prima, destra dopo). ~5 s. */
import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async()=>{const T=THREE,W=400,H=600,pkg=await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'),re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(W,H);re.outputEncoding=T.sRGBEncoding;
  const cv=document.createElement('canvas');cv.width=W*2;cv.height=H;const g=cv.getContext('2d'),M=[];
  for(let r=0;r<2;r++){window.__CPM_NO_G2899=r===0;const kit={shirt:'#8a1c2b',c2:'#ffd23c',shorts:'#8a1c2b',socks:'#8a1c2b',shoes:'#222222',pattern:'solid'},K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null);K._vesti573(av,'tuta',kit);
    const o=av.isObject3D?av:av.root||av.visualRoot,s=new T.Scene();s.background=new T.Color(0x3a6ea8);s.add(new T.HemisphereLight(0xffffff,0xffffff,1.1));s.add(o);o.traverse(x=>{if(x.isMesh&&!/^Hyper(Leg|Shorts|Boots|Socks)/.test(x.material.name||''))x.visible=false});s.updateMatrixWorld(true);
    const B={};o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld),L=P('thigh_l'),R=P('thigh_r'),dav=new T.Vector3().crossVectors(L.clone().sub(R).setY(0).normalize(),new T.Vector3(0,1,0)),alt=L.y-P('foot_l').y,m=L.clone().add(R).multiplyScalar(.5);m.y=P('foot_l').y+alt*.5;
    const h=alt*.66,k=new T.OrthographicCamera(-h*W/H,h*W/H,h,-h,.01,50*alt);k.position.copy(m).addScaledVector(dav,alt*6);k.lookAt(m);re.render(s,k);g.drawImage(re.domElement,r*W,0);
    const D=g.getImageData(r*W,0,W,H).data,giallo=(x,y)=>{const j=(y*W+x)*4;return D[j]>120&&D[j+1]>90&&D[j+2]<D[j]*.6};
    const lato=(a,z)=>{const V=[];for(let y=115;y<515;y++){let w=0;for(let x=a;x<z;x++)if(giallo(x,y))w++;V.push(w)}const S=V.slice().sort((a,b)=>a-b);return{banda:+(V.filter(w=>w>=4).length/V.length).toFixed(3),mediana:S[S.length>>1]}};
    let dentro=0;for(let y=115;y<515;y++)for(let x=145;x<255;x++)if(giallo(x,y))dentro++;M.push({arm:r?'verde':'rosso',sinistra:lato(0,W/2),destra:lato(W/2,W),dentro})}
  return{u:cv.toDataURL(),M}});
await b.close();srv.close();
if(process.env.CPM_FOTO)fs.writeFileSync(process.env.CPM_FOTO+'/riga-fronte-2899.png',Buffer.from(u.u.split(',')[1],'base64'));
let ko=pe.length;for(const m of u.M){const ok=Math.min(m.sinistra.banda,m.destra.banda)>=0.95&&m.dentro===0;console.log(m.arm,JSON.stringify(m),ok?'ok':'cade');if(ok!==(m.arm==='verde'))ko++}
console.log(ko?`ROSSO: ${ko} prove ${pe[0]||''}`:'VERDE: di fronte la riga e\' una banda intera su tutt\'e due le gambe; senza la correzione torna un filo');process.exit(ko?1:0);
