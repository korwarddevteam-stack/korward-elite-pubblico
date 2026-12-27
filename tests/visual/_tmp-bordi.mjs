#!/usr/bin/env node
/* [giro 2667 · PO-2894] L'interno dei calzoncini e' in ombra. Spogliatoio vero (GLB accesi), eroe seduto: a posa ferma le ginocchia si disegnano con la stoffa a due
   facce e col solo dritto; i pixel che spariscono sono il rovescio (l'anello dell'orlo). Si confronta la sua luce con quella del dritto. Verde: il rovescio e' piu'
   scuro. Rosso (__CPM_NO_G2667): chiaro quanto il dritto. Non giudicato = rosso. CPM_FOTO=1 scrive out/g2667/. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const MAXV=+(process.env.CPM_MAX||0.6),MINR=+(process.env.CPM_MIN||0.7),CLUB={id:'prova1029',n:'Atletico Valdora',a:'ATV',c:'#8a1c2b',c2:'#f2d14b',p:70,lg:'ita',nat:'🇮🇹'};
async function braccio(rosso){const srv=await startServer(),b=await launchBrowser();try{const p=await (await b.newContext({viewport:{width:384,height:758}})).newPage();await installCdnRoutes(p);const err=[];p.on('pageerror',e=>err.push(e.message));
  await p.addInitScript(o=>Object.assign(window,o),rosso?{__CPM_GLB:true,__CPM_NO_G2667:1}:{__CPM_GLB:true});
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});
  await p.waitForFunction(()=>{try{_caricaVolti23();return !!window.__CPM_FIG240('Kone')}catch(e){return false}},null,{timeout:90000});
  await p.evaluate(CLUB=>{document.getElementById('root').style.display='none';window.__CPM_G240W={chiedi:false,scena:'x',esiti:[],foto:[],fotoMax:0};const F=window.figurina240,M=window.misuraPelle240;window.W2667={};window.figurina240=function(av,ch,s,ru){if(ru==='eroe')W2667.av=av;return F.apply(this,arguments)};window.misuraPelle240=function(s,r,sc,c){W2667.r=r;W2667.s=sc;W2667.c=c;return M.apply(this,arguments)};
    const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;background:#000;z-index:9999';document.body.appendChild(el);ReactDOM.createRoot(el).render(React.createElement(Spogliatoio854,{club:CLUB,avatarId:3,heroNum:9,heroName:'Marco Ferrante',tipo:'sconfitta'}))},CLUB);
  await p.waitForFunction(()=>{const v=window.__CPM_VELO1029;return v&&v.velate>0&&v.rivelate>=v.velate&&W2667.c&&W2667.av},null,{timeout:90000});
await sleep(500);const r=await p.evaluate(()=>{const T=THREE,{av,r,s}=W2667,N=900,B={};const mm=[],aa=[];av.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o;if(o.isSkinnedMesh&&/Shirt/.test(o.material.name))mm.push(o);if(o.isSkinnedMesh&&o.material.name==='Material.001')aa.push(o)});
 const P=n=>B[n].getWorldPosition(new T.Vector3()),out=[],rt=new T.WebGLRenderTarget(N,N),c=new T.PerspectiveCamera(20,1,.05,60),px=()=>{const b=new Uint8Array(N*N*4);r.setRenderTarget(rt);r.clear();r.render(s,c);r.readRenderTargetPixels(rt,0,0,N,N,b);return b;},dif=(a,b)=>{const D=new Uint8Array(N*N);for(let i=0;i<N*N;i++)if(Math.abs(a[4*i]-b[4*i])+Math.abs(a[4*i+1]-b[4*i+1])+Math.abs(a[4*i+2]-b[4*i+2])>40)D[i]=1;return D};
 const isole=(D,Z)=>{/* gruppetti di D dentro Z (Z rosicchiata di 4) */const L=new Int32Array(N*N),R=4;let n=0;const gr=[[]];for(let i=0;i<N*N;i++)if(D[i]&&!L[i]){const k=gr.length,st=[i],z=[];L[i]=k;while(st.length){const j=st.pop();z.push(j);for(const e of [j-1,j+1,j-N,j+N,j-N-1,j+N+1,j-N+1,j+N-1])if(e>=0&&e<N*N&&D[e]&&!L[e]){L[e]=k;st.push(e)}}gr.push(z)}
  for(const z of gr){if(!z.length||z.length>60)continue;const x=z[0]%N,y=z[0]/N|0;let ok=x>R&&y>R&&x<N-R&&y<N-R;for(let u=-R;ok&&u<=R;u++)for(let w=-R;w<=R;w++){const e=(y+w)*N+x+u;if(!Z[e]||(L[e]&&gr[L[e]].length>60)){ok=false;break}}if(ok)n++}return n};
 const g0=mm[0].material,vis=(l,v)=>l.forEach(o=>o.visible=v);const fwd=P('calf_l').add(P('calf_r')).multiplyScalar(.5).sub(P('pelvis'));fwd.y=0;fwd.normalize();const tot={};
 for(const dist of [1.6,6,14])for(const sd of ['l','r'])for(const g of [-50,0,50,140]){const A=P('upperarm_'+sd).lerp(P('lowerarm_'+sd),.8);c.fov=20*1.6/dist*(dist>5?1.5:1);c.updateProjectionMatrix();c.position.copy(A).addScaledVector(fwd.clone().applyAxisAngle(new T.Vector3(0,1,0),g*Math.PI/180),dist);c.position.y+=dist*.12;c.lookAt(A);c.updateMatrixWorld(true);
  vis(mm,false);const soloB=px();vis(aa,false);const niente=px();vis(mm,true);const soloM=px();vis(aa,true);const ZB=dif(soloB,niente),ZM=dif(soloM,niente);
  for(const [a,u] of [[-2,-6],[-1,-6],[0,-6],[0,-30]]){g0.polygonOffsetFactor=a;g0.polygonOffsetUnits=u;const t=px();const k=dist+'m '+a+'/'+u;const q=tot[k]=tot[k]||{stoffaSuPelle:0,pelleSuStoffa:0};q.stoffaSuPelle+=isole(dif(t,soloB),ZB);q.pelleSuStoffa+=isole(dif(t,soloM),ZM)}g0.polygonOffsetFactor=-2;g0.polygonOffsetUnits=-6;}
 for(const k in tot)out.push([k,JSON.stringify(tot[k])]);return out});for(const x of r)console.log(x.join(' '));}finally{await b.close();srv.close();}}
await braccio(false);
