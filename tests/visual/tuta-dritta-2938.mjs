/* [giro 2938 · PO-3165] I PANTALONI DELLA TUTA CADONO DRITTI. Seguivano la gamba nuda: strizzati al ginocchio, la riga del club faceva uno spigolo.
   Sole gambe di un corpo in tuta, di fronte, luce uniforme, tre livelli di dettaglio. Fra coscia e polpaccio si tira la corda sul bordo esterno: `rientro` = quanto la sagoma sta
   piu' in dentro della corda (in pixel, gamba alta circa 540). `piega` = quanto il mezzo della riga si scosta dalla sua corda. Verde: rientro massimo 6, piega massima 6 (8 sul livello grossolano, che si vede solo da lontano), su tutte e due
   le gambe; e nessun punto della gamba esce di oltre 5 pixel dalla corda (niente ali: il livello piu' grossolano ne fa 4 anche senza il giro). Rosso __CPM_NO_G2938: rientro almeno 9. ~10 s. CPM_FOTO=<cartella>. */
import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);const pe=[];p.on('pageerror',e=>pe.push(e.message));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async()=>{const T=THREE,W=400,H=700,cv=document.createElement('canvas');cv.width=W*2;cv.height=H;const g=cv.getContext('2d'),M=[];let foto='';
  for(const lod of [0,1,2]){const pkg=await loadGLB(`./assets/cgtrader-review-lod${lod}-kit-adapter.glb`);
   for(let r=0;r<2;r++){window.__CPM_NO_G2938=r===0;const re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(W,H);re.outputEncoding=T.sRGBEncoding;const kit={shirt:'#8a1c2b',c2:'#ffd23c',shorts:'#8a1c2b',socks:'#8a1c2b',shoes:'#222222',pattern:'solid'},K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null);K._vesti573(av,'tuta',kit);
    const o=av.isObject3D?av:av.root||av.visualRoot,s=new T.Scene();s.background=new T.Color(0x3a6ea8);s.add(new T.HemisphereLight(0xffffff,0xffffff,1.1));s.add(o);o.traverse(x=>{if(x.isMesh&&!/^Hyper(Leg|Shorts)/.test(x.material.name||''))x.visible=false});s.updateMatrixWorld(true);
    const B={};o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld),L=P('thigh_l'),R=P('thigh_r'),dav=new T.Vector3().crossVectors(L.clone().sub(R).setY(0).normalize(),new T.Vector3(0,1,0)),alt=L.y-P('foot_l').y,m=L.clone().add(R).multiplyScalar(.5);m.y=P('foot_l').y+alt*.5;
    const h=alt*.66,k=new T.OrthographicCamera(-h*W/H,h*W/H,h,-h,.01,50*alt);k.position.copy(m).addScaledVector(dav,alt*6);k.lookAt(m);re.render(s,k);g.drawImage(re.domElement,r*W,0);
    const D=g.getImageData(r*W,0,W,H).data,q=(x,y)=>{const j=(y*W+x)*4;return[D[j],D[j+1],D[j+2]]},stoffa=c=>c[2]<c[0]*1.1+25&&c[2]<110,giallo=c=>c[0]>120&&c[1]>90&&c[2]<c[0]*.6;
    const y0=205,y1=470,lato=sx=>{const E=[],C=[];for(let y=y0;y<=y1;y++){let e=-1,n=0,t=0;for(let i=0;i<W/2;i++){const x=sx?i:W-1-i,c=q(x,y);if(!stoffa(c)&&!giallo(c))continue;if(e<0)e=i;if(giallo(c)){n++;t+=i}else if(n)break}E.push(e);C.push(n?t/n:-1)}
      const me=(V,i)=>{const w=V.slice(Math.max(0,i-2),i+3).sort((a,b)=>a-b);return w[w.length>>1]},N=E.length-1,sc=V=>{let mx=-1e9,mn=1e9;for(let i=0;i<=N;i++){const d=me(V,i)-(me(V,0)+(me(V,N)-me(V,0))*i/N);mx=Math.max(mx,d);mn=Math.min(mn,d)}return[mx,mn]};
      const a=sc(E),c=sc(C);return{letta:E.every(v=>v>=0)&&C.every(v=>v>=0),rientro:+a[0].toFixed(1),fuori:+(-a[1]).toFixed(1),piega:+Math.max(c[0],-c[1]).toFixed(1)}};
    M.push({lod,arm:r?'verde':'rosso',sx:lato(1),dx:lato(0)});re.dispose();re.forceContextLoss()}
   if(lod===1)foto=cv.toDataURL()}
  return{foto,M}});
await b.close();srv.close();if(process.env.CPM_FOTO)fs.writeFileSync(process.env.CPM_FOTO+'/tuta-dritta-2938.png',Buffer.from(u.foto.split(',')[1],'base64'));
let ko=pe.length;for(const m of u.M){const G=[m.sx,m.dx],let_=G.every(v=>v.letta),ok=let_&&(m.arm==='verde'?G.every(v=>v.rientro<=6&&v.piega<=(m.lod===2?8:6)&&v.fuori<=5):G.some(v=>v.rientro>=9));if(!ok)ko++;console.log(`  lod${m.lod} ${m.arm}: rientro ${G.map(v=>v.rientro)} · fuori ${G.map(v=>v.fuori)} · piega ${G.map(v=>v.piega)}${let_?'':' NON GIUDICATO'} ${ok?'ok':'<- NO'}`)}
console.log(ko?`❌ ROSSO tuta-dritta-2938: ${ko} ${pe[0]||''}`:'✅ VERDE tuta-dritta-2938');process.exit(ko?1:0);
