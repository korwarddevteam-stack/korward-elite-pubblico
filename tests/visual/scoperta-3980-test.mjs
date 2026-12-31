/* scoperta-3980 — NESSUN PUPAZZO E NESSUN CORPO A BRACCIA LARGHE A SCHERMO, NEANCHE PER UN FOTOGRAMMA (giro 3980 · PO-4207).
   Antonio 31/12 00:20: «Per un attimo si sono visti i burattini, poi t pose e poi ha caricato». Partita vera; in un momento saliente si perde la scheda grafica (come passando a un'altra
   app) e si guarda ogni disegno scoperto mentre il 3D si rimonta (testimone __CPM_T196W). VERDE: 0 disegni con pupazzi, corpi di riserva o braccia a T; il velo «attesa196» c'e' stato;
   il momento non e' andato avanti sotto il velo; poi la scena torna. ROSSO (CPM_ROSSO=1, __CPM_NO_G3980): almeno 1 disegno cattivo.
   CPM_Q=campo (grafica persa in gioco fluido) o mai (nessuna perdita) · CPM_CPU=4 telefono lento · CPM_SALTA=1 «Salta ingresso» · CPM_WFX, CPM_TOD, CPM_OUT.
   CPM_TASTI=1 (giro 3980d): la grafica si perde con le scelte a schermo; sotto il velo si toccano i tasti delle scelte e si premono 1, 0, Invio e Spazio: niente deve muoversi, e la barra della pressione sta ferma.
   CPM_TEMPO=1 (giro 3980e): come sopra ma senza toccare; il tempo di scelta conta solo a scena scoperta (velo piu' lungo del tempo di scelta, la scelta resta e poi scade regolare). */
