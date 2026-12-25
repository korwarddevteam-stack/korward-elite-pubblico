#!/usr/bin/env node
/* [25/12, seguito dei giri 2569-2575] GUARDIANO: la settimana delle nozze la finestra che si apre da sola e' il matrimonio. Ha una sola settimana
   l'anno (PO-917: prima della 1a giornata): se un'altra storia prendeva il posto restava un riquadro chiuso e slittava di un'estate.
   Tre carriere in cui succedeva davvero. Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2575C) = com'era, in nessuna delle tre si apre per primo. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1'; let giusti = 0; const CASI = [2, 4, 5];
const srv=await startServer(),port=srv.address().port,b=await launchBrowser();
const CL=[['b04','FC Werkstadt',70,'Deutsche Liga','🇩🇪'],['x1','AC Prova',50,'Lega A','🇮🇹'],['x2','AC Prova2',82,'Lega A','🇮🇹']];
for (const i of CASI) {const [id,n,p,lg,nat]=CL[i%3],s=4+i;const ctx=await b.newContext({viewport:{width:412,height:915}}),page=await ctx.newPage();await installCdnRoutes(page);
 const o=66+i*3;const save={phase:'career',player:{name:['Marco Rossi','Leo Serra','Ivo Conti','Teo Riva','Ugo Leoni','Elio Bassi','Nico Fabbri','Dario Greco'][i],nation:'Italia',avatarId:i,proStatus:'pro',proSeason:2,season:s,week:1,age:18+s,ovr:o,tutorialDone:true,club:{id,n,a:'WRK',p,c:'#dc2626',c2:'#111',nat,lg},coachTrust:60+i*3,stats:Object.fromEntries(['velocità','tecnica','fisico','mentalità','tiro','passaggio','dribbling','posizionamento'].map(k=>[k,o])),form:70,morale:72,fatigue:10,contract:{duration:i%2?1:3,wage:9000,expiresAtSeason:s+2},matches:0,totalMatches:60+i*30,goals:0,totalGoals:20+i*15,assists:0,matchHistory:[],bankBalance:520000*i,popularity:40+i*7,value:20,history:[],hasAgent:i%2===0,life:{stage:'coppia',name:'Giulia',since:{s:s-1,w:9}}}};
 await page.addInitScript(({s,r})=>{if(r)window.__CPM_NO_G2575C=1;window.__CPM_GLB=false;window.__CPM_POP224=1;window.__CPM_G199=1;localStorage.setItem('cpm-v3',JSON.stringify(s));},{s:save,r:ROSSO});
 await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{timeout:90000});await page.waitForFunction(()=>document.getElementById('root')?.children.length>0,null,{timeout:60000});await sleep(1200);
 try{await page.getByText('CONTINUA').first().click({timeout:8000});}catch(e){}
 await page.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:30000});await sleep(800);await page.evaluate(()=>{window.__CPM_CAREER.resolveOpening();window.__CPM_CAREER.goTab('dashboard');});await sleep(1500);
 const seq=[];let sposa=null;for(let k=0;k<8;k++){const r=await page.evaluate(()=>{const w=document.querySelector('[data-cpm="pop224"]'),t=(document.body.innerText||'');return {f:w?w.innerText.replace(/\s+/g,' ').slice(0,60):null,riq:/Vita privata/i.test(t)};});seq.push(r.f||(r.riq?'[riquadro Vita privata chiuso]':'-'));if(r.f&&/matrimonio/i.test(r.f)){sposa='finestra '+(k+1);break;}if(!r.f)break;await page.evaluate(()=>{const w=document.querySelector('[data-cpm="pop224"]');const bs=[...w.querySelectorAll('button')].filter(b=>b.offsetParent);bs[bs.length-1]?.click();});await sleep(900);}
 console.log(i,'S'+s,sposa||'NON in finestra',JSON.stringify(seq));if(sposa==='finestra 1')giusti++;await ctx.close();}
await b.close();srv.close();
const ok = ROSSO ? giusti === 0 : giusti === CASI.length;
console.log(`${ok ? 'VERDE' : 'ROSSO'} nozze-finestra-2575${ROSSO ? ' (braccio rosso)' : ''}: nozze in prima finestra ${giusti} su ${CASI.length}`); process.exit(ok ? 0 : 1);
