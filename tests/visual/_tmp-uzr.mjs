import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const s=await startServer(),b=await launchBrowser();const r=await apri(b,s.address().port,'ufficio',{dsf:5,props:{coachName:'Carlo Bruni'},sec:4.5,foto:[4],eti:'-uzr',prepara:['Carlo Bruni','Prova Eroe'],flag:(process.env.FL||'').split(',').filter(Boolean)});await b.close();s.close();
