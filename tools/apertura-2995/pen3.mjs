/* partita di FC Capitale: scena forzata GI, azioni AZ; MODE bozza/finale */
import fs from 'node:fs'; import {OROLOGIO,GRABI,RND} from './rig.mjs'; import {ZOOM} from './zoom.mjs';
process.env.CPM_CHROME='/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('../../tests/visual/lib/harness.mjs');
const E=process.env,O=E.OUT+'/',W=+(E.GW||270),H=+(E.GH||480),OGNI=+(E.OGNI||6),GI=+(E.GI||5),AZ=(E.AZ||'0').split(',').map(Number),SEC=+(E.SEC||9); fs.mkdirSync(O,{recursive:true});
const save=JSON.parse(fs.readFileSync(new URL('./salvataggio.json',import.meta.url))),srv=await startServer(), b=await launchBrowser();
const p=await (await b.newContext({viewport:{width:412,height:915},deviceScaleFactor:E.UI?2.625:1})).newPage(); await installCdnRoutes(p); p.on('pageerror',e=>console.log('ERR',String(e).slice(0,200)));
await p.addInitScript(RND,+(E.SEED||7)); await p.addInitScript(GRABI); await p.addInitScript(OROLOGIO); await p.addInitScript(ZOOM);
await p.addInitScript(([s,t])=>{window.__CPM_GLB=true;window.__CPM_TOD=t;window.__CPM_PRESENT=1;window.__CPM_CINE=1;window.__CPM_REALWAIT=1;localStorage.setItem('cpm-match-speed','1');if(!sessionStorage.getItem('__p')){localStorage.setItem('cpm-v3',JSON.stringify(s));sessionStorage.setItem('__p','1');}},[save,E.TOD||'night']);
const T0=Date.now(),log=(...a)=>console.log(((Date.now()-T0)/1000)|0,...a); const shot=n=>p.screenshot({path:O+n+'.jpg',type:'jpeg',quality:93,animations:'allow'});
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load',timeout:90000});
await p.waitForFunction(()=>document.getElementById('root').children.length>0); await sleep(1200);
try{await p.getByText('Continua',{exact:false}).first().click({timeout:5000});}catch(e){}
await p.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:30000}); await sleep(1500); await p.evaluate(()=>{try{window.__CPM_CAREER.dismiss();}catch(e){}});
for(let t=0;t<8;t++){const r=await p.evaluate(()=>window.__CPM_CAREER.playMatch());log('play',r);if(r===true)break;await shot('dbg'+t);await p.evaluate(()=>window.__CPM_CAREER.step&&window.__CPM_CAREER.step()).catch(()=>{});await sleep(1000);}
await p.evaluate(()=>window.__FILM.on()); await p.waitForFunction(()=>!!window.__CPM_AUTOPLAY,null,{timeout:20000,polling:100});
await p.evaluate(()=>window.__CPM_AUTOPLAY(true,{seed:3,policy:'shot',tickMs:150}));
for(let k=0;k<6000;k++){const ph=await p.evaluate(()=>window.__CPM_PHASE?window.__CPM_PHASE():'').catch(()=>'');if(ph==='playing'||ph.startsWith('hl_'))break;await p.evaluate(()=>window.__FILM.passo(100,true));await sleep(4);}
for(let k=0;k<400;k++){if(await p.evaluate(async()=>{await window.__FILM.passo(1,true);return(window.__CPM_MXCLIP|0)>0;}))break;await sleep(50);} await sleep(3000); log('in gioco');
log('prepara',await p.evaluate(([es,ht])=>{let n=0;if(ht!==''){const g=window.goalContext;window.goalContext=o=>{const c=g(o);c.heat=+ht;window.__HT=1;return c;};}
 let e=null;if(es){const C=window.CELEBRATIONS,k=C.find(x=>x.id===es);if(k){k.heat=[0,3];C.splice(0,C.length,k);e=k.id;}}return{esultanza:e};},[E.ESULT||'',E.CALORE||'']));
await p.evaluate(()=>{window.__CPM_AUTOPLAY(false);window.__CPM_FORCE_INTRO=1;});
for(const k of AZ){ let n=0; const pre='a'+k+'-';
 const f=async(sv,ph)=>{const x=await p.evaluate(([d,s])=>window.__FILM.passo(d,s).then(()=>window.__CPM_PHASE()),[1000/30,!sv]);
  if(sv&&n>=+(E.DA||0)){const u=await p.evaluate(([w,h])=>window.__GZ(w,h,0.92),[W,H]);if(u)fs.writeFileSync(O+pre+String(n).padStart(4,'0')+'-'+x+'.jpg',Buffer.from(u.split(',')[1],'base64'));} else await p.evaluate(()=>window.__ZT&&window.__ZT()); n++;return x;};
 await p.evaluate(()=>{window.__ZR=1;}); await p.evaluate(g=>window.__CPM_FORCE_SIT(g,true),GI);
 let vis=false,c=0; for(let i=0;i<400;i++){const ph=await f(n%OGNI===0&&!E.NOINTRO); if(ph!==f.p){log(k,ph,n,(await p.evaluate(()=>document.body.innerText.replace(/\n+/g,' · '))).slice(0,420));f.p=ph;} if(ph==='hl_intro'){vis=true;if(E.UI&&n%20===0)await shot('ui-intro'+n);} if(ph==='hl_choose'&&(vis||i>60)&&++c>+(E.ATT||45))break;}
 if(E.UI)await shot('ui-choose'+k);
 if(E.ESITO)await p.evaluate(e=>{window.__CPM_FORCE_OUTCOME=e;},E.ESITO);
 const BT=(E.BTNS||"").split("|")[k]||['angolato e preciso','Tiro potente',"all.incrocio",'Cucchiaio'][k];
 if(E.BW)await p.evaluate(w=>{window.__BW=w;window.__ZMAX=1.9;window.__ZT0=0.2;},+E.BW);
 log('clic',BT,await p.evaluate(t=>{const rx=new RegExp(t,'i');const x=[...document.querySelectorAll('button')].find(b=>rx.test(b.textContent));if(!x)return [...document.querySelectorAll('button')].map(b=>b.textContent).join('|');x.click();return true;},BT),n);
 for(let i=0;i<SEC*30;i++){const ph=await f(n%OGNI===0);if(i===60)log((await p.evaluate(()=>document.body.innerText.replace(/\n+/g,' · '))).slice(0,300));if(E.UI&&i===75)await shot('ui-esito'+k);if(ph!=='hl_result'&&i>30)break;}
 log('fine',k,n,await p.evaluate(()=>[window.__HT,JSON.stringify(window.__CPM_CELEB||null).slice(0,300)])); f.p='';
}
await b.close();srv.close();
