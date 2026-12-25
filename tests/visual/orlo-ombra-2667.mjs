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
  const tot=[];for(let m=0;m<4;m++){await sleep(400);const r=await p.evaluate(foto=>{const T=THREE,{av,r,s}=W2667,N=600,B={};let mat=null;av.traverse(o=>{if(o.isBone&&!B[o.name])B[o.name]=o;if(o.isSkinnedMesh)for(const x of [].concat(o.material))if(x.name==='HyperShorts')mat=x;});
      const P=n=>B[n].getWorldPosition(new T.Vector3()),H=P('pelvis'),K=P('calf_l').add(P('calf_r')).multiplyScalar(.5),d=K.clone().sub(H),seduto=Math.abs(d.y)<Math.hypot(d.x,d.z);if(!mat||!seduto)return {seduto};d.y=0;d.normalize();
      const c=new T.PerspectiveCamera(24,1,.01,50);c.position.copy(K).addScaledVector(d,1.5);c.position.y+=.25;c.lookAt(K);c.updateMatrixWorld(true);const rt=new T.WebGLRenderTarget(N,N);rt.texture.encoding=r.outputEncoding;const v0=r.getRenderTarget(),px=()=>{const b=new Uint8Array(N*N*4);r.setRenderTarget(rt);r.clear();r.render(s,c);r.readRenderTargetPixels(rt,0,0,N,N,b);return b;};
      const t=px(),lato=mat.side,colore=mat.visible;mat.visible=false;const n=px();mat.visible=colore;/* il rovescio: la stessa stoffa col solo dritto (materiale gemello, per non ricompilare l'originale) */
      const g=mat.clone();g.onBeforeCompile=mat.onBeforeCompile;g.customProgramCacheKey=()=>'prova2667';g.side=T.FrontSide;const tolti=[];av.traverse(o=>{if(o.isSkinnedMesh&&o.material===mat){o.material=g;tolti.push(o);}});const f=px();tolti.forEach(o=>o.material=mat);g.dispose();r.setRenderTarget(v0);rt.dispose();
      const L=(a,i)=>.3*a[4*i]+.59*a[4*i+1]+.11*a[4*i+2],D=(a,b,i)=>Math.abs(a[4*i]-b[4*i])+Math.abs(a[4*i+1]-b[4*i+1])+Math.abs(a[4*i+2]-b[4*i+2]);let di=[],ro=[];for(let i=0;i<N*N;i++){if(D(t,n,i)<30)continue;if(D(t,f,i)>30)ro.push(L(t,i));else di.push(L(t,i));}
      const med=a=>{a.sort((x,y)=>x-y);return a[a.length>>1]||0;};let u=null;if(foto){const cv=document.createElement('canvas');cv.width=cv.height=N;const im=new ImageData(N,N);for(let y=0;y<N;y++)im.data.set(t.subarray((N-1-y)*N*4,(N-y)*N*4),y*N*4);for(let i=3;i<im.data.length;i+=4)im.data[i]=255;cv.getContext('2d').putImageData(im,0,0);u=cv.toDataURL('image/png');}
      return {seduto,lato,ro:ro.length,di:di.length,lr:med(ro),ld:med(di),u};},!!process.env.CPM_FOTO&&m===1);
    if(r.u){fs.mkdirSync(new URL('./out/g2667/',import.meta.url),{recursive:true});fs.writeFileSync(new URL('./out/g2667/'+(rosso?'rosso':'verde')+'.png',import.meta.url),Buffer.from(r.u.split(',')[1],'base64'));delete r.u;}tot.push(r);}
  const ok=tot.filter(x=>x.ro>200&&x.di>3000);return {giudicati:ok.length,rapporto:ok.length?ok.reduce((s,x)=>s+x.lr/x.ld,0)/ok.length:null,err,tot};
}finally{await b.close();srv.close();}}
const v=await braccio(false),r=await braccio(true);console.log('verde',JSON.stringify(v));console.log('rosso',JSON.stringify(r));
const cieco=v.giudicati<2||r.giudicati<2,ok=!cieco&&!v.err.length&&v.rapporto<=MAXV&&r.rapporto>=MINR;
console.log(cieco?'❌ non giudicato':(ok?'✅':'❌')+` orlo-ombra-2667: luce del rovescio sul dritto ${v.rapporto.toFixed(2)} (max ${MAXV}) · rosso ${r.rapporto.toFixed(2)} (min ${MINR})`);process.exit(ok?0:1);
