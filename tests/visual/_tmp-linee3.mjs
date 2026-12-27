import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes,sleep} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser();const ctx=await b.newContext({viewport:{width:384,height:758},deviceScaleFactor:2,serviceWorkers:'block'}),p=await ctx.newPage();await installCdnRoutes(p);p.on('pageerror',e=>console.log('PE',e.message));
await p.addInitScript(f=>{window.__CPM_GLB=true;Object.assign(window,f)},JSON.parse(process.env.CPM_FLAGS||'{}'));await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});
await p.waitForFunction(()=>{try{return typeof Spogliatoio854==='function'&&(_caricaVolti23(),!!window.__CPM_FIG240('Kone','mister'))}catch(e){return false}},null,{timeout:90000});
await p.evaluate(()=>{document.getElementById('root').style.display='none';window.__CPM_G240W={chiedi:false,scena:'x',esiti:[],foto:[],fotoMax:0};const M=window.misuraPelle240;window.misuraPelle240=function(sc,re,s,c){window.__S={re,s,c};return M.apply(this,arguments)};
const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;background:#000;z-index:9999';document.body.appendChild(el);ReactDOM.createRoot(el).render(React.createElement(Spogliatoio854,{club:{id:'prova1029',n:'Atletico Valdora',a:'ATV',c:'#8a1c2b',c2:'#f2d14b',p:70,lg:'ita',nat:'🇮🇹'},avatarId:3,heroNum:9,heroName:'Marco Ferrante',tipo:'sconfitta'}));});
await p.waitForFunction(()=>window.__S&&__CPM_VELO1029.rivelate>0,null,{timeout:90000});await sleep(+(process.env.W||9000));
const R=await p.evaluate(()=>{const {re,s,c}=window.__S,o={},T=THREE;window.requestAnimationFrame=()=>0;
 let h=null,e=null;const V=new T.Vector3();let best=9;s.traverse(x=>{if(x.isBone&&/^lowerarm_[lr]$/.test(x.name)){const q=x.getWorldPosition(new T.Vector3()),w=q.clone().project(c);if(w.z<1&&Math.abs(w.x)<1&&Math.abs(w.y)<1){const d=q.distanceTo(c.position);if(d<best){best=d;h=x}}}});
 const root=(()=>{let x=h;while(x.parent&&!(x.parent.userData&&x.parent.userData.chi240!==undefined))x=x.parent;return x.parent||h})();
 const W=re.domElement.width,H=re.domElement.height,info={W,H,d:best,near:c.near,far:c.far,cam:c.position.toArray(),mats:[]};
 const mm=new Set;root.traverse(x=>{if(x.isSkinnedMesh&&x.visible)for(const m of [].concat(x.material)){mm.add(m);info.mats.push([x.name,m.name,x.geometry.attributes.position.count,!!x.geometry.index,!!m.map,!!m.normalMap,m.polygonOffsetFactor,m.side,x.castShadow,x.receiveShadow])}});
 const sh=t=>{re.render(s,c);o[t]=re.domElement.toDataURL('image/png')};sh('base');
 const off=(L,f,g,t)=>{L.forEach(f);sh(t);L.forEach(g)};const ms=[...mm];
 const bg=s.background,sd=ms.map(m=>m.side);s.traverse(x=>{if(x.isMesh&&!(x.isSkinnedMesh&&ms.includes([].concat(x.material)[0])))x.visible=false});s.background=new T.Color(0xff00ff);
 sh('due');ms.forEach(m=>{m.side=0;m.needsUpdate=true});sh('fronte');ms.forEach(m=>{m.side=1;m.needsUpdate=true});sh('retro');
 /* saldature: vertici nella stessa posizione di riposo con pesi diversi */
 info.sald=[];root.traverse(x=>{if(!x.isSkinnedMesh||!x.visible)return;const g=x.geometry,P=g.attributes.position,I=g.attributes.skinIndex,Wt=g.attributes.skinWeight,M=new Map;let dup=0,div=0,mx=0;x.updateMatrixWorld();const a=new T.Vector3();const pos=n=>{a.fromBufferAttribute(P,n);return x.boneTransform(n,a).clone()};
  for(let n=0;n<P.count;n++){const k=[P.getX(n),P.getY(n),P.getZ(n)].map(v=>Math.round(v*1e4)).join();if(M.has(k)){dup++;const d=pos(n).distanceTo(pos(M.get(k)));if(d>1e-4)div++;mx=Math.max(mx,d)}else M.set(k,n)}
  /* spigoli aperti dopo saldatura */const J=g.index.array,ed=new Map,id=n=>M.get([P.getX(n),P.getY(n),P.getZ(n)].map(v=>Math.round(v*1e4)).join());for(let t=0;t<J.length;t+=3)for(let e=0;e<3;e++){const u=id(J[t+e]),v=id(J[t+(e+1)%3]);if(u===v)continue;const k=u<v?u+'_'+v:v+'_'+u;ed.set(k,(ed.get(k)||0)+1)}let ap=0;ed.forEach(v=>{if(v===1)ap++});info.sald.push([x.material.name,P.count,dup,div,+mx.toFixed(5),'aperti',ap,ed.size])});
 const pj=h.getWorldPosition(new T.Vector3()).project(c);info.px=[(pj.x+1)/2*W|0,(1-pj.y)/2*H|0];o.info=JSON.stringify(info);return o});
const inf=JSON.parse(R.info);console.log(JSON.stringify(inf));for(const k in R)if(k!=='info')fs.writeFileSync(`/tmp/v/lc-${k}.png`,Buffer.from(R[k].split(',')[1],'base64'));fs.writeFileSync('/tmp/v/ln.json',R.info);
await b.close();srv.close();process.exit(0);
