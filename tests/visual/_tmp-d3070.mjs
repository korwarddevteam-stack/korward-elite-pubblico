/* foto x4 dei volti nelle scene: scena, attesa teste pronte */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';import { SCENE } from './zfight-scene-1241.mjs';import fs from 'node:fs';
const srv=await startServer(),b=await launchBrowser();const N=process.argv[2].split(',');
for(const n of N){const c=await b.newContext({viewport:{width:384,height:758},serviceWorkers:'block'});await installCdnRoutes(c);await c.addInitScript(()=>{window.__CPM_GLB=true;});const p=await c.newPage();
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);await p.waitForFunction(()=>typeof figurina240==='function'&&document.getElementById('root').children.length>0,null,{timeout:120000});await sleep(500);
await p.evaluate(S=>{window.__L=[];const T=window.testa470;window.testa470=function(a,f){const r=T.apply(this,arguments);__L.push(a);return r;};
 const O=THREE.WebGLRenderer;const NN=function(o){const r=new O(o),R=r.render;r.render=function(s,c){if(c.isPerspectiveCamera&&r.domElement.isConnected)window.__u={r,s,c,R};return R.call(r,s,c);};return r;};NN.prototype=O.prototype;NN.__v1029=true;THREE.WebGLRenderer=NN;
 document.getElementById('root').style.display='none';const e=document.createElement('div');e.style.cssText='position:fixed;inset:0;background:#000';document.body.appendChild(e);ReactDOM.createRoot(e).render(React.createElement(window[S[0]]||eval(S[0]),S[1]));},SCENE[n]);
await p.waitForFunction(()=>window.__L.length&&__L.every(a=>a.userData.testa470&&a.userData.testa470.pronta)&&window.__u,null,{timeout:60000}).catch(()=>{});await sleep(2500);
console.log(await p.evaluate(()=>{const a=__L[0],sc=_COL1740.sc,out=[];__u.s.updateMatrixWorld(true);a.traverse(m=>{if(!m.isSkinnedMesh||!/005$/.test(m.name)||!/Hair|002/.test(m.material.name))return;let on=true;for(let q=m;q;q=q.parent)if(!q.visible)on=false;if(!on)return;const g=m.geometry,Q=g.attributes.position,I=g.index.array,W=[],v=new THREE.Vector3();for(let i=0;i<Q.count;i++){v.fromBufferAttribute(Q,i);m.boneTransform(i,v);W.push(v.clone());}
 const k=i=>[Q.getX(i),Q.getY(i),Q.getZ(i)].map(x=>x.toFixed(4)).join(),G=new Map();for(const i of new Set(I)){const c=k(i);(G.get(c)||G.set(c,[]).get(c)).push(i);}
 const div=[];for(const [c,l] of G)for(let q=1;q<l.length;q++){const d=W[l[0]].distanceTo(W[l[q]]);if(d>0.0002)div.push([c,(d*1000).toFixed(1)+'mm','v'+sc(...c.split(',').map(Number)).toFixed(3),g.attributes.uv.getX(l[0]).toFixed(3),g.attributes.uv.getX(l[q]).toFixed(3)]);}
 const E=new Map();for(let t=0;t<I.length;t+=3)for(let e=0;e<3;e++){const x=k(I[t+e]),y=k(I[t+(e+1)%3]);if(x===y)continue;const c=x<y?x+'|'+y:y+'|'+x;E.set(c,(E.get(c)||0)+1);}
 const b=[...E].filter(q=>q[1]===1).map(q=>q[0].split('|').map(p=>p.split(',').map(Number))).filter(l=>l.some(p=>p[1]>1.3)).map(l=>l.map(p=>p.map(x=>x.toFixed(3)).join(' ')+' v'+sc(...p).toFixed(3)).join(' — '));
 out.push(m.name+' '+Q.count+' tri '+I.length/3+' div '+div.length+'\n'+div.slice(0,25).map(d=>d.join(' ')).join('\n')+'\nbordi '+b.length+'\n'+b.slice(0,60).join('\n'));});return out.join('\n====\n');}));await c.close();}
await b.close();srv.close();
