#!/usr/bin/env node
/* [giro 987 PO-1143 «cartellone sponsor sopra al tabellino sembra doppio e sovrapposto»] GUARDIANO a 412x915 della sala stampa disegnata
   (forceInterview). Riprodotto: sopra il tabellino stavano DUE file sfalsate di marchi (3 + 2). VERDE → una fila sola ([data-cpm=fila987]),
   tutta sopra il tabellino. ROSSO (__CPM_NO_G987) → due file. Uso: node cartellone-987.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
async function braccio(rosso){
const server = await startServer(); const port = server.address().port;
const browser = await launchBrowser();
const ctx = await browser.newContext({ viewport:{width:412,height:915}, deviceScaleFactor:2 });
await installCdnRoutes(ctx);
const page = await ctx.newPage();
const err=[]; page.on('pageerror',e=>err.push(String(e).slice(0,160)));
/* [7.948] IL CRITERIO NON E' «zero canvas»: dalla regola di coerenza la scenografia e' quella 3D che
   c'era gia', quindi un canvas ci DEVE essere. Cio' che deve sparire e' il CH38, e il fatto misurabile
   e' che il suo modello non venga MAI chiesto alla rete. */

await page.addInitScript((r)=>{ window.__CPM_NO_G1187=1;/* [giro 1187b] guardiano della sala 2D (ritirata della 3D) */ /* [7.948] NON si spengono i modelli: la sonda spegnendoli impediva al braccio ROSSO di caricare
     il CH38, quindi il guardiano passava in entrambi i bracci e non provava niente. */ if(r) window.__CPM_NO_G987=true;
  const save={phase:'career',player:{name:'Carrascito',nation:'Italia',avatarId:3,proStatus:'pro',
    season:11,week:39,age:28,ovr:93,
    club:{id:'mer',n:'FC Merseyside',a:'MER',p:88,c:'#8e1f33',c2:'#f0b33a',nat:'🏴',lg:'Premier Division'},
    stats:{'velocità':92,tecnica:93,fisico:88,'mentalità':92,tiro:94,passaggio:90,dribbling:92,posizionamento:93},
    form:95,morale:100,fatigue:37,popularity:90,value:120,bankBalance:2000000,
    contract:{duration:3,wage:120000,expiresAtSeason:14}}};
  try{localStorage.setItem('cpm-v3',JSON.stringify(save));}catch(_e){}
}, rosso);
await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil:'load', timeout:90000 });
await page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length>0;},{timeout:60000}).catch(()=>{});
await sleep(1500);
try{ await page.getByText('CONTINUA',{exact:false}).first().click({timeout:8000}); }catch(_e){}
await page.waitForFunction(()=>!!(window.__CPM_CAREER&&window.__CPM_CAREER.forceInterview),{timeout:25000}).catch(()=>{});
const apri = await page.evaluate(()=>{ try{ return window.__CPM_CAREER.forceInterview('win'); }catch(e){ return 'error:'+e; } });
await sleep(2800);
await page.screenshot({ path:'/tmp/p987/cartellone-'+(rosso?'rosso':'verde')+'.png' });
const m = await page.evaluate(()=>{
  const sc=document.querySelector('[data-cpm-scena="intervista2d"]'); if(!sc) return null;
  const tab=sc.querySelector('[data-cpm="tabellino24"]'); if(!tab) return {tab:false};
  const tt=tab.getBoundingClientRect().top;
  const sp=[...sc.querySelectorAll('span')].filter(x=>{const r=x.getBoundingClientRect();return r.bottom<=tt+1&&r.height>0&&/Korward|^[A-Z]/.test(x.textContent||'')&&x.children.length<4&&getComputedStyle(x).fontWeight>=800&&r.top>sc.getBoundingClientRect().top;});
  const righe=new Set(sp.map(x=>Math.round((x.getBoundingClientRect().top+x.getBoundingClientRect().bottom)/2/6)));
  const stac=[...sc.querySelectorAll('[data-cpm="marchio144p"]')].filter(x=>x.getBoundingClientRect().bottom>tt+1).length;
  return {tab:true,righe:righe.size,marchi:sp.length,sottoTab:stac,filaDom:sc.querySelectorAll('[data-cpm=fila987]').length};
});
await browser.close(); await new Promise(r=>server.close(r));
return {m,err};
}
const v=await braccio(false), r=await braccio(true);
console.log('VERDE :',JSON.stringify(v)); console.log('ROSSO :',JSON.stringify(r));
const g=[];
if(!v.m||!v.m.tab) g.push('verde: scena o tabellino non trovati');
else{ if(v.m.righe!==1) g.push('verde: le file di marchi sopra il tabellino sono '+v.m.righe+' (attesa 1)'); if(v.m.sottoTab) g.push('verde: marchi sotto il bordo del tabellino'); if(v.m.filaDom!==1) g.push('verde: file nel DOM '+v.m.filaDom); }
if(!r.m||!r.m.tab) g.push('rosso: scena o tabellino non trovati');
else if(r.m.righe<2) g.push('rosso: il difetto non si vede (file '+r.m.righe+')');
if(v.err.length||r.err.length) g.push('errori di pagina '+(v.err[0]||r.err[0]));
if(g.length){console.log('\u274c cartellone-987');g.forEach(x=>console.log('  · '+x));process.exit(1);}
console.log('\u2705 cartellone-987: una sola fila di marchi sopra il tabellino; col rosso __CPM_NO_G987 sono due');
