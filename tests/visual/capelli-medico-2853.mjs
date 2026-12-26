#!/usr/bin/env node
/* [giro 2853 · PO-3080] GUARDIANO: i capelli scuri di medico e fisioterapista non sono verdastri ne' blu (npm run capelli-medico-2853, ~1 min, i due bracci insieme).
   Scena dell'infermeria (visita e fisioterapia), corpi accesi: la testa del medico disegnata da dietro e dai due lati, sotto le luci della scena. Sui punti scuri sopra le orecchie (la chioma) si legge
   il rapporto fra blu e rosso, valore di mezzo. Il ritratto dei due e' castano scuro: verde fino a 0,95; rosso (__CPM_NO_G2853) almeno 1,05 (misurati 0,73-0,84 contro 1,10-1,29).
   Meno di 3000 punti o testa mancante = non giudicato = rosso. CPM_FOTO=<cartella> salva i disegni. */
import fs from 'node:fs';
if(!process.env.CPM_CHROME&&fs.existsSync('/opt/pw-browsers/chromium'))process.env.CPM_CHROME='/opt/pw-browsers/chromium';
const {startServer,launchBrowser,installCdnRoutes,sleep}=await import('./lib/harness.mjs');
const srv=await startServer(),b=await launchBrowser();let ko=0;
const una=async(tipo,rosso)=>{const ctx=await b.newContext({viewport:{width:384,height:758},deviceScaleFactor:1,serviceWorkers:'block'}),p=await ctx.newPage(),pe=[];await installCdnRoutes(p);p.on('pageerror',e=>pe.push(e.message));let R=null;
 try{await p.addInitScript(r=>{window.__CPM_GLB=true;if(r)window.__CPM_NO_G2853=1;},rosso);await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});
 await p.waitForFunction(()=>{try{return typeof InfermeriaStage1018==='function'&&(_caricaVolti23(),!!window.__CPM_FIG240('Kone','mister'))}catch(e){return false}},null,{timeout:90000});
 await p.evaluate(tipo=>{document.getElementById('root').style.display='none';window.__CPM_G240W={chiedi:false,scena:'x',esiti:[],foto:[],fotoMax:0};const M=window.misuraPelle240;window.misuraPelle240=function(sc,re,s,c){window.__S={re,s,c};return M.apply(this,arguments);};
  const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;background:#000;z-index:9999';document.body.appendChild(el);ReactDOM.createRoot(el).render(React.createElement(InfermeriaStage1018,{tipo,club:{id:'prova1029',n:'Atletico Valdora',a:'ATV',c:'#8a1c2b',c2:'#f2d14b',p:70,lg:'ita',nat:'\u{1F1EE}\u{1F1F9}'},avatarId:3,nome:'Marco Ferrante',heroNum:9}));},tipo);
 await p.waitForFunction(()=>{const S=window.__S;if(!S||!(window.__CPM_VELO1029.rivelate>0))return false;let k=0;S.s.traverse(x=>{const u=x.userData;if(u&&u.chi240&&u.chi240.ruolo==='medico'&&u.testa470&&u.testa470.rit&&u.testa470.rit.mk496)k=1;});return !!k;},null,{timeout:120000});await sleep(4000);
 R=await p.evaluate(()=>{const {re,s,c}=window.__S,T=THREE;window.requestAnimationFrame=()=>0;const cv=document.createElement('canvas');cv.width=750;cv.height=250;const g=cv.getContext('2d',{willReadFrequently:true}),W=re.domElement.width,H=re.domElement.height;let o=null,h=null;s.traverse(x=>{if(x.userData&&x.userData.chi240&&x.userData.chi240.ruolo==='medico')o=x;});o.traverse(x=>{if(!h&&x.isBone&&/head$/i.test(x.name))h=x;});
  const p=new T.Vector3().setFromMatrixPosition(h.matrixWorld);p.y+=.1;const cw=c.getWorldPosition(new T.Vector3()),ba=Math.atan2(cw.x-p.x,cw.z-p.z),q=[];
  [0,60,-60].forEach((a,i)=>{const k=new T.PerspectiveCamera(24,W/H,.05,100),r=ba+a/57.3;k.position.set(p.x+Math.sin(r)*1.4,p.y+.2,p.z+Math.cos(r)*1.4);k.lookAt(p);k.updateMatrixWorld(true);re.render(s,k);const L=W*.8;g.drawImage(re.domElement,(W-L)/2,(H-L)/2,L,L,i*250,0,250,250);
   const D=g.getImageData(i*250+50,40,150,90).data;for(let z=0;z<D.length;z+=4){const l=.3*D[z]+.59*D[z+1]+.11*D[z+2];if(l>12&&l<75&&D[z]<90)q.push(D[z+2]/Math.max(1,D[z]));}});
  q.sort((x,y)=>x-y);return {n:q.length,k:q[q.length>>1],u:cv.toDataURL('image/png')};});}catch(e){pe.push(String(e.message).split('\n')[0]);}
 await ctx.close();if(R&&process.env.CPM_FOTO)fs.writeFileSync(`${process.env.CPM_FOTO}/medico-${tipo}-${rosso?'r':'v'}.png`,Buffer.from(R.u.split(',')[1],'base64'));
 const ok=!!R&&!pe.length&&R.n>=3000&&(rosso?R.k>=1.05:R.k<=0.95);if(!ok)ko++;console.log(`${ok?'✅':'❌'} ${tipo} ${rosso?'ROSSO':'VERDE'}: blu/rosso ${R?R.k.toFixed(2)+' su '+R.n+' punti':'NON GIUDICATO'} ${pe.join(' ')}`);};
for(const t of ['visita','fisio'])await Promise.all([una(t,0),una(t,1)]);
await b.close();srv.close();console.log(ko?'❌ capelli-medico-2853':'✅ VERDE capelli-medico-2853 (e il rosso separa)');process.exit(ko?1:0);
