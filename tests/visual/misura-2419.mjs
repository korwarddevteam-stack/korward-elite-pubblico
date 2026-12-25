// Giro 2419: scene (titolo, opzioni, esito) di piu' partite di fila. Origine: titoli degli highlight in una partita di campionato vera (min, punteggio, testo) — CPM_ROSSO=1 = __CPM_NO_G2418. Dalla sonda del test critico.
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
const N=+(process.env.N||1);const OFF=+(process.env.OFF||0);const ROSSO=process.env.CPM_ROSSO==='1';
const srv=await startServer(); const port=srv.address().port; const b=await launchBrowser(); const errs=[];
const clic=(page,re)=>page.evaluate((s)=>{const re=new RegExp(s);const x=[...document.querySelectorAll('button')].find(b=>b.offsetParent!==null&&re.test(b.textContent||''));if(x){x.click();return true}return false},re.source);
for(let n=0;n<N;n++){
 const {ctx,page}=await apriBancoV2(b,port,{k:'t412',w:412,h:915,touch:true},{errs});
 await page.evaluate((R)=>{window.__CPM_GLB=false;if(R)window.__CPM_NO_G2418=1;localStorage.setItem('cpm-match-speed','2');},ROSSO);
 const w=await page.evaluate((n)=>{const s=JSON.parse(localStorage.getItem('cpm-v3'));const p=s.player||s;const m=(p.calendar||[]).filter(m=>!m.played&&!m.type).sort((a,b)=>a.week-b.week)[n];return m&&m.week;},n+(+process.env.OFF||0));
 if(w){await page.evaluate((w)=>window.__CPM_CAREER.patch({week:w,weekLived:false,playedMd:null}),w);await sleep(1500);}
 try{await page.evaluate(()=>window.__CPM_CAREER.dismiss())}catch(e){}
 for(let k=0;k<12;k++){const r=await page.evaluate(()=>window.__CPM_CAREER.playMatch());if(r===true)break;if(r==='opening')await page.evaluate(()=>window.__CPM_CAREER.resolveOpening());else await sleep(500);}
 await page.waitForFunction(()=>window.__CPM_PHASE&&window.__CPM_PHASE()==='matchday',null,{timeout:30000,polling:100}).catch(()=>{});
 for(let k=0;k<40;k++){const f=await page.evaluate(()=>window.__CPM_PHASE()).catch(()=>null);if(f==='formations')break;await clic(page,/Gioca la partita|Vedi le formazioni/);await sleep(300);}
 await sleep(800);await clic(page,/Ingresso in campo/);
 await page.evaluate(()=>window.__CPM_AUTOPLAY(true,{seed:7}));
 const log=[];let lastPh='',lastMin=-1;const t0=Date.now();
 while(Date.now()-t0<400000){
  const s=await page.evaluate(()=>{const ph=window.__CPM_PHASE&&window.__CPM_PHASE();const t=document.body.innerText;const en=(t.match(/⚡\s*(\d+)%/)||[])[1];const mi=(t.match(/(\d{1,3})'/)||[])[1];const pos=(t.match(/(\d{1,2})%\s*[-–·]\s*(\d{1,2})%/)||[]).slice(1,3).join('/');const sc=window.__CPM_SCORE?JSON.stringify(window.__CPM_SCORE()):'';return {ph,en,mi,pos,sc};}).catch(()=>null);
  if(!s)break;
  if(s.ph!==lastPh&&/hl_intro|ended/.test(s.ph||''))log.push(`${s.ph} min ${s.mi} en ${s.en} ${s.sc}`);
  if(s.ph==='playing'&&s.pos&&+s.pos.split('/')[0]<15&&!global.__sh){global.__sh=1;await page.screenshot({path:'/tmp/ex/poss-'+n+'.jpg',type:'jpeg',quality:70});log.push('FOTO poss '+s.pos+' min '+s.mi);}
  if(s.ph==='playing'&&s.mi&&+s.mi!==lastMin&&(+s.mi%5===0||+s.mi<8)){log.push(`  min ${s.mi} en ${s.en} pos ${s.pos}`);lastMin=+s.mi;}
  if(s.ph==='hl_choose'&&s.ph!==lastPh){const t=await page.evaluate(()=>{const e=document.querySelector('[data-cpm="titolo-hl-v2"]')||document.querySelector('[data-cpm="titolo-mossa"]');if(!e)return null;let c=e;for(let i=0;i<3&&c.parentElement;i++)c=c.parentElement;return c.innerText.replace(/\s+/g,' ').slice(0,520)}).catch(()=>null);log.push('SCENA min '+s.mi+' '+s.sc+' | '+t);}
  if(s.ph==='hl_result'&&s.ph!==lastPh){await sleep(600);const t=await page.evaluate(()=>document.body.innerText.replace(/\s+/g,' ').slice(0,420)).catch(()=>null);log.push('ESITO | '+t);}
  lastPh=s.ph; if(s.ph==='ended')break; await sleep(250);
 }
 console.log(`PARTITA ${n+1} (sett ${w})\n`+log.join('\n'));
 await ctx.close();
}
await b.close();srv.close();if(errs.length)console.log('errori',errs.slice(0,3));
