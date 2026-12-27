import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { CONTA, dE } from './viso-braccia-1879.mjs';
const NN=process.argv[2]?process.argv[2].split(','):['Luca Ferri','Marco Bassi','Davide Conti','Paolo Greco','Andrea Riva','Simone Leone','Matteo Sala','Nicola Testa','Fabio Neri','Enrico Villa'];
const s=await startServer(),b=await launchBrowser();const fl=(process.env.FL||'').split(',').filter(Boolean);
const uno=async f=>{const r=await apri(b,s.address().port,process.env.SC||'ritiro',{dsf:2,props:{nomi:{eroe:'Marco Ferrante',mister:'Carlo Bruni',compagni:NN}},sec:7.6,prepara:[...NN,'Marco Ferrante','Carlo Bruni'],flag:f,pagina:p=>p.addInitScript(t=>{window.__CPM_TOD=t},process.env.TOD||'day'),conta:CONTA([60,100,140,180,220])});
 const M={};for(const [n,c,ma,av,vi] of r.g1878.c){if(!vi)continue;const q=M[c]=M[c]||{v:[],h:[],d:[]};q.v.push(vi);if(ma)q.h.push(ma),q.d.push(dE(ma,vi));if(av)q.d.push(dE(av,vi));}
 return M;};
const [A,B]=await Promise.all([uno([...fl,'__CPM_NO_G3073']),uno(fl)]);
for(const k of Object.keys(A).sort())console.log(k,'| prima viso',A[k].v[0].join(),'mano',(A[k].h[0]||[]).join(),'dE',A[k].d.join(' '),'| dopo viso',B[k]&&B[k].v[0].join(),'dE',B[k]&&B[k].d.join(' '));await b.close();s.close();
