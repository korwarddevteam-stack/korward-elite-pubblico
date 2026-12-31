/* scoperta-cerimonia-3980 — LA REGOLA DEL VELO VALE ANCHE PER SCAMBIO DI MAGLIA, PREMIAZIONE E RIGORI (giro 3980d · PO-4207, collaudo sulla 831).
   La pagina si congela, il processo grafico si chiude davvero, si torna. VERDE: nessun disegno scoperto con teste bianche, pupazzi o braccia a T; il velo c'e' stato; la scena NON e' finita da
   sola (niente salto ai risultati), sotto il velo Invio e «Salta» non la chiudono, e riparte dall'inizio a corpi pronti; poi finisce regolare. ROSSO (CPM_ROSSO=1, __CPM_NO_G3980D): il velo non c'e' e
   si vedono corpi sbagliati, oppure la scena finisce senza essersi piu' vista. CPM_Q=maglia|cup|league|int|rigori · CPM_HOLD=1 la scena non finisce da sola
   (col rosso dello scambio mostra i corpi sbagliati) · CPM_OUT foto. */
import fs from 'node:fs'; const E=process.env,Q=E.CPM_Q||'cup',ROSSO=E.CPM_ROSSO==='1',OUT=E.CPM_OUT||'out/scoperta-cerimonia-3980'; fs.mkdirSync(OUT,{recursive:true});
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv=await startServer(),port=srv.address().port,b=await launchBrowser();
const sv=JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json',import.meta.url)));
/* rigori: serve un turno secco di Coppa (stesso salvataggio di lotteria-191) */
if(Q==='rigori'){for(const k in sv)delete sv[k];Object.assign(sv,{ phase: 'career', player: { name: 'Lotteria Probe', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 12, weekLived: true, age: 24, ovr: 80, tutorialDone: true, campDone: true, jerseyNumSeason: 4, presidentModalSeason: 4, seasonPledge: { season: 4, tone: 'equilibrato' }, drawSeen: 4, coachPactSeason: 4, bondEv: { s: 4, w: 11 }, sponsorDecl: { tier: 'tecnico', season: 4 }, matches: 8, goals: 5,
  cup: { active: true, round: 2, eliminated: false, champion: false, results: [{ round: 1, name: 'Sedicesimi', opponent: 'FC Rovigo', homeScore: 2, awayScore: 0, won: true }] },
  calendar: [{ matchday: 992, week: 12, opponentId: 'inter', opponentName: 'FC Internazionale', isHome: true, played: false, result: null, type: 'cup', competition: 'Coppa Nazionale', cupRound: 2, cupRoundName: 'Ottavi' }],
  club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 55, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega B' },
  stats: { 'velocità': 80, tecnica: 79, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 79, dribbling: 81, posizionamento: 80 },
  form: 70, fatigue: 10, morale: 68, contract: { duration: 3, wage: 12000, expiresAtSeason: 7 } } });}
