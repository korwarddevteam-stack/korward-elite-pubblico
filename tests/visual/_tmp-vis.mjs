import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';import fs from 'node:fs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof voltiPronti225==='function',null,{timeout:90000});
const r=await p.evaluate(async()=>{await voltiPronti225(8000,false);const I=VOLTI23.idx;const out={g:I.g.map(x=>[x.n,x.k,x.h,x.f,x.p]),s:I.s.map(x=>[x.n,x.k,x.h,x.f,x.p]),base:I.base,sc:[]};
for(const [id,nm] of [['juve','Marco Ferrante'],['alm','Omar Santos'],['rom','Luca Bianchi'],['valdora','Marco Ferrante']])for(const gr of [2,3,4])for(const st of [1,2,3]){const s=semeAut2715({id},gr,st,nm),c=sceltaTifosi2715(s,nm);out.sc.push([id,gr,st,[...Array(8).keys()].map(i=>aspettoFigurina225(c(i)).file)])}return out});
fs.writeFileSync('/tmp/v/vis.json',JSON.stringify(r));console.log(r.g.length,r.s.length,r.base,JSON.stringify(r.g.slice(0,4)));await b.close();srv.close();
