import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const N=['Marco Ferrante','Luca Ferri','Marco Bassi','Davide Conti','Paolo Greco','Andrea Riva','Simone Leone','Matteo Sala','Nicola Testa','Fabio Neri','Enrico Villa'];
const s=await startServer(),b=await launchBrowser();const r=await apri(b,s.address().port,'ritiro',{props:{nomi:{eroe:N[0],mister:'Carlo Bruni',compagni:N.slice(1)}},sec:0.3,prepara:N,pagina:p=>p.addInitScript(()=>{window.__CPM_TOD='day'}),
conta:`const o=[];for(const [k,R] of Object.entries(TESTE470.rit)){if(!R||!R.pe)continue;const f=VOLTI23.idx.g.concat(VOLTI23.idx.s).find(x=>String(x.n)===String(k).replace(/\\D.*$/,''));o.push([k,f&&f.k,f&&f.h,f&&f.p,R.pe.map(Math.round).join()]);}window.__B80.g1878={c:o}`});
for(const x of r.g1878.c)console.log(x.join(' '),x[3]&&[0,2,4].map(i=>parseInt(x[3].slice(i,i+2),16)).join());console.log(r.err1610||'');await b.close();s.close();
