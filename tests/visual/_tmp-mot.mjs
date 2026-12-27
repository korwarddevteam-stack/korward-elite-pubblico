#!/usr/bin/env node
/* [giro 2713 · PO-2940] GUARDIANO: la fascia diagonale della maglia e' dritta, dalla spalla al fianco (npm run fascia-2713).
   Partita, corpi accesi: la maglia vera dell'eroe a riposo, col motivo «sash» (7), disegnata di fronte e di dietro. A ogni quota fra 1,00 e 1,40 m si leggono i due
   bordi della fascia e per ciascuno ci si fa passare una retta: «onda» = scarto massimo dalla retta, in millimetri; «cima» = distanza del centro della fascia dal centro del collo in cima, in centimetri.
   Numero e sponsor sono tolti dal disegno, perche' coprono i bordi.
   Rosso (FL=__CPM_NO_G2713) fascia piegata che parte dal collo. Maglia non trovata o meno di 60 quote lette = non giudicato = rosso. CPM_FOTO=<cartella> salva i disegni. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs'; import fs from 'node:fs';
const FL=process.env.FL, ONDA_V=2, ONDA_R=5, CIMA_V=9, srv=await startServer(), b=await launchBrowser();
function dis([PAT]){ let me=null; for(const a of window.__CPM_AV1029()){ if(!a||!a.root||me)continue; a.root.traverse(m=>{ if(!me&&m.isSkinnedMesh&&m.material&&m.material.name==='HyperShirt'&&m.geometry.attributes.position.count>1500&&/k/.test(String(m.material.customProgramCacheKey()).split('|').pop()))me=m;}); } if(!me)return null;
 const T=THREE,r=window.__RR,W=300,H=420,sc=new T.Scene(); sc.add(new T.AmbientLight(0xffffff,1.6)); const mt=me.material.clone(),f0=me.material.onBeforeCompile,k0=me.material.customProgramCacheKey(); mt.extensions=Object.assign({},me.material.extensions);
 mt.onBeforeCompile=function(sh,re){f0.call(this,sh,re); const L=h=>new T.Color(h).convertSRGBToLinear(); sh.uniforms.pat1742={value:PAT}; sh.uniforms.k1742={value:[L('#c01020'),L('#20c020'),L('#1030c0'),L('#1030c0')]};const v0=new T.DataTexture(new Uint8Array(4),1,1);v0.needsUpdate=true;sh.uniforms.t1742={value:v0};/* senza numero e sponsor, che coprono i bordi */}; mt.customProgramCacheKey=()=>k0+'|p2713';
 const o=new T.Mesh(me.geometry,mt); o.frustumCulled=false; sc.add(o); const cv=document.createElement('canvas'); cv.width=W*4; cv.height=H; const x=cv.getContext('2d');
 const S={};
 [['davanti',0],['dietro',180],['lato',60]].forEach(([nome,az],i)=>{const c=new T.OrthographicCamera(-.21,.21,.294,-.294,.01,5),a=az*Math.PI/180; c.position.set(Math.sin(a)*2,1.2,Math.cos(a)*2-.02); c.lookAt(0,1.2,-.02); c.updateMatrixWorld(true);
 const t=new T.WebGLRenderTarget(W,H),D=new Uint8Array(4*W*H),p=r.getRenderTarget(); r.setRenderTarget(t); r.clear(); window.__R0(sc,c); r.readRenderTargetPixels(t,0,0,W,H,D); r.setRenderTarget(p); t.dispose(); const im=x.createImageData(W,H); for(let y=0;y<H;y++)for(let k=0;k<W*4;k++)im.data[y*W*4+k]=(k%4==3)?255:D[(H-1-y)*W*4+k]; x.putImageData(im,i*W,0);
  if(i>1)return; const P=[];for(let y=0;y<H;y++){const q=1.2-.294+(y+.5)/H*.588;if(q<1.0||q>1.40)continue;let a0=-1,a1=-1,rossoS=0,rossoD=0;for(let k=2;k<W-2;k++){const o=4*(y*W+k),R=D[o],G=D[o+1],B=D[o+2];if(G>60&&G>R*2){if(a0<0)a0=k;a1=k;}}
   if(a0<0)continue;for(let k=0;k<a0;k++){const o=4*(y*W+k);if(D[o]>50&&D[o+1]<D[o]*.5)rossoS++;}for(let k=a1+1;k<W;k++){const o=4*(y*W+k);if(D[o]>50&&D[o+1]<D[o]*.5)rossoD++;}if(rossoS<4||rossoD<4)continue;/* la fascia deve avere maglia ai due lati: se tocca la sagoma il centro non e' il suo */const X=k=>(k+.5-W/2)/W*.42*(i?-1:1);P.push([q,X(a0),X(a1)]);}
  const n=P.length;if(!n){S[nome]={n:0};return;}const mq=P.reduce((a,e)=>a+e[0],0)/n,vq=P.reduce((a,e)=>a+(e[0]-mq)**2,1e-12),alta=P[n-1];
  const bordo=j=>{const mx=P.reduce((a,e)=>a+e[j],0)/n,m=P.reduce((a,e)=>a+(e[0]-mq)*(e[j]-mx),0)/vq;return 1000*Math.max(...P.map(e=>Math.abs(e[j]-mx-m*(e[0]-mq))));};
  S[nome]={n,onda:+Math.max(bordo(1),bordo(2)).toFixed(1),cima:+(-50*(alta[1]+alta[2])).toFixed(1),quota:+alta[0].toFixed(2)};});
 return {u:cv.toDataURL('image/png'),...S}; }
