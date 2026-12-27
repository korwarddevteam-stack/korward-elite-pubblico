import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs'; import fs from 'node:fs';
const FL=(process.env.CPM_FLAG||'').split(',').filter(Boolean), PREP=process.env.PREP==='1', TAG=process.env.TAG||'prima', P=+(process.env.P||3);
const srv=await startServer(), url=`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b=await launchBrowser();
const SAVE=JSON.parse(fs.readFileSync('fixtures/carriera-2483.json','utf8'));const PL=SAVE.player||SAVE;
const X=[];
for(const [f,k] of [['staff','prep1'],['staff','trainer1'],['staff','mental1'],['staff','piano-tattica'],['inv','su'],['beni','casamare'],['vita','matrimonio'],['vita','nascita'],['vita','pallone'],['gente','murale'],['gente','accademia1'],['gente','campetto'],['tensione','contesta'],['tensione','lite'],['estate','vacanza'],['estate','preparazione'],['notte2804','final']])X.push(`${f}.${k}`);
const L=process.argv[2]?process.argv[2].split(','):Object.keys(SCENE).filter(x=>x!=='intro').concat(X);
const out={};
const nuovo=async()=>{const c=await b.newContext({viewport:{width:384,height:758},serviceWorkers:'block'});await installCdnRoutes(c);await c.addInitScript(f=>{window.__CPM_GLB=true;window.__CPM_SCENE2569=1;window.__CPM_DISCO502=1;for(const k of f)window[k]=1;},FL);return c;};
const CP={id:'prova1241',n:'Atletico Valdora',a:'ATV',c:'#8a1c2b',c2:'#f2d14b',p:70,lg:'ita',nat:'🇮🇹'},PB={...PL,name:'Marco Ferrante',club:CP,coach:{name:'Rinaldi'}};
let caldo=null,ROSA=null;if(PREP){caldo=await nuovo();const page=await caldo.newPage();await page.goto(url);await page.waitForFunction(()=>typeof persone3013==='function'&&document.getElementById('root').children.length>0,null,{timeout:90000});
  ROSA=await page.evaluate(async([A,B])=>{await voltiPronti225(8000,false);for(const p of [A,B])for(const x of ['perkTrainer','perkNutrition','perkMental']){p[x]=true;p[x+'Lv']=x==='perkMental'?1:x==='perkTrainer'?1:1;}const L=[];for(const p of [A,B]){const Q=persone3013(p);L.push(...Q.primi,...Q.poi);}window.__N=L.length;preparaTeste502(L,{casa:true});return generateTeamRoster(B.club,B.season||1).slice(0,11);},[PL,PB]);
  const t0=Date.now();await page.waitForFunction(()=>{const t=window.__CPM_T2356;return t&&t.lasciate+t.gia+t.tenute>=window.__N-1&&!_TURNO496.q.length;},null,{timeout:400000,polling:500}).catch(()=>{});console.log('preparate',await page.evaluate(()=>JSON.stringify([window.__N,window.__CPM_T2356])),((Date.now()-t0)/1000).toFixed(0)+' s');await page.close();}
async function una(n){const ctx=caldo||await nuovo();const page=await ctx.newPage();
  try{await page.goto(url,{waitUntil:'load',timeout:120000});await page.waitForFunction(()=>typeof figurina240==='function'&&document.getElementById('root').children.length>0,null,{timeout:90000});await sleep(600);
  await page.evaluate(([n,S,p])=>{const h=React.createElement,Q=window.__C={L:[],nomi:[],vis:null};
    const F=window.figurina240;window.figurina240=function(av,ch,sc,ru,ti){const r=F.apply(this,arguments);Q.nomi.push([ch,ti||'giocatore',r&&r.n]);return r;};
    const T=window.testa470;window.testa470=function(av,f){const r=T.apply(this,arguments);if(!Q.L.some(x=>x.av===av))Q.L.push({av,n:f&&f.n});return r;};
    const O=THREE.WebGLRenderer;const N=function(o){const r=new O(o),R=r.render;r.render=function(s,c){if(c.isPerspectiveCamera&&r.domElement.isConnected)Q.u={r,s,c};return R.call(r,s,c);};return r;};N.prototype=O.prototype;N.__v1029=true;THREE.WebGLRenderer=N;
    document.getElementById('root').style.display='none';const e=document.createElement('div');e.style.cssText='position:fixed;inset:0;background:#000';document.body.appendChild(e);const R=ReactDOM.createRoot(e);Q.t0=performance.now();
    if(S)R.render(h(window[S[0]]||eval(S[0]),S[1]));else{const [fam,k]=n.split('.');if(fam==='notte2804')R.render(h(eval('Notte2804'),{n:{variante:0,torneo:'Coppa',stanza:0},player:p,onFine:()=>{}}));else R.render(h(window.__CPM_P2569.Scelta,{sc:{fam,k,variante:0,tipo:k.replace(/\d+$/,''),liv:window.__LIV||2},player:p,onFine:()=>{Q.fine=performance.now()-Q.t0}}));}
    const v3=new THREE.Vector3(),v4=new THREE.Vector3(),fr=new THREE.Frustum(),m4=new THREE.Matrix4();
    const giro=()=>{const t=performance.now()-Q.t0;for(const x of Q.L){const U=x.av.userData.testa470;if(U&&U.pronta&&!x.t)x.t=Math.round(t);}
      const v=window.__CPM_VELO1029,u=Q.u;if(!Q.vis&&u&&Q.L.length&&u.r.__velo1029&&u.r.__velo1029.fatto){Q.vis=Math.round(t);Q.tetto=v&&v.tetto;u.c.updateMatrixWorld();fr.setFromProjectionMatrix(m4.multiplyMatrices(u.c.projectionMatrix,u.c.matrixWorldInverse));
        for(const x of Q.L){let q=x.av,on=true;for(;q;q=q.parent)if(!q.visible)on=false;x.av.getWorldPosition(v3);v3.y+=1.5;u.c.getWorldPosition(v4);const d=v3.distanceTo(v4);x.px=on&&fr.containsPoint(v3)?Math.round(0.25/(2*d*Math.tan(u.c.fov*Math.PI/360))*758):0;x.ok=!!x.t;}}
      requestAnimationFrame(giro);};giro();},[n,SCENE[n]?(ROSA&&['festa','spogliatoio'].includes(n)?[SCENE[n][0],{...SCENE[n][1],compagni:ROSA,mister:{name:'Rinaldi'}},SCENE[n][2]]:SCENE[n]):null,PL]);
  await page.waitForFunction(()=>false&&performance.now()-window.__C.t0-window.__C.vis>800&&(window.__C.L.every(x=>x.t)||performance.now()-window.__C.t0>45000)||performance.now()-window.__C.t0>40000,null,{timeout:120000,polling:300}).catch(()=>{});
  const r=await page.evaluate(()=>{const Q=window.__C;return {vis:Q.vis,tetto:Q.tetto,fine:Q.fine,L:Q.L.map(x=>({n:x.n,t:x.t||null,px:x.px,ok:x.ok})),nomi:Q.nomi}});out[n]=r;
  console.log(n,"tempi",JSON.stringify(r.L.map(x=>[x.n,x.t])),await page.evaluate(()=>JSON.stringify([window.__CPM_VELO1029,window.__C.u&&{f:window.__C.u.r.__velo1029.fatto,nv:window.__C.u.s.userData.noVelo1029},!!document.querySelector("canvas")])));const V=r.L.filter(x=>x.px>0),K=V.filter(x=>!x.ok);const ult=Math.max(0,...K.map(x=>(x.t||99999)-r.vis));
  console.log(`${n}: scoperta ${r.vis==null?'-':(r.vis/1000).toFixed(1)} s${r.tetto?' TETTO':''} · volti ${r.L.length}, in quadro ${V.length}, NON pronti ${K.length}${K.length?` (px ${K.map(x=>x.px).sort((a,b)=>b-a).join(' ')}; ultimo +${(ult/1000).toFixed(1)} s)`:''} · ${[...new Set(r.nomi.map(x=>x[0]+(x[1]==='giocatore'?'':'/'+x[1])))].slice(0,9).join(', ')}`);
  }catch(e){console.log(n,'ERR',String(e.message).slice(0,150));}await (caldo?page:ctx).close();}
const q=[...L];await Promise.all(Array.from({length:P},async()=>{while(q.length)await una(q.shift());}));fs.writeFileSync(`/tmp/v/cens-${TAG}.json`,JSON.stringify(out));await b.close();srv.close();
