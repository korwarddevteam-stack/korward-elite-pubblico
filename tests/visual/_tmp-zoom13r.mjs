import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const srv=await startServer(),b=await launchBrowser();const N="Luca Ferri,Marco Bassi,Davide Conti,Paolo Greco,Andrea Riva,Simone Leone,Matteo Sala,Nicola Testa,Fabio Neri,Enrico Villa".split(',');
const r=await apri(b,srv.address().port,'ritiro',{props:{nomi:{eroe:'Marco Ferrante',mister:'Carlo Bruni',compagni:N}},dsf:2,sec:6.2,foto:[6],zoom:[0,1,2,3,4,5,6,7,8,9,10,11],eti:'-z13r',flag:['__CPM_NO_G3113'],prepara:[...N,'Marco Ferrante'],pagina:p=>p.addInitScript(()=>{window.__CPM_TOD='dusk';window.__CPM_EROE23={nome:'Marco Ferrante'};})});
console.log(r.files);await b.close();srv.close();
