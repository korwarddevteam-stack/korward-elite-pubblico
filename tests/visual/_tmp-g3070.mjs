import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';import { SCENE } from './zfight-scene-1241.mjs';
const srv=await startServer(),b=await launchBrowser();
await Promise.all(['presentazione','gala3','pullman','aereo','sorteggio','gala'].map(async n=>{const c=await b.newContext({viewport:{width:384,height:758},serviceWorkers:'block'});await installCdnRoutes(c);await c.addInitScript(()=>{window.__CPM_GLB=true;window.__CPM_DISCO502=1;});const p=await c.newPage();p.on('pageerror',e=>console.log(n,'ERR',e.message.slice(0,120)));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`);await p.waitForFunction(()=>typeof figurina240==='function'&&document.getElementById('root').children.length>0,null,{timeout:120000});await sleep(500);
await p.evaluate(S=>{window.__L=[];window.__t0=performance.now();const T=window.testa470;window.testa470=function(a,f){const r=T.apply(this,arguments);__L.push({a,n:f&&f.n});return r;};document.getElementById('root').style.display='none';const e=document.createElement('div');e.style.cssText='position:fixed;inset:0;background:#000';document.body.appendChild(e);
 setInterval(()=>{const t=Math.round(performance.now()-__t0);for(const x of __L){const U=x.a.userData.testa470;if(U&&U.pronta&&!x.t)x.t=t;}const v=window.__CPM_VELO1029;if(v&&v.rivelate&&!window.__v)window.__v=t;},100);
 ReactDOM.createRoot(e).render(React.createElement(window[S[0]]||eval(S[0]),S[1]));},SCENE[n]);
for(const s of [15,20]){await sleep(s*1000);await p.screenshot({path:`/tmp/v/g3070-${n}-${s}.png`});}
console.log(n,await p.evaluate(()=>JSON.stringify({velo:window.__v||null,L:__L.map(x=>[x.n,x.t||0])})));await c.close();}));
await b.close();srv.close();
