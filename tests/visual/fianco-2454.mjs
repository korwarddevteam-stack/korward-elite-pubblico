#!/usr/bin/env node
/* [giro 2454 · PO-2681] GUARDIANO: le righe della maglia sono pulite anche di fianco (npm run fianco-2454).
   Partita, corpi accesi: la maglia vera dell'eroe a riposo, col motivo a strisce larghe (1) e sottili (2), disegnata
   di lato. Fra quota 1,07 e 1,28 (sotto la manica), a 6 cm dal centro del fianco, si misura quanto e' larga ogni riga ogni 5 mm; «irregolari» = scarto medio dalla larghezza media
   delle righe dello stesso colore, in percento. Rosso (FL=__CPM_NO_G2454) molto piu' alto.
   Maglia non trovata o meno di 60 misure = non giudicato = rosso. CPM_FOTO=<cartella> salva i disegni. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs'; import fs from 'node:fs';
const FL=process.env.FL, SOGLIA_V=18, SOGLIA_R=23, srv=await startServer(), b=await launchBrowser();
function dis([PAT]){ let me=null; for(const a of window.__CPM_AV1029()){ if(!a||!a.root||me)continue; a.root.traverse(m=>{ if(!me&&m.isSkinnedMesh&&m.material&&m.material.name==='HyperShirt'&&m.geometry.attributes.position.count>1500&&/k/.test(String(m.material.customProgramCacheKey()).split('|').pop()))me=m;}); } if(!me)return null;
 const T=THREE,r=window.__RR,W=300,H=420,sc=new T.Scene(); sc.add(new T.AmbientLight(0xffffff,1.6)); const mt=me.material.clone(),f0=me.material.onBeforeCompile,k0=me.material.customProgramCacheKey(); mt.extensions=Object.assign({},me.material.extensions);
 mt.onBeforeCompile=function(sh,re){f0.call(this,sh,re); const L=h=>new T.Color(h).convertSRGBToLinear(); sh.uniforms.pat1742={value:PAT}; sh.uniforms.k1742={value:[L('#c01020'),L('#ffffff'),L('#c01020'),L('#c01020')]};}; mt.customProgramCacheKey=()=>k0+'|p2454';
 const o=new T.Mesh(me.geometry,mt); o.frustumCulled=false; sc.add(o); const cv=document.createElement('canvas'); cv.width=W*4; cv.height=H; const x=cv.getContext('2d');
 const S={n:0,t:0}; [[0,0],[50,0],[90,0],[140,0]].forEach(([az,el],i)=>{const c=new T.OrthographicCamera(-.2,.2,.28,-.28,.01,5),a=az*Math.PI/180,e=el*Math.PI/180; c.position.set(Math.sin(a)*Math.cos(e)*2,1.22+Math.sin(e)*2,Math.cos(a)*Math.cos(e)*2-.02); c.lookAt(0,1.22,-.02); c.updateMatrixWorld(true);
 const t=new T.WebGLRenderTarget(W,H),D=new Uint8Array(4*W*H),p=r.getRenderTarget(); r.setRenderTarget(t); r.clear(); window.__R0(sc,c); r.readRenderTargetPixels(t,0,0,W,H,D); r.setRenderTarget(p); t.dispose(); const im=x.createImageData(W,H); for(let y=0;y<H;y++)for(let k=0;k<W*4;k++)im.data[y*W*4+k]=(k%4==3)?255:D[(H-1-y)*W*4+k]; x.putImageData(im,i*W,0);
  if(i!==2)return; const riga=q=>{const y=Math.round((q-(1.22-.28))/.56*H),E=[];for(let k=3;k<W-4;k++){const j=4*(y*W+k),d=D[j+9]-D[j-3];if(Math.abs(d)>60){let m=0,b=k;for(let z=k;z<k+5&&z<W-3;z++){const w=Math.abs(D[4*(y*W+z)+5]-D[4*(y*W+z)-3]);if(w>m){m=w;b=z;}}const a=D[4*(y*W+b)-3],c2=D[4*(y*W+b)+5],me=(a+c2)/2,v=D[4*(y*W+b)+1];E.push([b+(c2-a?(me-v)/(c2-a)*2:0),d>0]);k=b+3;}}return E;};
  const F=[];for(let q=1.07;q<=1.28;q+=.005){const E=riga(q).filter(e=>Math.abs(e[0]-W/2)<54);for(let j=1;j<E.length;j++)if(E[j][1]!==E[j-1][1]&&Math.abs((E[j][0]+E[j-1][0])/2-W/2)<45)F.push([E[j][0]-E[j-1][0],E[j][1]]);}
  for(const v of [true,false]){const G=F.filter(f=>f[1]===v).map(f=>f[0]*400/W);if(G.length<12)continue;const m=G.reduce((a,c)=>a+c,0)/G.length;S.n+=G.length;S.t+=G.reduce((a,c)=>a+Math.abs(c-m)/m,0);}});
 return {u:cv.toDataURL('image/png'),misure:S.n,irregolari:S.n?+(100*S.t/S.n).toFixed(1):null}; }
const prepara=p=>p.addInitScript(r=>{ if(r)window[r]=1; window.__CPM_GLB=true; window.__CPM_TOD='day'; const iv=setInterval(()=>{const T=window.THREE; if(!T||!T.WebGLRenderer)return; clearInterval(iv); const O=T.WebGLRenderer; const N=function(o){const rr=new O(o),r0=rr.render.bind(rr); rr.render=(s,c)=>{if(s&&s.isScene&&c&&c.isPerspectiveCamera){window.__RR=rr;window.__R0=r0;} return r0(s,c);}; return rr;}; N.prototype=O.prototype; T.WebGLRenderer=N;},5);},FL);
const {page}=await apriPartita780(b,srv.address().port,{skipLoadAll:true,name:'Righe Prova'},{pagina:{viewport:{width:384,height:758},deviceScaleFactor:1},prepara});
page.on('console',m=>{if(/shader|ERROR/.test(m.text()))console.log(m.text().slice(0,400));});
await page.evaluate(()=>window.__CPM_AUTOPLAY&&window.__CPM_AUTOPLAY(true,{seed:1,policy:'seeded',tickMs:300})); await page.waitForFunction(()=>window.__CPM_PHASE&&window.__CPM_PHASE()==='playing',null,{timeout:120000}); await page.evaluate(()=>window.__CPM_AUTOPLAY(false));
await page.evaluate(n=>window.__CPM_FORCE_SIT(n,true),13); await sleep(5000);
let ko=0;
for(const p of [1,2]){const d=await page.evaluate(dis,[p]); if(!d){console.log('maglia non trovata');ko=1;break;} if(process.env.CPM_FOTO)fs.writeFileSync(`${process.env.CPM_FOTO}/f${FL?'r':'v'}${p}.png`,Buffer.from(d.u.split(',')[1],'base64')); delete d.u; console.log((p===1?'strisce larghe':'strisce sottili')+': '+JSON.stringify(d)); if(!(d.misure>=60)||(FL?d.irregolari<SOGLIA_R:d.irregolari>SOGLIA_V))ko=1;}
await b.close(); srv.close(); console.log(ko?'❌ fianco-2454'+(FL?' (rosso): non separa o non giudicato':''):FL?'✅ ROSSO come atteso: righe ondulate sul fianco':'✅ VERDE fianco-2454'); process.exit(ko);