import fs from 'node:fs'; const E=process.env;
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const sv=JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json',import.meta.url))), CPU=+(E.CPM_CPU||1), QUANDO=E.CPM_Q||'hl', ROSSO=E.CPM_ROSSO==='1', OUT=E.CPM_OUT||'out/scoperta-3980'; fs.mkdirSync(OUT,{recursive:true});
const srv=await startServer(), b=await launchBrowser(), ctx=await b.newContext({viewport:{width:384,height:758},deviceScaleFactor:1,isMobile:true,hasTouch:true,serviceWorkers:'block'}), p=await ctx.newPage(); await installCdnRoutes(ctx);
p.on('pageerror',e=>console.log('errore',String(e.message).slice(0,200)));
await p.addInitScript(o=>{window.__CPM_GLB=true;window.__CPM_G2794=1;window.__CPM_PRESENT=1;window.__CPM_CINE=1;window.__CPM_WALKTEST74=1;window.__CPM_T196ON=1;window.__CPM_T196W=[];window.__CPM_TOD=o.tod;if(o.wfx)window.__CPM_WFX458=o.wfx;if(o.aa)window.__CPM_AA3216=1;for(const f of o.no)window[f]=1;try{localStorage.setItem('cpm-v3',JSON.stringify(o.s));}catch(e){}},{s:sv,tod:E.CPM_TOD||'day',wfx:E.CPM_WFX||'',aa:!!E.CPM_AA,no:((E.CPM_NO||'')+(ROSSO?',__CPM_NO_G3980':'')).split(',').filter(Boolean)});
const T=Date.now(), log=(...a)=>console.log(((Date.now()-T)/1000).toFixed(1),...a);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'}); await sleep(1200);
try{await p.getByText('Continua',{exact:false}).first().click({timeout:6000});}catch(e){}
await p.waitForFunction(()=>!!window.__CPM_CAREER,null,{timeout:60000}); await sleep(800); await p.evaluate(()=>{try{window.__CPM_CAREER.dismiss();}catch(e){}});
if(CPU>1)await(await ctx.newCDPSession(p)).send('Emulation.setCPUThrottlingRate',{rate:CPU});
await p.evaluate(()=>window.__CPM_CAREER.playMatch());
const leggi=()=>p.evaluate(()=>({ph:window.__CPM_PHASE&&window.__CPM_PHASE(),c:window.__CPM_CLOCK?window.__CPM_CLOCK():0,w:window.__CPM_T196W.splice(0),att:!!document.querySelector('[data-cpm="attesa196"]'),r:(()=>{try{const r=window.__CPM_PRONTI196();return r.pronti?'pronti':r.motivo;}catch(e){return '-';}})(),lost:window.__CPM_GLLOST|0,rest:window.__CPM_GLRESTORED|0})).catch(()=>null);
/* CPM_GPU=1: si chiude davvero il processo grafico (come il telefono che riprende la memoria), non solo il contesto */
/* neri: controlli ogni 100 ms nella pagina, con la grafica persa e il momento o l'ingresso a schermo SENZA il velo (giro 3980b) */
await p.evaluate(()=>{const N=window.__NERI={n:0,col:0,ms:[],da:0};setInterval(()=>{try{const r=window.__CPM_R3707,ph=window.__CPM_PHASE&&window.__CPM_PHASE();if(!r||!/^hl_|walkout/.test(ph||''))return;const v=!!document.querySelector('[data-cpm="attesa196"]');if(r.getContext().isContextLost()||N.da){if(!N.da)N.da=performance.now();if(performance.now()-N.da>12000)return;const vivo=!r.getContext().isContextLost()&&(r.__n3707|0)>2;if(!vivo){if(v)N.col++;else N.n++;}}}catch(e){}},100);}).catch(()=>{});
const perdi=async()=>{if(E.CPM_GPU){const c=await b.newBrowserCDPSession();await c.send('Browser.crashGpuProcess').catch(()=>{});}else await p.evaluate(()=>{const g=window.__CPM_R3707.getContext().getExtension('WEBGL_lose_context');g.loseContext();setTimeout(()=>g.restoreContext(),1500);});};
const sc={prima:0,velo:0,dopo:0,fine:0,scaduta:null};let tq=Date.now(),tocchi=0,coperti=0,mosse=0,faseVelo='',perso=0,tp=0,ult='',nf=0,cattivi=0,buoni=0,foto=0,hl=0; const fasi={};
while(Date.now()-T<+(E.CPM_MAX||230000)){const s=await leggi(); if(!s)break; const k=[s.ph,s.att,s.r,s.lost].join('|'); if(k!==ult){ult=k;log(k,"min "+s.c);}
 {const q=Date.now(),d=q-tq;tq=q;if(s.ph==='hl_choose'&&!sc.fine){if(s.att)sc.velo+=d;else if(perso)sc.dopo+=d;else sc.prima+=d;}else if(perso&&!sc.fine&&s.ph==='hl_result'){sc.fine=1;sc.scaduta=await p.evaluate(()=>!!(window.__CPM_OUTCOME&&window.__CPM_OUTCOME.timeout)).catch(()=>null);}}
 if(perso&&s.att&&/^hl_/.test(s.ph||'')){coperti++;if(faseVelo&&faseVelo!==s.ph)mosse++;faseVelo=s.ph;
  if(E.CPM_TASTI&&!E.CPM_TEMPO&&s.ph==='hl_choose'){const z=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent&&!b.closest('[data-pausa417ok]')&&b.getBoundingClientRect().top>300).slice(0,6).map(b=>{const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,b.textContent.slice(0,24)];}));for(const q of z){if(q[1]<750){await p.touchscreen.tap(q[0],q[1]).catch(()=>{});tocchi++;}}
   for(const k of ['1','0','Enter',' '])await p.keyboard.press(k).catch(()=>{});}}
 for(const f of s.w){if(!/^hl_|walkout/.test(f.ph)||f.v)continue; const bad=f.noCg+f.tpose+f.proc; if(bad){cattivi++;const n=f.ph+(f.proc?' proc':'')+(f.tpose?' T':'')+(f.noCg?' nocg':'');fasi[n]=(fasi[n]||0)+1;}else buoni++;
  if(bad&&foto<4){foto++;await p.screenshot({path:`${OUT}/cattivo${foto}.jpg`,type:'jpeg',quality:80}).catch(()=>{});}}
 if(/matchday|formations/.test(s.ph||''))await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>/Vedi le formazioni|Ingresso in campo|Diplomatico|Siamo pronti|Continua/i.test(b.textContent)&&!/Salta/i.test(b.textContent));if(x)x.click();});
 if(s.ph==='walkout'&&E.CPM_SALTA&&!s.att)await p.evaluate(()=>{const x=[...document.querySelectorAll('button')].filter(b=>b.offsetParent).find(b=>/Salta ingresso/i.test(b.textContent));if(x)x.click();});
 if(s.ph==='playing'&&s.c>=2&&!perso&&QUANDO==='campo'){perso=1;await perdi();tp=Date.now();log('grafica persa nel campo');}
 if(s.ph==='playing'&&s.c>=3)await p.evaluate(()=>window.__CPM_QUEUE_REACTIVE&&window.__CPM_QUEUE_REACTIVE()).catch(()=>{});
 if(/^hl_/.test(s.ph||'')&&!hl){hl=Date.now();}
 if(((E.CPM_TASTI||E.CPM_TEMPO)?s.ph==='hl_choose':/^hl_/.test(s.ph||''))&&!perso&&QUANDO==='hl'&&buoni>3&&Date.now()-hl>2500){perso=1;await perdi();tp=Date.now();log('grafica persa nel momento, buoni',buoni,'cattivi',cattivi);buoni=0;cattivi=0;}
 if(/^hl_/.test(s.ph||'')&&(perso||QUANDO==='mai')&&Date.now()-Math.max(tp,hl)>(+(E.CPM_DOPO||25000)))break;
 await sleep(150);}
