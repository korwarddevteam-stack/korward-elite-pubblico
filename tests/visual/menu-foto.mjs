import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const src=fs.readFileSync('copia-331.mjs','utf8');
const SAVE=eval('('+src.match(/const SAVE = (\{[\s\S]*?\n  contract:.*\} \});/)[1]+')');
const t=process.env.T||'oggi',out='/tmp/f/';const [W,H]=(process.env.WH||'384x758').split('x').map(Number);
Object.assign(SAVE.player,{name:'Samuel Francy Vairo',avatarId:+(process.env.AV||2),age:28,season:11,week:26,ovr:91,voltoEroe:832,club:{id:'mun',n:'Manchester Rovers',a:'MCR',p:88,c:'#dc2626',c2:'#f5f5f5',nat:'🏴󠁧󠁢󠁥󠁮󠁧󠁿',lg:'Premier Division'}});
const S2=JSON.parse(JSON.stringify(SAVE));Object.assign(S2.player,{name:'Marco Riva',voltoEroe:null,club:{id:'mad',n:'CF Madrid',a:'CFM',p:88,c:'#ffffff',c2:'#111111',nat:'🇪🇸',lg:'Liga Ibérica'},season:2,week:9,ovr:74,avatarId:5});
const srv=await startServer(),port=srv.address().port,b=await launchBrowser();
const cosa=(process.env.COSA||'menu,zero,opzioni,home').split(',');
for(const c of cosa){
 const ctx=await b.newContext({viewport:{width:W,height:H},deviceScaleFactor:+(process.env.DPR||1),serviceWorkers:'block',hasTouch:true,isMobile:true});const p=await ctx.newPage();await installCdnRoutes(p);
 p.on('pageerror',e=>console.log(c,'ERR',String(e.message).slice(0,200)));
 const q=process.env.Q||'';
 await p.addInitScript(({sv,s2,c,en,gr})=>{if(sessionStorage.a)return;sessionStorage.a=1;if(c!=='zero'){localStorage.setItem('cpm-v3',JSON.stringify({...sv,savedAt:Date.now(),timestamp:Date.now()}));if(c==='due'||c==='tre')localStorage.setItem('cpm-v3-s2',JSON.stringify(s2));if(c==='tre')localStorage.setItem('cpm-v3-s3',JSON.stringify({...s2,player:{...s2.player,name:'Luca Neri'}}));}localStorage.setItem('cpm-lingua',en?'en':'it');if(gr)localStorage.setItem('cpm-testo-grande',gr);},{sv:SAVE,s2:S2,c,en:/lang=en/.test(q),gr:process.env.GR});
 await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?filo=1${q}`,{waitUntil:'load',timeout:90000});await p.waitForFunction(()=>document.querySelector('[data-main1535],[data-cpm=home-cta]'),{timeout:90000});await sleep(4000);
 if(c==='opzioni'){await p.getByText(/^(Opzioni|Options)$/).last().click();await sleep(1500);}
 if(c==='home'){await p.locator('[data-main1535]').click();await sleep(9000);}
 if(process.env.JS)console.log(c,JSON.stringify(await p.evaluate(process.env.JS)));
 await p.screenshot({path:`${out}${t}-${c}.png`,fullPage:false});await ctx.close();}
await b.close();srv.close();
