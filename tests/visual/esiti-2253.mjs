/* [giro 2253 · PO-2480] SONDA (non guardiano) degli esiti della regola del vuoto lungo, in node sul motore (src/14): le 24 configurazioni
   vere della vissuta S12 (fixtures/cfg-202-s12.json) x NS semi, partita vissuta (brainLive), ogni scena d attacco giocata da giocaScena
   (2 tiri ogni assist, scelta fissa), braccio verde e rosso __CPM_NO_G2253 sulle stesse partite. Uso: NS=60 node esiti-2253.mjs (~4 min). */
import fs from 'node:fs';
const ROOT=new URL('../..',import.meta.url).pathname;
const src=fs.readFileSync(ROOT+'/src/14-motore-possesso.jsx','utf8');const code=src.slice(src.indexOf('/* CMAV-SRC-HEADER-END */')+25);
const CFG=JSON.parse(fs.readFileSync(ROOT+'/tests/visual/fixtures/cfg-202-s12.json'));
const NS=+(process.env.NS||10);
const arm=(W)=>{const crea=Function('decideExecution','window',code+'\nreturn creaMotorePossesso;')(undefined,W);
 const T={n:0,ge:0,ae:0,voto:0,gt:0,sc:0,gap30:0,gapM:0,scAtt:0};
 for(let s=0;s<CFG.length*NS;s++){const c0=CFG[s%CFG.length];const M=crea(Object.assign({},c0,{occasioniV2:true,brainLive:true,fin202:null,seed:(((c0.seed>>>0)^((1+Math.floor(s/CFG.length))*2654435761))>>>0)}));
  const H=M._g[M.HERO];const lato=H.team;let k=0;const mins=[];
  const run=(a,b2)=>{for(let m=a;m<=b2;m++)for(let b=0;b<22;b++){const evs=M.tick({min:Math.min(m,b2===46?45:90),dt:1/22,dec:true})||[];
    for(const e of evs){if(e.t!=='occasione_eroe')continue;mins.push(m);if(e.tipo==='difesa'){M.chiedi.riprendi({lato});continue;}
      T.scAtt++;const fam=(k++%3===2)?'assist':'tiro';const r=M.giocaScena({fam,stat:fam==='tiro'?'tiro':'passaggio',x:e.x,y:e.y,stats:c0.stats||c0.heroStats||{}});
      if(r&&r.ok){if(fam==='tiro')M.registra('tiro',lato,{esito:'gol'});else{M.registra('assist',lato,{});M.registra('tiro',lato,{esito:'gol',chi:-1});}M.chiedi.riprendi({centro:true,lato:lato==='home'?'away':'home'});}
      else M.chiedi.riprendi({lato:lato==='home'?'away':'home'});}}};
  run(1,46);M.chiedi.riprendi({centro:true,lato:'away'});run(46,93);
  const q=(M.pagelle()||[]).find(x=>x.eroe||x.i===M.HERO)||{};const t=M.tabellino();
  T.n++;T.ge+=q.gol|0;T.ae+=q.assist|0;T.voto+=+q.voto||0;T.gt+=(t.home.gol|0)+(t.away.gol|0);T.sc+=mins.length;
  const p=[0,...mins.filter(x=>x<=90),90];let g=0;for(let i=1;i<p.length;i++)g=Math.max(g,p[i]-p[i-1]);T.gapM+=g;if(g>=30)T.gap30++;}
 const o={};for(const k in T)o[k]=k==='n'||k==='gap30'?T[k]:+(T[k]/T.n).toFixed(3);return o;};
console.log('verde',JSON.stringify(arm({__CPM_NO_TETTO202:false})));
console.log('rosso',JSON.stringify(arm({__CPM_NO_G2253:1})));
