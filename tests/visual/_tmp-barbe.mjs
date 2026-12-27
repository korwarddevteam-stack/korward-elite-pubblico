import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({serviceWorkers:'block'})).newPage();await installCdnRoutes(p);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load',timeout:120000});
await p.waitForFunction(()=>{try{_caricaVolti23();return !!window.__CPM_FIG240('Kone','mister')}catch(e){return false}},null,{timeout:90000});
const F=['Marco','Luca','Paolo','Andrea','Ivan','Diego','Omar','Kevin','Hugo','Pierre','Jan','Lars','Tom'],G=['Rossi','Greco','Sala','Silva','Dupont','Berg','Diop','Costa','Marin','Kovac','Weber','Santos'];
const N=[];for(const f of F)for(const g of G)N.push(f+' '+g);
console.log(await p.evaluate(async N=>{preparaTeste502([N[0]]);await new Promise(r=>setTimeout(r,6000));const o={};for(const n of N){const f=window.__CPM_FIG240(n,'eroe');const r=TESTE470.dati.t[f.n+''];const c=r&&('barba'+r[10]);(o[c]=o[c]||[]).push(n+'/'+f.n);}return Object.entries(o).map(([c,l])=>c+' '+l.length+': '+l.slice(0,40).join(', ')).join('\n')},N));await b.close();srv.close();process.exit(0);