const ctx=await b.newContext({viewport:{width:384,height:758},deviceScaleFactor:1,isMobile:true,hasTouch:true,serviceWorkers:'block'}),p=await ctx.newPage();await installCdnRoutes(ctx);
await p.addInitScript(o=>{window.__CPM_GLB=true;window.__CPM_G2794=1;window.__CPM_PRESENT=1;window.__CPM_SI868=1;window.__CPM_FORZA868=1;window.__CPM_T196ON=1;window.__CPM_T196W=[];window.__CPM_TOD='day';if(o.r)window.__CPM_NO_G3980D=1;if(o.h)window.__CPM_CER_HOLD=1;try{localStorage.setItem('cpm-v3',JSON.stringify(o.s));}catch(e){}},{r:ROSSO,s:sv,h:!!E.CPM_HOLD});
await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await sleep(1200);
try{await p.getByText('Continua',{exact:false}).first().click({timeout:6000});}catch(e){}
await p.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:60000});await sleep(800);await p.evaluate(()=>{try{window.__CPM_CAREER.dismiss();}catch(e){}});for(let a=0;a<16;a++){if(await p.evaluate(()=>typeof window.__CPM_PHASE==='function'))break;await p.evaluate(()=>{const C=window.__CPM_CAREER;C.dismiss();if(C.playMatch()===true)return;C.step();});await sleep(1500);}
const T=Date.now(),log=(...a)=>console.log(((Date.now()-T)/1000).toFixed(1),...a),errs=[]; p.on('pageerror',e=>errs.push(String(e.message).slice(0,160)));
await p.waitForFunction(()=>window.__CPM_PHASE&&['matchday','formations','walkout','playing'].includes(window.__CPM_PHASE()),null,{timeout:90000});
await p.evaluate(()=>window.__CPM_AUTOPLAY&&window.__CPM_AUTOPLAY(true,{seed:1,policy:'seeded',tickMs:300}));
await p.waitForFunction(()=>window.__CPM_PHASE()==='playing',null,{timeout:180000}); await p.evaluate(()=>window.__CPM_AUTOPLAY(false)); await sleep(800);
await p.waitForFunction(()=>{try{return window.__CPM_PRONTI196().pronti;}catch(e){return false;}},null,{timeout:120000}).catch(()=>log('corpi non pronti'));
log('avvio',Q,await p.evaluate(q=>q==='maglia'?window.__CPM_FINE868(2,1):q==='rigori'?!!((window.__CPM_SO_FORCE&&(window.__CPM_SO_FORCE(),1))):window.__CPM_FORCE_CEREMONY({name:'COPPA NAZIONALE',kind:q}),Q));
const FASE=Q==='rigori'?'shootout':'ceremony';
const leggi=()=>p.evaluate(()=>({nero:(()=>{try{const r=window.__CPM_R3707;return !r||r.getContext().isContextLost()||(r.__n3707|0)<1;}catch(e){return false;}})(),ph:window.__CPM_PHASE(),m:!!document.querySelector('[data-cpm="maglia868"]'),att:!!document.querySelector('[data-cpm="attesa196"]'),ct:window.__CPM_CERT1050?+window.__CPM_CERT1050():-1,lost:window.__CPM_GLLOST|0,rest:window.__CPM_GLRESTORED|0,w:window.__CPM_T196W.splice(0),chi:(window.__CPM_CER296||{}).chi})).catch(()=>null);
let s; const t0=Date.now(); while(Date.now()-t0<60000){s=await leggi();if(s&&s.ph===FASE&&(Q==='rigori'||s.ct>1)&&(Q!=='maglia'||s.m))break;await sleep(200);}
log('scena',s.ph,s.ct); await sleep(Q==='rigori'?4000:1500); await p.screenshot({path:`${OUT}/${Q}${ROSSO?'-rosso':''}-prima.jpg`,type:'jpeg',quality:75}); await leggi();
const cdp=await p.context().newCDPSession(p); await cdp.send('Page.setWebLifecycleState',{state:'frozen'}).catch(()=>{}); await sleep(2500);
const bc=await b.newBrowserCDPSession(); await bc.send('Browser.crashGpuProcess').catch(()=>{}); await sleep(1500); await cdp.send('Page.setWebLifecycleState',{state:'active'}).catch(()=>{}); log('tornato');
let cattivi=0,buoni=0,velo=0,premuti=0,finitaSotto=0,rip=null,foto=0,ult='',fine=0,ctMax=0,visto=0,neri=0,dopo=0; const t1=Date.now(),fasi={};
while(Date.now()-t1<+(E.CPM_MAX||70000)){s=await leggi();if(!s)break;const k=[s.ph,s.m,s.att].join('|');if(k!==ult){ult=k;log(k,'ct',s.ct);}
 for(const f of s.w){if(f.v)continue;/* nello scambio i due restano a torso nudo mentre le maglie passano di mano: due corpi in piu' della scena, non un difetto */const n=(Q==='maglia'?Math.max(0,f.noCg-2):f.noCg)+f.tpose+f.proc;if(n){cattivi++;if(cattivi<9)log('cattivo',JSON.stringify(f).slice(0,420),'velo adesso',s.att);const q=(f.proc?'proc ':'')+(f.tpose?'T ':'')+(f.noCg?'nocg':'');fasi[q]=(fasi[q]||0)+1;if(foto<3){foto++;await p.screenshot({path:`${OUT}/${Q}${ROSSO?'-rosso':''}-cattivo${foto}.jpg`,type:'jpeg',quality:75}).catch(()=>{});}}else if(s.rest)buoni++;}
 if(s.nero&&!s.att&&s.ph===FASE)neri++;
 if(s.att){velo++;if(s.ph!==FASE)finitaSotto++;/* tocco e tasto nello stesso istante in cui il velo c'e': a pagina ferma un tocco vero arriverebbe dopo */
  premuti+=await p.evaluate(()=>{if(!document.querySelector('[data-cpm="attesa196"]'))return 0;document.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
   const x=[...document.querySelectorAll('button')].find(e=>e.offsetParent&&/^Salta/.test((e.textContent||'').trim()));if(x){const r=x.getBoundingClientRect(),el=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);if(el){for(const t of ['pointerdown','click'])el.dispatchEvent(new MouseEvent(t,{bubbles:true,cancelable:true}));}}return 1;}).catch(()=>0);}
 else if(velo&&rip==null&&s.ph===FASE){rip=s.ct;await p.screenshot({path:`${OUT}/${Q}${ROSSO?'-rosso':''}-ripresa.jpg`,type:'jpeg',quality:75}).catch(()=>{});}
 if(s.rest&&s.ph===FASE&&s.w.length&&s.ct>visto)visto=s.ct; if(rip!=null&&s.ct>ctMax)ctMax=s.ct; if(s.ph==='ended'&&!s.att){fine=1;break;} if(Q==='rigori'&&rip!=null&&buoni>25){if(!dopo)dopo=Date.now();if(Date.now()-dopo>6000)break;} await sleep(120);}
await p.screenshot({path:`${OUT}/${Q}${ROSSO?'-rosso':''}-fine.jpg`,type:'jpeg',quality:75}).catch(()=>{});
console.log(JSON.stringify({visto,neri,cattivi,buoni,fasi,velo,premuti,finitaSotto,ripresaA:rip,ctMax,fine,perse:s&&s.lost,chi:s&&s.chi,errs:errs.slice(0,3)})); await b.close(); srv.close();
const ko=[]; if((!s||!s.lost)&&!(ROSSO&&fine))ko.push('non giudicato: grafica mai persa');
if(ROSSO){if(velo||(!cattivi&&!neri&&!(fine&&visto<1.5)))ko.push('il rosso si comporta come il verde');}
else{if(cattivi)ko.push(cattivi+' disegni scoperti con corpi sbagliati '+JSON.stringify(fasi));if(!velo)ko.push('nessun velo');if(neri>2)ko.push('scena nera senza velo '+neri);if(finitaSotto)ko.push('la scena e\' finita sotto il velo');if(rip==null)ko.push('la scena non si e\' piu\' vista');else if(Q!=='rigori'&&rip>1.5)ko.push('non e\' ripartita dall\'inizio: '+rip);if(buoni<5)ko.push('non giudicato: disegni buoni '+buoni);if(errs.length)ko.push('errori '+errs[0]);}
console.log(`${ko.length?'❌ FAIL':'✅ PASS'} scoperta-cerimonia-3980 (${ROSSO?'rosso':'verde'}, ${Q})${ko.length?': '+ko.join(' · '):''}`); process.exit(ko.length?1:0);
