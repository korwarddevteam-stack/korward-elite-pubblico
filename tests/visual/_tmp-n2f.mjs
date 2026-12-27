import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext()).newPage();await installCdnRoutes(p);await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);
await p.waitForFunction(()=>{try{_caricaVolti23();return !!window.__CPM_FIG240('Kone','mister')}catch(e){return false}},null,{timeout:90000});
console.log(await p.evaluate(L=>L.map(n=>n+' '+aspettoFigurina225(n).n+' '+aspettoFigurina225(n).file).join('\n'),process.argv[2].split(',')));await b.close();srv.close();
