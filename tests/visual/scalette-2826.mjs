#!/usr/bin/env node
/* [giro 2826 · PO-3053] GUARDIANO: alla cucitura della manica il disegno della maglia non fa scalette (npm run scalette-2826, ~1 min, i due bracci insieme).
   Partita, corpi accesi: la maglia vera dell'eroe a riposo, coi motivi righe (1), righe sottili (2), cerchi (3) e fascia (7), disegnata alla grandezza che ha in scena (4 mm per punto) e a otto volte
   tanto. Il disegno grande rimpicciolito e' la verita': sulla cucitura busto-manica si conta la quota di punti che ne scartano oltre 45 livelli su 255 («scalette», in percento).
   Verde fino a 3; rosso (__CPM_NO_G2826) almeno 3,5 e almeno due volte e mezzo il verde (misurati 0,6-2,0 contro 4,2-12,3). Maglia non trovata o meno di 40 punti letti = non giudicato = rosso. CPM_FOTO=<cartella> salva i disegni. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs'; import fs from 'node:fs';
const srv=await startServer(), b=await launchBrowser();
function dis([PAT]){ let me=null; for(const a of window.__CPM_AV1029()){ if(!a||!a.root||me)continue; a.root.traverse(m=>{ if(!me&&m.isSkinnedMesh&&m.material&&m.material.name==='HyperShirt'&&m.geometry.attributes.position.count>1500&&/k/.test(String(m.material.customProgramCacheKey()).split('|').pop()))me=m;}); } if(!me)return null;
 const T=THREE,r=window.__RR,K=8,W=105,H=147,sc=new T.Scene(); sc.add(new T.AmbientLight(0xffffff,1.6)); const f0=me.material.onBeforeCompile,k0=me.material.customProgramCacheKey();
 const cv=document.createElement('canvas'); cv.width=W*8; cv.height=H*2; const x=cv.getContext('2d'),S={};
 const L=h=>new T.Color(h).convertSRGBToLinear(),v0=new T.DataTexture(new Uint8Array(4),1,1);v0.needsUpdate=true;
 PAT.forEach((pat,ip)=>{ const mt=me.material.clone(); mt.extensions=Object.assign({},me.material.extensions);
  mt.onBeforeCompile=function(sh,re){f0.call(this,sh,re); sh.uniforms.pat1742={value:pat}; sh.uniforms.k1742={value:[L('#c01020'),L('#f0e060'),L('#c01020'),L('#c01020')]}; sh.uniforms.t1742={value:v0};}; mt.customProgramCacheKey=()=>k0+'|p2826-'+pat;
  const o=new T.Mesh(me.geometry,mt); o.frustumCulled=false; sc.add(o); S[pat]=[0,0];
  [25,-25,155,-155].forEach((az,i)=>{const c=new T.OrthographicCamera(-.21,.21,.294,-.294,.01,5),a=az*Math.PI/180; c.position.set(Math.sin(a)*2,1.2,Math.cos(a)*2-.02); c.lookAt(0,1.2,-.02); c.updateMatrixWorld(true);
   const leggi=(w,h)=>{const t=new T.WebGLRenderTarget(w,h),D=new Uint8Array(4*w*h),p=r.getRenderTarget(),cc=r.getClearColor(new T.Color()).clone(),ca=r.getClearAlpha(); r.setClearColor(0x0000ff,1); r.setRenderTarget(t); r.clear(); window.__R0(sc,c); r.readRenderTargetPixels(t,0,0,w,h,D); r.setRenderTarget(p); r.setClearColor(cc,ca); t.dispose(); return D;};
   const A=leggi(W,H),G=leggi(W*K,H*K); if(ip===3||ip===0){const im=x.createImageData(W,H);for(let y=0;y<H;y++)for(let k=0;k<W*4;k++)im.data[y*W*4+k]=(k%4==3)?255:A[(H-1-y)*W*4+k];x.putImageData(im,i*W,ip?H:0);}
   /* la cucitura: dal punto del disegno alla posizione a riposo con un raggio */
   const rc=new T.Raycaster(); o.updateMatrixWorld(true);
   for(let y=0;y<H;y+=1)for(let u=0;u<W;u+=1){ let R=0,V=0,B=0,fondo=0; for(let j=0;j<K;j++)for(let q=0;q<K;q++){const g=4*((y*K+j)*W*K+u*K+q);R+=G[g];V+=G[g+1];B+=G[g+2];if(G[g+2]>G[g]+40&&G[g+2]>G[g+1]+40)fondo++;} if(fondo)continue; const n=K*K;R/=n;V/=n;B/=n;
    if(!window.__CU2826[i]){} const m=window.__CU2826[i][y*W+u]; if(m===0){rc.setFromCamera({x:(u+.5)/W*2-1,y:(y+.5)/H*2-1},c);const h=rc.intersectObject(o)[0];let z=9;if(h){const ax=Math.abs(h.point.x),s=Math.min(1,Math.max(0,(h.point.y-1.31)/.13)),g=ax-.216+.036*s*s*(3-2*s);z=Math.abs(g);}window.__CU2826[i][y*W+u]=z<.004?1:2;}
    if(window.__CU2826[i][y*W+u]!==1)continue; const g=4*(y*W+u); S[pat][0]++; if(Math.max(Math.abs(A[g]-R),Math.abs(A[g+1]-V))>45)S[pat][1]++; }});
  sc.remove(o); mt.dispose(); });
 const E={u:cv.toDataURL('image/png')};for(const p of PAT)E[p]={n:S[p][0],scalette:+(100*S[p][1]/Math.max(1,S[p][0])).toFixed(1)};return E; }
