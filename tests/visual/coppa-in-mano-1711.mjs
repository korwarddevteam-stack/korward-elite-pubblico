#!/usr/bin/env node
/* [giri 1711-1712 · PO-1938/1939] GUARDIANO «l'eroe ha la coppa in mano» (Antonio 24/12). Premiazione forzata, corpi 3D accesi, viewport 384x758.
   Misura le DITA, non il polso: per ogni dito (falangi 1-2-3 delle due mani) la distanza minima dell'osso dalla superficie VERA del trofeo
   (triangoli disegnati). In contatto = entro 2 cm (mezzo dito piu' tolleranza). Per il capitano (momento «captain», coppa in alto), il
   passaggio (almeno uno dei due la stringe sempre) e l'eroe (lift/fest): almeno 4 dita su 5 per mano; gomiti piegati fra 80 e 172 gradi;
   fondo della coppa sopra la fronte. Applauso (1712): palmi che si toccano, avambracci in salita e mai incrociati.
   Uso: node coppa-in-mano-1711.mjs [cup,int,league,giovane (coppetta del giro 3770),rosso,parata-coppa,parata-piatto]   (default tutti). FOTO=<cartella> salva le foto. Rosso: __CPM_NO_G1711 + __CPM_NO_G1712. */
import { startServer, launchBrowser, apriPartita780, installCdnRoutes, sleep } from './lib/harness.mjs';
const QUALI=(process.argv[2]||'cup,int,league,giovane,rosso,parata-coppa,parata-piatto').split(','),FOTO=process.env.FOTO||'';
const srv = await startServer();
/* gira nella pagina: distanza di ogni dito dai triangoli disegnati del trofeo (nastri e sagome non disegnate esclusi) */
const MISURE=()=>{const T=THREE,vis=x=>{if(x.isMesh&&x.material&&x.material.visible===false||x.userData.nastro1750)return false;for(let y=x;y;y=y.parent)if(!y.visible)return false;return true;};
    const OSSA=a=>{let sm=null;a.root.traverse(x=>{if(!sm&&x.isSkinnedMesh&&vis(x))sm=x;});if(!sm)return null;const B={};for(const x of sm.skeleton.bones)B[x.name]=x;return B;};
    let tris=null;/* triangoli del trofeo nel suo riferimento, una volta sola */
    const TRIS=t=>{if(tris)return tris;tris=[];t.updateMatrixWorld(true);const inv=t.matrixWorld.clone().invert();t.traverse(m=>{if(!m.isMesh||!vis(m)||!m.geometry||!m.geometry.attributes.position)return;const p=m.geometry.attributes.position,ix=m.geometry.index,M=inv.clone().multiply(m.matrixWorld),n=ix?ix.count:p.count;for(let i=0;i+2<n;i+=3){const v=[0,1,2].map(k=>new T.Vector3().fromBufferAttribute(p,ix?ix.getX(i+k):i+k).applyMatrix4(M));tris.push(new T.Triangle(v[0],v[1],v[2]));}});return tris;};
    window.__M1711=(chi)=>{const P0=chi==='parata'&&window.__CPM_PARATA,A=P0?[]:window.__CPM_AV1029(),h=P0?(P0.eroe()&&{root:P0.eroe(),_gName:'parata'}):A.find(a=>a&&a.proc&&a.proc._isHero);let tg=P0?P0.cup._spin429:null;if(!P0)window.__SC.traverse(o=>{if(!tg&&o._kind24!==undefined)tg=o;});if(!tg||!vis(tg)||(!P0&&tg.position.y<-10))return null;
      let a=h;if(chi==='capitano'){a=null;let dm=1.2;for(const x of A){if(!x||!x.proc||x===h||!x.root.visible)continue;const d=Math.hypot(x.proc.position.x-tg.position.x,x.proc.position.z-tg.position.z);if(d<dm&&(x._gName==='lift'||x._gName==='porge577')){dm=d;a=x;}}}
      const B=a&&OSSA(a);if(!B||!B.hand_l)return null;const W=n=>B[n].getWorldPosition(new T.Vector3());tg.updateMatrixWorld(true);const sc=tg.scale.y,inv=tg.matrixWorld.clone().invert(),TT=TRIS(tg),c=new T.Vector3();
      const dist=p=>{const q=p.clone().applyMatrix4(inv);let m=1e9;for(const t of TT){t.closestPointToPoint(q,c);const d=c.distanceToSquared(q);if(d<m)m=d;}return Math.sqrt(m)*sc;};
      const o={g:a._gName,mani:{}};for(const l of ['l','r']){const D={};for(const f of ['index','middle','ring','pinky','thumb']){const P=[1,2,3].map(k=>B[f+'_0'+k+'_'+l]?W(f+'_0'+k+'_'+l):null).filter(Boolean);if(P.length>1)P.push(P[P.length-1].clone().multiplyScalar(1.8).addScaledVector(P[P.length-2],-0.8));let m=1e9;for(let i=0;i+1<P.length;i++)for(const u of [0,0.5,1])m=Math.min(m,dist(P[i].clone().lerp(P[i+1],u)));D[f]=+(m*100).toFixed(1);}
        const s=W('upperarm_'+l),e=W('lowerarm_'+l),k=W('hand_'+l);o.mani[l]={D,gom:+(s.sub(e).angleTo(k.sub(e))*180/Math.PI).toFixed(0)};}
      const bb=new T.Box3().setFromObject(tg);o.sopra=+((bb.min.y-W('head').y)*100).toFixed(1);return o;};
    window.__A1712=()=>{const a=window.__CPM_AV1029().find(a=>a&&a.proc&&a.proc._isHero);if(!a||a._gName!=='applauso577'||!a._gAct||a._gAct.time/a._gAct.getClip().duration<0.45)return null;const B=OSSA(a);if(!B)return null;const W=n=>B[n].getWorldPosition(new T.Vector3());
      const r=W('upperarm_r').sub(W('upperarm_l'));const w=r.length();r.normalize();const pal=l=>W('middle_01_'+l).lerp(W('hand_'+l),0.4);const el=l=>{const v=W('hand_'+l).sub(W('lowerarm_'+l));return Math.asin(v.y/v.length())*180/Math.PI;};
      return [pal('l').distanceTo(pal('r'))*100,Math.min(el('l'),el('r')),W('middle_03_r').sub(W('middle_03_l')).dot(r)*100,W('hand_r').sub(W('hand_l')).dot(r)*100];};};
