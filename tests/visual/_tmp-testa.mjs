import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes,sleep} from './lib/harness.mjs';
/* TIPO, RUOLO, FL, MED=[r,g,b] */
const srv=await startServer(),b=await launchBrowser();
const una=async(tipo,med,nome,fl={})=>{const ctx=await b.newContext({viewport:{width:384,height:758},deviceScaleFactor:1,serviceWorkers:'block'}),p=await ctx.newPage();await installCdnRoutes(p);p.on('pageerror',e=>console.log('PE',e.message));
await p.addInitScript(f=>{window.__CPM_GLB=true;Object.assign(window,f)},fl);await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});
await p.waitForFunction(()=>{try{return typeof InfermeriaStage1018==='function'&&(_caricaVolti23(),!!window.__CPM_FIG240('Kone','mister'))}catch(e){return false}},null,{timeout:90000});
await p.evaluate(([tipo,med])=>{if(med)C2230.infermeria.medico=med;document.getElementById('root').style.display='none';window.__CPM_G240W={chiedi:false,scena:'x',esiti:[],foto:[],fotoMax:0};const M=window.misuraPelle240;window.misuraPelle240=function(sc,re,s,c){window.__S={re,s,c};return M.apply(this,arguments)};
const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;background:#000;z-index:9999';document.body.appendChild(el);ReactDOM.createRoot(el).render(React.createElement(InfermeriaStage1018,{tipo,club:{id:'prova1029',n:'Atletico Valdora',a:'ATV',c:'#8a1c2b',c2:'#f2d14b',p:70,lg:'ita',nat:'🇮🇹'},avatarId:3,nome:'Marco Ferrante',heroNum:9}));},[tipo,med]);
await p.waitForFunction(()=>window.__S&&__CPM_VELO1029.rivelate>0,null,{timeout:120000});await sleep(9000);
const R=await p.evaluate(()=>{const {re,s,c}=window.__S,T=THREE;window.requestAnimationFrame=()=>0;const cv=document.createElement('canvas');cv.width=1000;cv.height=250;const g=cv.getContext('2d'),W=re.domElement.width,H=re.domElement.height;let o=null;s.traverse(x=>{if(x.userData&&x.userData.chi240&&x.userData.chi240.ruolo==='medico')o=x});let h=null;o.traverse(x=>{if(!h&&x.isBone&&/head$/i.test(x.name))h=x});const p=new T.Vector3().setFromMatrixPosition(h.matrixWorld);p.y+=.1;const cw=c.getWorldPosition(new T.Vector3()),ba=Math.atan2(cw.x-p.x,cw.z-p.z);const U=o.userData.testa470;
[0,60,-60].forEach((a,i)=>{const k=new T.PerspectiveCamera(24,W/H,.05,100),q=ba+a/57.3;k.position.set(p.x+Math.sin(q)*1.4,p.y+.2,p.z+Math.cos(q)*1.4);k.lookAt(p);k.updateMatrixWorld(true);re.render(s,k);const L=W*.8;g.drawImage(re.domElement,(W-L)/2,(H-L)/2,L,L,i*250,0,250,250)});
try{const im=U.rit.fg&&U.rit.fg.cv||null;if(im)g.drawImage(im,750,0,250,250)}catch(e){}return {u:cv.toDataURL('image/png'),ca:U.rit.ca,n:U.n,k:Object.keys(U.rit).join()}});
console.log(nome,R.n,JSON.stringify(R.ca),R.k.slice(0,300));fs.writeFileSync(`/tmp/v/t-${nome}.png`,Buffer.from(R.u.split(',')[1],'base64'));await ctx.close();};
const L=JSON.parse(process.env.L);for(let i=0;i<L.length;i+=2)await Promise.all(L.slice(i,i+2).map(x=>una(...x)));
await b.close();srv.close();process.exit(0);
