#!/usr/bin/env node
/* [giro 1581 · PO-1808] GUARDIANO: i bambini (corpo RenderHub mosso dal pilota adulto, _tieni1108 + _mani1581 src/16) non applaudono a polsi
   incrociati. Misura per fotogramma la posizione di lato delle mani dal centro del petto, in larghezze di spalle, sul pilota e sul bimbo.
   Uso: node mani-bimbi-1581.mjs [scena]  ·  FL=__CPM_NO_G1581 (rosso: deve trovare incroci)  ·  FOTO=<png> per la foto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
const nome=process.argv[2]||'ospedale'; const [comp, props, alto] = SCENE[nome];
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: alto || 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
await page.addInitScript((fl) => { window.__CPM_GLB = true; for(const f of fl)window[f]=true; const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);window.__K=[];const O=T.WebGLRenderer;const N=function(o){const rr=new O(o);const r0=rr.render.bind(rr);rr.render=(sc,cam)=>{try{const Rs=[];sc.traverse(o=>{if(o.userData&&o.userData.rig1108)Rs.push(o.userData.rig1108);});
  const v=(o)=>new T.Vector3().setFromMatrixPosition(o.matrixWorld);
  const mis=(B,root)=>{const ch=v(B.c),l=v(B.l),r=v(B.r),sl=v(B.ul),sr=v(B.ur);const rx=new T.Vector3().subVectors(sl,sr);const w=rx.length();rx.normalize();return [(l.clone().sub(ch).dot(rx))/w,(r.clone().sub(ch).dot(rx))/w,l.distanceTo(r)/w];};
  for(const R of Rs){const S={},K={};R.drv.traverse(o=>{if(o.isBone&&!S[o.name])S[o.name]=o;});R.kid.traverse(o=>{if(o.isBone&&!K[o.name])K[o.name]=o;});
   const a=mis({c:S.spine_03,l:S.hand_l,r:S.hand_r,ul:S.upperarm_l,ur:S.upperarm_r}),k=mis({c:K.Spine02,l:K.L_Hand,r:K.R_Hand,ul:K.L_Upperarm,ur:K.R_Upperarm});
   const lu=v(S.upperarm_l).distanceTo(v(S.lowerarm_l))+v(S.lowerarm_l).distanceTo(v(S.hand_l)),ku=v(K.L_Upperarm).distanceTo(v(K.L_Forearm))+v(K.L_Forearm).distanceTo(v(K.L_Hand));
   const ws=v(S.upperarm_l).distanceTo(v(S.upperarm_r)),wk=v(K.L_Upperarm).distanceTo(v(K.R_Upperarm));
   window.__K.push([R.kid.uuid.slice(0,4),...a.map(x=>+x.toFixed(2)),...k.map(x=>+x.toFixed(2)),+(lu/ws).toFixed(2),+(ku/wk).toFixed(2)]);}}catch(e){window.__KE=String(e);}return r0(sc,cam);};return rr;};N.prototype=O.prototype;T.WebGLRenderer=N;},5);},(process.env.FL||'').split(',').filter(Boolean));
await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
await page.evaluate(([comp, props]) => { const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); }, [comp, props]);
await sleep(14000); const K=await page.evaluate(()=>[window.__K,window.__KE]);
if(process.env.FOTO)await page.screenshot({path:process.env.FOTO});
console.log(K[1]||'',K[0].length);const by={};for(const r of K[0])(by[r[0]]=by[r[0]]||[]).push(r);
let tot=0,n=0;for(const id in by){const L=by[id];const cross=L.filter(r=>r[4]<r[5]).length;/* kid: left hand x < right hand x = incrociate */const pc=L.filter(r=>r[1]<r[2]).length;tot+=cross;n+=L.length;
 console.log(id,'n',L.length,'pilota incrociate',pc,'bimbo incrociate',cross,'min dist mani pil',Math.min(...L.map(r=>r[3])),'bimbo',Math.min(...L.map(r=>r[6])),'braccio/spalle pil',L[0][7],'bimbo',L[0][8]);}
await b.close(); srv.close();
const rosso=(process.env.FL||'').includes('NO_G1581');console.log('incroci',tot,'su',n);
if(n<60){console.log('NON GIUDICATO: pochi fotogrammi');process.exit(2);}
if(rosso){if(tot>=50){console.log('ROSSO cade come deve');process.exit(0);}console.log('ROSSO NON CADE');process.exit(1);}
if(tot===0){console.log('VERDE OK');process.exit(0);}console.log('VERDE ROTTO');process.exit(1);