/* il giro col pullman scoperto: stesso trofeo e stessa presa; cinque campioni in 3 s mentre l'eroe si volta */
const CLUB={id:'nap',n:'FC Partenope',a:'PAR',p:90,c:'#2a8fd6',c2:'#ffffff',nat:'IT',lg:'Lega A'};
async function parata(q){const rosso=/rosso/.test(q),euro=!/piatto/.test(q),righe=[],guai=[];const di=(ok,t)=>{righe.push((ok?'  ok ':'  NO ')+q+' '+t);if(!ok)guai.push(q+' '+t);};const b=await launchBrowser();try{
  const p=await b.newPage({viewport:{width:384,height:758},deviceScaleFactor:FOTO?2:1});await installCdnRoutes(p);await p.addInitScript(f=>{if(f)window.__CPM_NO_G1711=1;},rosso);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'domcontentloaded',timeout:120000});await p.waitForFunction(()=>typeof window.__CPM_PARATA198_C==='function',null,{timeout:120000});
  await p.evaluate(([c,e])=>{document.body.innerHTML='<div id="parata" style="position:fixed;inset:0"></div>';ReactDOM.createRoot(document.getElementById('parata')).render(React.createElement(window.__CPM_PARATA198_C,{club:c,euroWin:e,avatarId:3,heroNum:9}));},[CLUB,euro]);
  await p.waitForFunction(()=>window.__CPM_PARATA&&(window.__CPM_PARATA.cg23||0)>=8&&window.__CPM_PARATA.eroe&&window.__CPM_PARATA.eroe(),null,{timeout:120000});await sleep(1500);await p.evaluate(MISURE);
  const L=[];for(let i=0;i<5;i++){const m=await p.evaluate(()=>window.__M1711('parata'));if(m)L.push(m);await sleep(600);}if(FOTO){await sleep(21000);await p.screenshot({path:FOTO+'/'+q+'.png'});}
  const dita=(m,l)=>Object.values(m.mani[l].D).filter(d=>d<=2).length;if(L.length<5)di(false,'eroe: NON GIUDICATO');else{di(L.every(m=>dita(m,'l')>=4&&dita(m,'r')>=4),'eroe dita sul trofeo '+L.map(m=>dita(m,'l')+'+'+dita(m,'r')).join(' ')+' '+JSON.stringify(L[4].mani));
    di(L.every(m=>['l','r'].every(l=>m.mani[l].gom>=80&&m.mani[l].gom<=172)),'eroe gomiti piegati');di(L.every(m=>m.sopra>=14),'eroe viso libero ('+L[4].sopra+' cm)');}
  }catch(e){di(false,'ERRORE '+e.message);}finally{await b.close();}return {q,righe,guai};}