await p.screenshot({path:`${OUT}/fine${ROSSO?'-rosso':''}.jpg`,type:'jpeg',quality:80}).catch(()=>{});
const nas=await p.evaluate(()=>window.__CPM_G3980|0).catch(()=>-1); const neri=await p.evaluate(()=>window.__NERI).catch(()=>null); console.log(JSON.stringify({scelta:sc,tocchi,neri,buoni,cattivi,fasi,coperti,mosse,disegniRipuliti:nas,perso})); await b.close(); srv.close();
const ko=[]; if(QUANDO!=='mai'&&!perso)ko.push('non giudicato: grafica mai persa'); if(buoni<5)ko.push('non giudicato: solo '+buoni+' disegni buoni');
if(ROSSO){if(!cattivi)ko.push('il rosso non mostra nessun disegno cattivo');}
else{if(QUANDO==='hl'&&(!neri||neri.n>2))ko.push('grafica persa e scena nera senza velo: '+JSON.stringify(neri)); if(cattivi)ko.push(cattivi+' disegni scoperti con corpi sbagliati '+JSON.stringify(fasi)); if(QUANDO==='hl'&&!coperti)ko.push('il velo non e\' mai comparso'); if(E.CPM_TEMPO&&!(sc.velo>8000&&sc.dopo>800))ko.push('tempo di scelta: velo '+sc.velo+' ms, dopo '+sc.dopo+' ms'); if(E.CPM_TASTI&&tocchi<3)ko.push('non giudicato: tasti toccati sotto il velo '+tocchi); if(mosse)ko.push('il momento e\' andato avanti sotto il velo ('+mosse+')');}
console.log(`${ko.length?'❌ FAIL':'✅ PASS'} scoperta-3980 (${ROSSO?'rosso':'verde'}, ${QUANDO})${ko.length?': '+ko.join(' · '):''}`); process.exit(ko.length?1:0);
