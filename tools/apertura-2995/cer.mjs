/* MODO=ingresso|cup|curva : filma ingresso o cerimonie nella carriera, orologio a passi */
import fs from 'node:fs'; import {OROLOGIO,GRABI,RND} from './rig.mjs';
process.env.CPM_CHROME='/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('../../tests/visual/lib/harness.mjs');
const E=process.env,O=E.OUT+'/',W=+(E.GW||864),H=+(E.GH||1728),OGNI=+(E.OGNI||1),MODO=E.MODO,SEC=+(E.SEC||10); fs.mkdirSync(O,{recursive:true});
const save=JSON.parse(fs.readFileSync(new URL('./salvataggio.json',import.meta.url))),srv=await startServer(), b=await launchBrowser();
if(MODO==='ingresso'){const pl=save.player,w=pl.week|0;pl.cup={active:true,eliminated:false,champion:false,results:[],round:2};pl.calendar=[{matchday:1300+w,week:w,opponentName:'FC Nerazzurri',opponentId:'inter',isHome:true,played:false,type:'cup',cupRound:2,cupRoundName:'Quarti di Finale'}];}
const p=await (await b.newContext({viewport:{width:412,height:824},deviceScaleFactor:1})).newPage(); await installCdnRoutes(p); p.on('pageerror',e=>console.log('ERR',String(e).slice(0,200)));
await p.addInitScript(RND,+(E.SEED||7)); await p.addInitScript(GRABI); await p.addInitScript(OROLOGIO);
await p.addInitScript(([s,t,m,co])=>{window.__CPM_GLB=true;window.__CPM_TOD=t;window.__CPM_PRESENT=1;window.__CPM_CINE=1;window.__CPM_REALWAIT=1;window.__CPM_FOLLA129_ANIM=1;if(m==='ingresso'){window.__CPM_WALKTEST74=1;window.__CPM_TIPO206='big';if(co)window.__CPM_FORZA244=co;}else window.__CPM_CER_HOLD=true;localStorage.setItem('cpm-match-speed','1');if(!sessionStorage.getItem('__p')){localStorage.setItem('cpm-v3',JSON.stringify(s));sessionStorage.setItem('__p','1');}},[save,E.TOD||'dusk',MODO,E.COREO||'']);
const T0=Date.now(),log=(...a)=>console.log(((Date.now()-T0)/1000)|0,...a);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&cpmwx=partly`,{waitUntil:'load',timeout:90000});
await p.waitForFunction(()=>document.getElementById('root').children.length>0); await sleep(1200);
try{await p.getByText('Continua',{exact:false}).first().click({timeout:5000});}catch(e){}
await p.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:30000}); await sleep(1500); await p.evaluate(()=>{try{window.__CPM_CAREER.dismiss();}catch(e){}});
for(let t=0;t<8;t++){const r=await p.evaluate(()=>window.__CPM_CAREER.playMatch());log('play',r);if(r===true)break;await p.evaluate(()=>window.__CPM_CAREER.step&&window.__CPM_CAREER.step()).catch(()=>{});await sleep(1000);}
const ph=()=>p.evaluate(()=>window.__CPM_PHASE&&window.__CPM_PHASE()).catch(()=>null);
const scatta=async n=>{const u=await p.evaluate(([w,h])=>window.__GRAB(w,h,0.92),[W,H]);if(u)fs.writeFileSync(O+String(n).padStart(4,'0')+'.jpg',Buffer.from(u.split(',')[1],'base64'));};
if(MODO==='ingresso'){
 for(let k=0;k<90&&(await ph())!=='walkout';k++){await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>/Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent||'')&&!/Salta/i.test(b.textContent||''));if(x)x.click();});await sleep(500);}
 log('walkout',await ph()); await p.waitForFunction(()=>(window.__CPM_MXCLIP|0)>0||!!window.__R,null,{timeout:90000}).catch(()=>{}); await sleep(+(E.CARICA||4000));
}else{
 await p.evaluate(()=>window.__FILM.on()); await p.waitForFunction(()=>!!window.__CPM_AUTOPLAY,null,{timeout:20000,polling:100});
 await p.evaluate(()=>window.__CPM_AUTOPLAY(true,{seed:3,policy:'shot',tickMs:150}));
 for(let k=0;k<6000;k++){const x=await ph();if(x==='playing'||(x||'').startsWith('hl_'))break;await p.evaluate(()=>window.__FILM.passo(100,true));await sleep(4);}
 for(let k=0;k<400;k++){if(await p.evaluate(async()=>{await window.__FILM.passo(1,true);return(window.__CPM_MXCLIP|0)>0;}))break;await sleep(50);} await sleep(3000); log('in gioco');
 await p.evaluate(()=>window.__CPM_AUTOPLAY(false));
 await p.evaluate(m=>window.__CPM_FORCE_CEREMONY(m==='curva'?{name:'VITTORIA',kind:'curva',light:true,festa:{titolo:'Il derby è vostro',riga:'…',punteggio:'3-2',avversario:'FC Nerazzurri',casa:true,voci:[]},curva:{tipo:'festa',tifo:'festa',perche:'prova',variante:'onda'}}:{kind:m,name:'COPPA NAZIONALE'}),MODO);
 for(let k=0;k<+(E.PRE||30);k++){await p.evaluate(()=>window.__FILM.passo(1,true));await sleep(120);}
}
await p.evaluate(()=>window.__FILM.on()); let ult='';
const segno=()=>p.evaluate(()=>{const R=window.__R;if(!R||!R.sc)return -1;let n=0;R.sc.traverse(o=>{const g=o.geometry&&o.geometry.type||'';if(o.isMesh&&/^Cone|^Cylinder/.test(g)&&o.material&&o.material.transparent&&o.material.opacity<0.9&&o.geometry.parameters&&(o.geometry.parameters.radialSegments||9)<=6){o.material.visible=false;n++;}});return n;});console.log('segni',await segno());
for(let i=0;i<SEC*30;i++){const sv=i%OGNI===0&&i>=+(E.DA||0)*30;await p.evaluate(s=>window.__FILM.passo(1000/30,s),!sv);if(sv)await scatta(i);const s=await p.evaluate(()=>[window.__CPM_PHASE&&window.__CPM_PHASE(),window.__CPM_PREMIO23&&window.__CPM_PREMIO23.beat].join('/'));if(s!==ult){log(i,s);ult=s;}}
await b.close();srv.close();