async function giro(q){if(/^parata/.test(q))return parata(q);const rosso=q==='rosso',kind=rosso||q==='giovane'?'cup':q,righe=[],guai=[];const di=(ok,t)=>{righe.push((ok?'  ok ':'  NO ')+q+' '+t);if(!ok)guai.push(q+' '+t);};
  const b=await launchBrowser();try{
  const prepara=p=>p.addInitScript(f=>{window.__CPM_GLB=true;window.__CPM_CER_HOLD=1;if(f){window.__CPM_NO_G1711=1;window.__CPM_NO_G1712=1;}const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const O=T.WebGLRenderer;const N=function(o){const rr=new O(o);const r0=rr.render.bind(rr);rr.render=(sc,cam)=>{if(sc&&sc.isScene&&cam&&cam.isPerspectiveCamera)window.__SC=sc;return r0(sc,cam);};return rr;};N.prototype=O.prototype;T.WebGLRenderer=N;},5);},rosso);
  const {page}=await apriPartita780(b,srv.address().port,{skipLoadAll:true,name:'Coppa1582'},{pagina:{viewport:{width:384,height:758},deviceScaleFactor:FOTO?2:1},prepara});
  await page.waitForFunction(()=>window.__CPM_PHASE&&['matchday','formations','walkout','playing'].includes(window.__CPM_PHASE()),null,{timeout:90000});
  await page.evaluate(()=>window.__CPM_AUTOPLAY&&window.__CPM_AUTOPLAY(true,{seed:1,policy:'seeded',tickMs:300}));
  await page.waitForFunction(()=>window.__CPM_PHASE()==='playing',null,{timeout:180000});
  await page.evaluate(()=>window.__CPM_AUTOPLAY&&window.__CPM_AUTOPLAY(false));await sleep(800);
  await page.evaluate(MISURE);
  await page.evaluate(([k,g])=>window.__CPM_FORCE_CEREMONY({kind:k,name:g?'TORNEO DELLE SELEZIONI':'COPPA NAZIONALE',giovane3770:g}),[kind,q==='giovane']);
  const beat=()=>page.evaluate(()=>window.__CPM_PREMIO23&&window.__CPM_PREMIO23.beat);
  const T0=Date.now(),AP=[],cap=[],pas=[],ero=[];let t1=0;
  while(Date.now()-T0<150000){const k=await beat();
    if(k==='present'||k==='captain'){const s=await page.evaluate(()=>window.__A1712());if(s)AP.push(s);}
    if(k==='captain'){const m=await page.evaluate(()=>window.__M1711('capitano'));if(m)cap.push(m);}
    else if(k==='pass')pas.push(await page.evaluate(()=>[window.__M1711('capitano'),window.__M1711('eroe')]));
    else if(k==='lift'||k==='fest'){t1=t1||Date.now();const m=await page.evaluate(()=>window.__M1711('eroe'));if(m&&m.g==='lift'){ero.push(m);if(FOTO&&ero.length===20)await page.screenshot({path:FOTO+'/'+q+'-eroe.png'});}if(ero.length>=22)break;}
    if(FOTO&&cap.length===12&&k==='captain'&&!cap.f){cap.f=1;await page.screenshot({path:FOTO+'/'+q+'-capitano.png'});}
    await sleep(k==='captain'?250:120);}
  const dita=(m,l)=>Object.values(m.mani[l].D).filter(d=>d<=2).length,presa=m=>!!m&&dita(m,'l')>=4&&dita(m,'r')>=4;const testo=m=>JSON.stringify(m.mani.l.D)+' '+JSON.stringify(m.mani.r.D)+' gomiti '+m.mani.l.gom+'/'+m.mani.r.gom+' fondo '+m.sopra+' cm sopra la testa';
  const fermo=(L,n,chi)=>{if(L.length<n){di(false,chi+': NON GIUDICATO ('+L.length+' campioni)');return;}const F=L.slice(-n),m=F[F.length-1];di(F.every(presa),chi+' dita sulla coppa '+F.map(x=>dita(x,'l')+'+'+dita(x,'r')).join(' ')+' · '+testo(m));
    di(F.every(x=>['l','r'].every(l=>x.mani[l].gom>=80&&x.mani[l].gom<=172)),chi+' gomiti piegati');di(F.every(x=>x.sopra>=(kind==='league'?14:18)),chi+' viso libero');};
  fermo(cap,3,'capitano');fermo(ero,5,'eroe');
  if(process.env.DETT)console.log('eroe, tutti i campioni dall\'inizio dell\'alzata: '+ero.map(m=>dita(m,'l')+'+'+dita(m,'r')+' ('+m.sopra+')').join(' '));
  if(process.env.DETT)console.log(pas.map(p=>p.map(m=>m?m.g+' '+dita(m,'l')+'+'+dita(m,'r')+' '+Object.values(m.mani.l.D)+'|'+Object.values(m.mani.r.D):'-').join('  //  ')).join('\n'));const vis=pas.filter(p=>p[0]||p[1]);if(vis.length<4)di(false,'passaggio: NON GIUDICATO ('+vis.length+')');else{const n=vis.filter(p=>presa(p[0])||presa(p[1])).length;di(n/vis.length>=0.8,'passaggio: qualcuno la stringe in '+n+' campioni su '+vis.length);}
  if(AP.length<8)di(false,'applauso: NON GIUDICATO ('+AP.length+')');else{const mn=Math.min(...AP.map(s=>s[0])),mx=Math.max(...AP.map(s=>s[0]));const el=AP.map(s=>s[1]).sort((a,b)=>a-b)[AP.length>>1],inc=Math.min(...AP.map(s=>Math.min(s[2],s[3])));
    di(mn<=9/* [giro 3182] era 6: li' le dita delle due mani si intrecciavano (nocche a 4 cm); stessa soglia di applausi-3150 */&&mx>=14&&el>=10&&inc>=-1,'applauso: palmi a '+mn.toFixed(1)+'-'+mx.toFixed(1)+' cm, avambracci in salita di '+el.toFixed(0)+' gradi, incrocio minimo '+inc.toFixed(1)+' cm (negativo = incrociati)');}
  }catch(e){di(false,'ERRORE '+e.message);}finally{await b.close();}
  return {q,righe,guai};}
const ris=[];const coda=[...QUALI];await Promise.all([0,1].map(async()=>{while(coda.length){const q=coda.shift();const r=await giro(q);ris.push(r);console.log(r.righe.join('\n'));}}));srv.close();
let rotto=0;for(const r of ris){if(r.q==='rosso'){const ng=r.guai.some(g=>/NON GIUDICATO|ERRORE/.test(g)),d=r.guai.some(g=>/eroe dita/.test(g)),a=r.guai.some(g=>/applauso/.test(g));if(ng||!d||!a){rotto=1;console.log('ROSSO NON CADE come deve (dita '+d+', applauso '+a+')');}else console.log('ROSSO cade come deve (dita e applauso)');}else if(r.guai.length)rotto=1;}
console.log(rotto?'VERDE ROTTO':'VERDE OK');process.exit(rotto);
