import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const FL=JSON.parse(process.env.CPM_FLAGS||'{}'),SUF=process.env.SUF||'';
const srv=await startServer(),b=await launchBrowser();
const C=[['Marco Ferrante',3,0],['Kevin Diallo',5,17],['Paul Holm',1,33],['Omar Santos',8,52],['Luca Bassi',2,71],['Jon Reyes',6,90]];
if(process.env.DIST){const p=await b.newPage();await installCdnRoutes(p);await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);await p.waitForFunction(()=>{try{_caricaVolti23();return !!window.__CPM_FIG240('Kone','mister')}catch(e){return false}},null,{timeout:60000});
console.log(await p.evaluate(()=>{const M={};for(const c of CLUBS){const f=__CPM_FIG240(chiavePres2620(c),'dirigente');(M[f&&f.file]=M[f&&f.file]||[]).push(c.id)}return JSON.stringify([CLUBS.length,Object.keys(M).length,Object.values(M).map(x=>x.length).sort((a,b)=>b-a).slice(0,12),Object.keys(M).slice(0,3),U18_CLUBS.slice(0,2).map(c=>[c.id,c.n])])}));await b.close();srv.close();process.exit(0)}
async function metà(L){const ctx=await b.newContext({viewport:{width:384,height:758},deviceScaleFactor:2,serviceWorkers:'block'}),p=await ctx.newPage();await installCdnRoutes(p);
await p.addInitScript(o=>Object.assign(window,o),{__CPM_GLB:true,...FL});await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load',timeout:120000});
await p.waitForFunction(()=>{try{_caricaVolti23();return !!window.__CPM_FIG240('Kone','mister')&&document.getElementById('root').children.length>0}catch(e){return false}},null,{timeout:90000});
await p.evaluate(async C=>{document.getElementById('root').style.display='none';preparaTeste502(C.map(c=>c[0]).concat(C.map(c=>aspettoFigurina225(chiavePres2620(CLUBS[c[2]]),'dirigente'))));await new Promise(r=>setTimeout(r,1500));},L);
await p.waitForFunction(()=>_nessunoInArrivo1073(),null,{timeout:60000}).catch(()=>{});
for(const c of L){await p.evaluate(c=>{window.__CPM_VELO1029=null;const el=document.createElement('div');el.id='bf';el.style.cssText='position:fixed;inset:0;background:#000;z-index:9999';document.body.appendChild(el);const k=CLUBS[c[2]];window.__rf=ReactDOM.createRoot(el);window.__rf.render(React.createElement(FirmaStage1019,{club:k,tipo:'trasferimento',nome:c[0],avatarId:c[1],heroNum:9}));},c);
await p.waitForFunction(()=>{const v=window.__CPM_VELO1029;return v&&v.velate>0&&v.rivelate>=v.velate},null,{timeout:60000}).catch(()=>{});
await p.waitForFunction(()=>window.__CPM_F1019&&window.__CPM_F1019.fase==='foto',null,{timeout:30000}).catch(()=>console.log('no foto'));await sleep(4200);
await p.screenshot({path:`/tmp/v/fir-${c[0].split(' ')[1]}${SUF}.jpg`,type:'jpeg',quality:92});
await p.evaluate(()=>{window.__CPM_G240W={chiedi:true,scena:'firma',esiti:[],raggio:.18,foto:[],fotoMax:0,tutti:false,rif532:true}});await p.waitForFunction(()=>window.__CPM_G240W.esiti.length>0,null,{timeout:20000}).catch(()=>{});
console.log(c[0],await p.evaluate(()=>JSON.stringify((window.__CPM_G240W.esiti[0]||{corpi:[]}).corpi.map(c=>[c.nome,c.ruolo,c.reso]))));
await p.evaluate(()=>{window.__rf.unmount();document.getElementById('bf').remove()});await sleep(300);}await ctx.close();}
await Promise.all([metà(C.slice(0,3)),metà(C.slice(3))]).catch(e=>console.log(String(e).slice(0,300)));await b.close();srv.close();process.exit(0);
