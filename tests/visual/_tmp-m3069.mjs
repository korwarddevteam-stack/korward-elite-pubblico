import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE=fs.readFileSync(new URL('./fixtures/carriera-2483.json',import.meta.url),'utf8');
const srv=await startServer(),url=`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`;const b=await launchBrowser();
for(const [sc,att] of [['Infermeria',2500],['Infermeria',2500]]){
 const x=await b.newContext({viewport:{width:384,height:758},serviceWorkers:'block'}),p=await x.newPage();await installCdnRoutes(x);
 await p.addInitScript(o=>{localStorage.setItem('cpm-intro-seen','1');Object.assign(window,{__CPM_GLB:true,__CPM_DISCO502:1,...o});},JSON.parse(process.env.FL||'{}'));
 await p.goto(url,{waitUntil:'load',timeout:120000});await p.waitForFunction(()=>typeof InfermeriaStage1018==='function',null,{timeout:90000});await sleep(500);
 const cd=await x.newCDPSession(p);await cd.send('Emulation.setCPUThrottlingRate',{rate:+(process.env.X||1)});const iv=setInterval(()=>{p.evaluate(()=>!!window.__chiusa).then(c=>c&&cd.send('HeapProfiler.collectGarbage')).catch(()=>{});},700);
 const r=await p.evaluate(async([save,sc,att])=>{const pl=JSON.parse(save).player;const T=window.testa470,Lz=[];window.testa470=function(a,f,o){const n=typeof f==='object'?f.n:f;if(!Lz.includes(n))Lz.push(n);return T.apply(this,arguments);};
  const apri=()=>{const e=document.createElement('div');e.style.cssText='position:fixed;inset:0;background:#000;z-index:99';document.body.appendChild(e);const r=ReactDOM.createRoot(e);
   r.render(sc==='Infermeria'?React.createElement(InfermeriaStage1018,{tipo:'visita',club:pl.club,avatarId:0,nome:pl.name,heroNum:9}):sc==='Discorso'?React.createElement(BordoCampoStage876,{club:pl.club,coachName:'Mister Prova'}):React.createElement(NozzeStage2571,{player:pl}));return()=>{r.unmount();e.remove();};};
  const LG=[],T0=performance.now(),lg=(...a)=>LG.push(Math.round(performance.now()-T0)+' '+a.join(' '));for(const f of ['_salto1222','_leggi470','_cotto496','_turno496','_disco502','_salva502']){const o=window[f];window[f]=function(a){lg(f,f==='_cotto496'?a.R.n:f==='_salva502'?a.n:f==='_turno496'?a._n3014:a);return o.apply(this,arguments);};}
  const v0=()=>((window.__CPM_VELO1029||{}).rivelate|0);const s=x=>new Promise(r=>setTimeout(r,x));
  const ch=apri();const t0=performance.now();while(!Lz.length&&performance.now()-t0<40000)await s(100);await s(att);ch();window.__chiusa=1;window.__CPM_T1222={saltati:0};const chiesti=Lz.slice(),scr0=_DB502.scritti;
  const t1=performance.now();await s(9000);while((_TURNO496.vivo||_CODA496.vivo||_TURNO496.q.length)&&performance.now()-t1<200000)await s(300);await s(1500);
  const ms=Math.round(performance.now()-t1);const sulDisco=await new Promise(ok=>_apri502(db=>{const q=db.transaction('teste').objectStore('teste').getAllKeys();q.onsuccess=()=>ok(q.result.map(k=>+String(k).split('|')[0]));}));
  window.__chiusa=0;lg('FINE ATTESA');const m0=v0(),t2=performance.now();const c2=apri();while(v0()===m0&&performance.now()-t2<40000)await s(50);const riap=Math.round(performance.now()-t2);c2();
  return{rip:window.__CPM_G3069,saltati:(window.__CPM_T1222||{}).saltati,chiesti,scr0,dopo:_DB502.scritti,persi:chiesti.filter(n=>!sulDisco.includes(+n)),filaMs:ms,riap};},[SAVE,sc,att]);
 clearInterval(iv);console.log(sc,JSON.stringify(r));await x.close();}
await b.close();srv.close();
