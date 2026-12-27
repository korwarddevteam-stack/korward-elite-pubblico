import { startServer, launchBrowser } from './lib/harness.mjs';import { apri } from './braccia-passi-1610.mjs';
const [sc,nomi,ft,fl]=process.argv.slice(2),srv=await startServer(),b=await launchBrowser(),q=nomi.split(',').map((n,i)=>[n,i]);
const uno=async()=>{while(q.length){const [n,i]=q.shift();const r=await apri(b,srv.address().port,sc,{props:{nome:n,heroName:n,eroe:n},prepara:[n],foto:ft.split(',').map(Number),sec:Math.max(...ft.split(',').map(Number))+.3,eti:'-z'+(fl||'')+i,dsf:3,flag:fl?fl.split('+'):[],pagina:p=>p.setViewportSize({width:384,height:758})});console.log(n,r.su,r.pe[0]||'');}};
await Promise.all([uno(),uno(),uno()]);await b.close();srv.close();
