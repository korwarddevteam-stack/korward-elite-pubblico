import { startServer, launchBrowser } from './lib/harness.mjs'; import { apri } from './braccia-passi-1610.mjs';
const s=await startServer(),b=await launchBrowser();const r=await apri(b,s.address().port,'aereo',{senzaCorpi:true,foto:[2,5,8,12],sec:12.5,eti:'-a'});console.log(r.mont,r.su,r.err1610,r.pe,r.files);await b.close();s.close();
