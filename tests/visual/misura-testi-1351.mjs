/* [giro 1351] Sonda: carriera vera settimana per settimana; scrive in un file JSONL (OUT) le righe nuove delle Notizie, del diario, gli avvisi (__CPM_NOTIFQ223), il feed social e i fatti (posizione, ultima gara, infortunio, calendario della settimana). Env: CLUB (JSON), OVR, STAG, OUT. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const SEASONS=+(process.env.STAG||1), CLUB=process.env.CLUB||JSON.stringify({ id: 'mcy', n: 'FC Manchester', a: 'MCH', p: 98, c: '#6cabdd', c2: '#ffffff', nat: '🏴', lg: 'Premier Division' }), OVR=+(process.env.OVR||84), OUT=process.env.OUT||'/tmp/t1351/d.jsonl';
const srv=await startServer(); const port=srv.address().port; const browser=await launchBrowser();
const page=await browser.newPage({viewport:{width:412,height:915}}); await installCdnRoutes(page);
const errors=[]; page.on('pageerror',e=>errors.push(String(e.message).slice(0,160)));
await page.addInitScript(([CLUB,OVR])=>{window.__CPM_GLB=false;window.__CPM_SIM_NAT=1;
 localStorage.setItem('cpm-v3',JSON.stringify({phase:'career',player:{name:'Sonda Testi',nation:'Italia',avatarId:0,proStatus:'pro',season:1,week:1,age:24,ovr:OVR,tutorialDone:true,nationalCaps:10,popularity:60,club:JSON.parse(CLUB),stats:{'velocità':OVR,tecnica:OVR,fisico:OVR,'mentalità':OVR,tiro:OVR,passaggio:OVR,dribbling:OVR,posizionamento:OVR},form:70,morale:72,fatigue:10,contract:{duration:5,wage:90000,expiresAtSeason:6}}}));},[CLUB,OVR]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load',timeout:60000});
await page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length>0;},{timeout:90000}); await sleep(1500);
try{await page.getByText('CONTINUA',{exact:false}).first().click({timeout:8000});}catch(e){}
await page.waitForFunction(()=>!!window.__CPM_CAREER,{timeout:30000}); await sleep(1200);
await page.evaluate(()=>{const p=window.__CPM_CAREER.snapshot(); window.__K1351=Object.keys(p);});
console.log((await page.evaluate(()=>window.__K1351)).join(','));
const out=fs.createWriteStream(OUT); let stag=0;
for(let i=0;i<400&&stag<SEASONS;i++){
 const pre=await page.evaluate(()=>{const p=window.__CPM_CAREER.snapshot();return {log:(p.log||[]).slice(0,60),dl:(p.diary||[]).length,nq:(window.__CPM_NOTIFQ223||[]).length,soc:JSON.stringify(p.social||null).length}});
 const r=await page.evaluate(()=>{const C=window.__CPM_CAREER;const res=C.step();return String(res);});
 await sleep(250);
 const modal=await page.evaluate(()=>{const t=document.body.innerText;return t.slice(0,1500);});
 const A=await page.evaluate((pre)=>{const p=window.__CPM_CAREER.snapshot();
  const st=ordinaClassifica259(p.standings||[],(a,b)=>(b.pts-a.pts)||((b.gf-b.ga)-(a.gf-a.ga)));const pos=st.findIndex(x=>x.id===p.club.id)+1;
  const gap=st.length>1?(pos===1?st[0].pts-st[1].pts:st[0].pts-st[pos-1].pts):0;
  const mh=(p.matchHistory||[]).slice(-1)[0]||null;
  const nl=[];const old=new Set(pre.log);for(const l of (p.log||[])){if(old.has(l))break;nl.push(l);}
  const nd=(p.diary||[]).slice(pre.dl);
  const gen={};try{const x=intervistaSett183(p);gen.ivSett=x&&x.q&&(x.q.q||x.q);}catch(e){gen.ivSett='ERR '+e.message}
  try{const cal=(p.calendar||[]).filter(m=>m.played).slice(-1)[0];if(mh){const rr={...mh,isHome:cal?cal.isHome:undefined,context:mh.euro?'euro':mh.cup?'cup':'career',opponent:mh.opponent};const x=intervista183(p,cal,rr);gen.ivPost=x.si?(x.q.q||x.q):null;gen.ivAns=x.si&&x.q.a?x.q.a.map(a=>a.t||a.text||a).join(' / '):null;}}catch(e){gen.ivPost='ERR '+e.message}
  try{gen.coach=pickCoachWeekMsg(p);}catch(e){gen.coach='ERR '+e.message}
  const champ=(p.trophies||[]).some(t=>t.season===p.season&&t.type==='league');
  const nq=(window.__CPM_NOTIFQ223||[]).slice(pre.nq);const calw=(p.calendar||[]).filter(m=>m.week===p.week-1||m.week===p.week).map(m=>({w:m.week,t:m.type||'league',o:m.opponentName,h:m.isHome,pl:m.played,q:m.q440||null,r:m.result&&[m.result.homeScore,m.result.awayScore]}));
  return {nq,calw,soc:p.social,s:p.season,w:p.week,pos,gap,n:st.length,left:(p.calendar||[]).filter(m=>(!m.type||m.type==='league')&&!m.played).length,inj:p.injury?{t:p.injury.type,w:p.injury.weeksRemaining}:null,injW:p.injuryWeeks||0,champ,last:mh&&{o:mh.opponent,h:mh.homeScore,a:mh.awayScore,won:mh.won,drew:mh.drew,g:mh.goals,as:mh.assists,s:mh.season,w:mh.week,inj:mh.injured},nl,nd:nd.map(d=>JSON.stringify(d).slice(0,300)),gen};},pre);
 A.step=r; A.modal=modal; out.write(JSON.stringify(A)+'\n');
 await page.evaluate(()=>window.__CPM_CAREER.dismiss());
 if(r.startsWith('seasonEnd')){stag++;await page.evaluate(()=>window.__CPM_CAREER.startNewSeason());await sleep(900);await page.evaluate(()=>window.__CPM_CAREER.dismiss());}
 if(r.startsWith('error')){console.log('ERR',r);break;}
}
out.end(); console.log('errori',errors.length?errors.join('|'):0); await browser.close(); srv.close();