async function braccio(FL){ const prepara=p=>p.addInitScript(r=>{ if(r)window[r]=1; window.__CU2826=[0,1,2,3].map(()=>new Uint8Array(105*147)); window.__CPM_GLB=true; window.__CPM_TOD='day'; const iv=setInterval(()=>{const T=window.THREE; if(!T||!T.WebGLRenderer)return; clearInterval(iv); const O=T.WebGLRenderer; const N=function(o){const rr=new O(o),r0=rr.render.bind(rr); rr.render=(s,c)=>{if(s&&s.isScene&&c&&c.isPerspectiveCamera){window.__RR=rr;window.__R0=r0;} return r0(s,c);}; return rr;}; N.prototype=O.prototype; T.WebGLRenderer=N;},5);},FL);
 const {page}=await apriPartita780(b,srv.address().port,{skipLoadAll:true,name:'Righe Prova'},{pagina:{viewport:{width:384,height:758},deviceScaleFactor:1},prepara});
 page.on('console',m=>{if(/shader|ERROR/.test(m.text()))console.log(m.text().slice(0,400));});
 await page.evaluate(()=>window.__CPM_AUTOPLAY&&window.__CPM_AUTOPLAY(true,{seed:1,policy:'seeded',tickMs:300})); await page.waitForFunction(()=>window.__CPM_PHASE&&window.__CPM_PHASE()==='playing',null,{timeout:120000}); await page.evaluate(()=>window.__CPM_AUTOPLAY(false));
 await page.evaluate(n=>window.__CPM_FORCE_SIT(n,true),13); await sleep(5000);
 const d=await page.evaluate(dis,[[1,2,3,7]]); await page.close(); if(d&&process.env.CPM_FOTO)fs.writeFileSync(`${process.env.CPM_FOTO}/scalette-${FL?'r':'v'}.png`,Buffer.from(d.u.split(',')[1],'base64')); if(d)delete d.u; return d; }
let ko=0; const [v,r]=[await braccio(''),await braccio('__CPM_NO_G2826')]; console.log('verde',JSON.stringify(v)); console.log('rosso',JSON.stringify(r));
if(!v||!r)ko=1; else for(const p of [1,2,3,7]){ if(!(v[p].n>=40&&r[p].n>=40)||v[p].scalette>3||r[p].scalette<3.5||r[p].scalette<2.5*v[p].scalette)ko=1; }
await b.close(); srv.close(); console.log(ko?'❌ scalette-2826':'✅ VERDE scalette-2826 (e il rosso separa)'); process.exit(ko);
