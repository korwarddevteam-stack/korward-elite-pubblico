import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs'; import { CONTA, dE } from './viso-braccia-1879.mjs';
const NN=['Luca Ferri','Simone Leone','Adama Sow','Andrea Riva','Davide Conti','Matteo Sala','Kofi Mensah','Paolo Greco','Sadio Silva','Marco Bassi'];
const s=await startServer(),b=await launchBrowser();const med=a=>a.sort((x,y)=>x-y)[a.length>>1];
const uno=async (nn,v)=>{const r=await apri(b,s.address().port,'ritiro',{dsf:2,props:{nomi:{eroe:'Marco Ferrante',mister:'Carlo Bruni',compagni:nn}},sec:7.6,prepara:[...nn,'Marco Ferrante','Carlo Bruni'],flag:['__CPM_NO_G3073'],pagina:p=>p.addInitScript(v=>{window.__CPM_TOD='day';window.__CPM_CORPO1879={'ritiro-day':{tutti:v}};},v),conta:CONTA([40,60,80,100,120,140,160,180,200,220])});
 const M={};for(const [n,c,ma,av,vi] of r.g1878.c)if(vi)for(const x of [ma,av])if(x)(M[c.replace(/^\w+ /,'')]=M[c.replace(/^\w+ /,'')]||[]).push(dE(x,vi));return Object.entries(M).map(([k,d])=>k.split(' ')[0]+k.slice(-6)+':'+med(d)).join('  ');};
const V=JSON.parse(process.argv[2]);const N2=[...NN.slice(5),...NN.slice(0,5)];
const L=V.flatMap(v=>[[NN,v],[N2,v]]);const q=[...L.keys()],out=[];await Promise.all([0,1,2].map(async()=>{while(q.length){const i=q.shift();console.log(JSON.stringify(L[i][1])+' '+await uno(...L[i]));}}));await b.close();s.close();
