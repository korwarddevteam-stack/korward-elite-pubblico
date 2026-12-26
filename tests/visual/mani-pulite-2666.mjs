#!/usr/bin/env node
/* [giro 2666 · PO-2893] Mani senza puntini scuri per chi porta la tuta. Zona mista vera (GLB accesi): a ogni istante, a posa ferma, la mano dell'eroe si
   disegna da tre lati con e senza la maglia; un puntino e' un gruppetto di al massimo 60 pixel che la maglia lascia SULLA pelle, lontano dal polsino.
   Verde: puntini quasi assenti. Rosso (__CPM_NO_G2666): con lo scarto in pendenza tornano. Non giudicato = rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const MOMENTI=8,MAXV=+(process.env.CPM_MAX||0.2),MINR=+(process.env.CPM_MIN||0.5);
async function braccio(rosso){const srv=await startServer(),b=await launchBrowser();try{const p=await (await b.newContext({viewport:{width:384,height:758}})).newPage();await installCdnRoutes(p);const err=[];p.on('pageerror',e=>err.push(e.message));
  await p.addInitScript(o=>Object.assign(window,o),rosso?{__CPM_GLB:true,__CPM_NO_G2666:1,__CPM_NO_G2825:1/* [giro 2825] lo scarto in pendenza non esiste piu' per nessuna maglia */}:{__CPM_GLB:true});
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});
  await p.waitForFunction(()=>{try{_caricaVolti23();return !!window.__CPM_FIG240('Kone')}catch(e){return false}},null,{timeout:90000});
  await p.evaluate(()=>{document.getElementById('root').style.display='none';window.__CPM_G240W={chiedi:false,scena:'x',esiti:[],foto:[],fotoMax:0};const F=window.figurina240,M=window.misuraPelle240;window.W2666={};window.figurina240=function(av,ch,s,ru){if(ru==='eroe')W2666.av=av;return F.apply(this,arguments)};window.misuraPelle240=function(s,r,sc,c){W2666.r=r;W2666.s=sc;W2666.c=c;return M.apply(this,arguments)};
    const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;background:#000;z-index:9999';document.body.appendChild(el);ReactDOM.createRoot(el).render(React.createElement(ZonaMista2048,{club:CLUBS.find(c=>c.id==='alm'),avatarId:3,jName:'Paolo Benni',eroe:'Luca Moretti',testate:[]}))});
  await p.waitForFunction(()=>{const v=window.__CPM_VELO1029;return v&&v.velate>0&&v.rivelate>=v.velate&&W2666.c&&W2666.av},null,{timeout:90000});await sleep(1500);
  const tot=[];let foto=null;
  for(let m=0;m<MOMENTI;m++){const r=await p.evaluate(()=>{const T=THREE,{av,r,s,c:cam}=W2666,N=700,out=[];const mat=[];let lunghe=0;av.traverse(o=>{if(o.isSkinnedMesh)for(const x of [].concat(o.material))if(x.name==='HyperShirt'){mat.push(x);if(o.geometry.userData.maniche2014)lunghe++;}});
      const rt=new T.WebGLRenderTarget(N,N),c=new T.PerspectiveCamera(15,1,.01,50),c0=cam.getWorldPosition(new T.Vector3()),px=()=>{const b=new Uint8Array(N*N*4);r.setRenderTarget(rt);r.clear();r.render(s,c);r.readRenderTargetPixels(rt,0,0,N,N,b);return b;};const v0=r.getRenderTarget();
      for(const sd of ['l','r']){let h=null;av.traverse(o=>{if(o.isBone&&o.name==='hand_'+sd)h=h||o});const A=h.getWorldPosition(new T.Vector3());for(const g of [-50,0,50]){const q=c0.clone().sub(A);q.y=0;q.normalize().applyAxisAngle(new T.Vector3(0,1,0),g*Math.PI/180);c.position.copy(A).addScaledVector(q,.75);c.lookAt(A);c.updateMatrixWorld(true);
        const t=px();mat.forEach(x=>x.visible=false);const n=px();mat.forEach(x=>x.visible=true);
        /* pelle nella foto senza maglia */const P=new Uint8Array(N*N),D=new Uint8Array(N*N);let pelle=0;for(let i=0;i<N*N;i++){const a=n[4*i],b=n[4*i+1],d=n[4*i+2];if(a>60&&a-d>18&&b>d&&a>b&&a<b*2.3){P[i]=1;pelle++;}if(P[i]&&Math.abs(t[4*i]-a)+Math.abs(t[4*i+1]-b)+Math.abs(t[4*i+2]-d)>45)D[i]=1;}
        const L=new Int32Array(N*N),gr=[[]];for(let i=0;i<N*N;i++)if(D[i]&&!L[i]){const k=gr.length,z=[i],st=[i];L[i]=k;while(st.length){const j=st.pop(),x=j%N,y=j/N|0;for(let u=-1;u<2;u++)for(let w=-1;w<2;w++){const X=x+u,Y=y+w,e=Y*N+X;if(X<0||Y<0||X>=N||Y>=N||!D[e]||L[e])continue;L[e]=k;st.push(e);z.push(e);}}gr.push(z);}
        let punti=0;const R=5;for(const z of gr){if(!z.length||z.length>60)continue;const j=z[0],x=j%N,y=j/N|0;let ok=x>R&&y>R&&x<N-R-1&&y<N-R-1;for(let u=-R;ok&&u<=R;u++)for(let w=-R;w<=R;w++){const e=(y+w)*N+x+u;if(!P[e]||(L[e]&&gr[L[e]].length>60)){ok=false;break;}}if(ok)punti++;}
        if(pelle>4000)out.push({sd,g,pelle,punti});}}
      r.setRenderTarget(v0);rt.dispose();return {out,lunghe,f:mat.map(x=>x.polygonOffsetFactor)};});
    tot.push(...r.out.map(x=>({m,...x})));foto=r;await sleep(350);}
  const somma=tot.reduce((s,x)=>s+x.punti,0);return {viste:tot.length,somma,media:somma/(tot.length||1),lunghe:foto.lunghe,f:foto.f,err,peggio:tot.sort((a,b)=>b.punti-a.punti).slice(0,4).map(x=>x.sd+x.g+':'+x.punti).join(' ')};
}finally{await b.close();srv.close();}}
const v=await braccio(false),r=await braccio(true);console.log('verde',JSON.stringify(v));console.log('rosso',JSON.stringify(r));
const cieco=v.viste<20||r.viste<20||!v.lunghe||!r.lunghe,ok=!cieco&&!v.err.length&&v.media<=MAXV&&r.media>=MINR;
console.log(cieco?'❌ non giudicato':(ok?'✅':'❌')+` mani-pulite-2666: puntini per inquadratura ${v.media.toFixed(2)} (max ${MAXV}) · rosso ${r.media.toFixed(2)} (min ${MINR})`);process.exit(ok?0:1);
