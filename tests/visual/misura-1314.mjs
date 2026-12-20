/* [giro 1084, PO-1314] Sonda (non guardiano): forza l'esito «parata» (o K=<tipo>) sulle scene di tiro di misura-367 e misura quanto il bersaglio dell'arco dista di lato dal portiere al calcio (lato0) e all'arrivo (latoArrivo). Uso: CPM_CHROME=... K=saved node misura-1314.mjs */
import { tiro, SCENE_367 } from './misura-367.mjs';
import { startServer } from './lib/harness.mjs';
const srv=await startServer(); const port=srv.address().port;
const SC = SCENE_367.split(',').map(s => { const [gi, ai, fam] = s.split(':'); return { gi, ai, fam }; }).filter(s=>!/rigore/.test(s.fam));
const out=[];
for (let i=0;i<SC.length;i+=3){
  const res = await Promise.all(SC.slice(i,i+3).map(sc=>tiro(null,port,sc,{kind:process.env.K||'saved'})));
  for(const o of res){ if(o.skip){console.log(o.sc.gi,o.sc.fam,'skip',o.skip);continue;}
    const R=o.R||[]; const iK=R.findIndex(r=>r.at&&r.aT>=0); if(iK<0){console.log(o.sc.gi,'no kick');continue;}
    const T=R.slice(iK); const iA=T.findIndex(r=>!r.at); const A=iA>0?T[iA-1]:T[T.length-1];
    // distanza pallone-portiere all'ultimo fotogramma dell'arco, e partenza del portiere
    const k=T[0]; const dGk0=Math.hypot(k.atx-k.gx,k.atz-k.gz);
    const dz0=Math.abs(k.atz-k.gz), dzA=Math.abs(A.bz-A.gz);
    const r={gi:o.sc.gi,fam:o.sc.fam,ok:k.ok,atz:+k.atz?.toFixed(2),gz0:+k.gz?.toFixed(2),lato0:+dz0.toFixed(2),latoArrivo:+dzA.toFixed(2),by:+A.by.toFixed(2),pa:[...new Set(T.map(x=>x.pa).filter(Boolean))].join('/')};
    out.push(r); console.log(JSON.stringify(r));}
}
const L=out.map(r=>r.lato0).sort((a,b)=>a-b); console.log('n',L.length,'mediana lato bersaglio-portiere al calcio',L[L.length>>1],'quota <0.6m',(L.filter(x=>x<0.6).length/L.length).toFixed(2));
srv.close(); process.exit(0);