const prepara=p=>p.addInitScript(r=>{ if(r)window[r]=1; window.__CPM_GLB=true; window.__CPM_TOD='day'; const iv=setInterval(()=>{const T=window.THREE; if(!T||!T.WebGLRenderer)return; clearInterval(iv); const O=T.WebGLRenderer; const N=function(o){const rr=new O(o),r0=rr.render.bind(rr); rr.render=(s,c)=>{if(s&&s.isScene&&c&&c.isPerspectiveCamera){window.__RR=rr;window.__R0=r0;} return r0(s,c);}; return rr;}; N.prototype=O.prototype; T.WebGLRenderer=N;},5);},FL);
const {page}=await apriPartita780(b,srv.address().port,{skipLoadAll:true,name:'Righe Prova'},{pagina:{viewport:{width:384,height:758},deviceScaleFactor:1},prepara});
page.on('console',m=>{if(/shader|ERROR/.test(m.text()))console.log(m.text().slice(0,400));});
await page.evaluate(()=>window.__CPM_AUTOPLAY&&window.__CPM_AUTOPLAY(true,{seed:1,policy:'seeded',tickMs:300})); await page.waitForFunction(()=>window.__CPM_PHASE&&window.__CPM_PHASE()==='playing',null,{timeout:120000}); await page.evaluate(()=>window.__CPM_AUTOPLAY(false));
await page.evaluate(n=>window.__CPM_FORCE_SIT(n,true),13); await sleep(5000);
let ko=0;
for(const q of [1,2,3,4,5,6,8]){const e=await page.evaluate(dis,[q]);fs.writeFileSync(`/tmp/v/mot${q}.png`,Buffer.from(e.u.split(",")[1],"base64"));}const d=await page.evaluate(dis,[7]);if(!d){console.log('maglia non trovata');ko=1;}else{if(process.env.CPM_FOTO)fs.writeFileSync(`${process.env.CPM_FOTO}/fascia-${FL?'r':'v'}.png`,Buffer.from(d.u.split(',')[1],'base64'));delete d.u;console.log(JSON.stringify(d));
 for(const l of [d.davanti,d.dietro])if(!(l.n>=60)||(FL?l.onda<ONDA_R:l.onda>ONDA_V||l.cima<CIMA_V))ko=1;}
await b.close(); srv.close(); console.log(ko?'❌ fascia-2713'+(FL?' (rosso): non separa o non giudicato':''):FL?'✅ ROSSO come atteso: fascia piegata':'✅ VERDE fascia-2713'); process.exit(ko);
