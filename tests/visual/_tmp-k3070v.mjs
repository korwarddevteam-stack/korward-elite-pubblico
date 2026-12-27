/* foto x4 dei volti nelle scene: scena, attesa teste pronte */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';import { SCENE } from './zfight-scene-1241.mjs';import fs from 'node:fs';
const srv=await startServer(),b=await launchBrowser();const N=process.argv[2].split(',');
for(const n of N){const c=await b.newContext({viewport:{width:384,height:758},serviceWorkers:'block'});await installCdnRoutes(c);await c.addInitScript(()=>{window.__CPM_GLB=true;});const p=await c.newPage();
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);await p.waitForFunction(()=>typeof figurina240==='function'&&document.getElementById('root').children.length>0,null,{timeout:120000});await sleep(500);
await p.evaluate(S=>{window.__L=[];const T=window.testa470;window.testa470=function(a,f){const r=T.apply(this,arguments);__L.push(a);return r;};
 const O=THREE.WebGLRenderer;const NN=function(o){const r=new O(o),R=r.render;r.render=function(s,c){if(c.isPerspectiveCamera&&r.domElement.isConnected)window.__u={r,s,c,R};return R.call(r,s,c);};return r;};NN.prototype=O.prototype;NN.__v1029=true;THREE.WebGLRenderer=NN;
 document.getElementById('root').style.display='none';const e=document.createElement('div');e.style.cssText='position:fixed;inset:0;background:#000';document.body.appendChild(e);ReactDOM.createRoot(e).render(React.createElement(window[S[0]]||eval(S[0]),S[1]));},SCENE[n]);
await p.waitForFunction(()=>window.__L.length&&__L.every(a=>a.userData.testa470&&a.userData.testa470.pronta)&&window.__u,null,{timeout:60000}).catch(()=>{});await sleep(2500);
const F=await p.evaluate(()=>{const {r,s,c,R}=__u;r.setPixelRatio(1);r.setSize(420,420,false);const a=__L[0],out=[];s.updateMatrixWorld(true);let h=null;a.traverse(x=>{if(x.isBone&&/^head$/i.test(x.name))h=x;});const v=new THREE.Vector3();h.getWorldPosition(v);v.y-=0.06;
 const q=new THREE.Vector3(0,0,1).applyQuaternion(a.getWorldQuaternion(new THREE.Quaternion()).normalize()).applyAxisAngle(new THREE.Vector3(0,1,0),0.8),k=new THREE.PerspectiveCamera(9,1,0.05,60);k.position.copy(v).addScaledVector(q,1.05);k.position.y-=0.1;k.lookAt(v);k.updateMatrixWorld();
 const foto=()=>{R.call(r,s,k);return r.domElement.toDataURL('image/png');};out.push(['tutto',foto()]);
 0&&a.traverse(m=>{if(!m.isMesh||!m.visible)return;let on=true;for(let q=m;q;q=q.parent)if(!q.visible)on=false;if(!on)return;const M=Array.isArray(m.material)?m.material:[m.material];if(M.length>1&&m.geometry.groups.length>1){M.forEach((x,i)=>{const o=x.visible;x.visible=false;out.push([m.name+'#'+i+':'+(x.name||''),foto()]);x.visible=o;});}else{m.visible=false;out.push([m.name+':'+(M[0].name||'')+' side'+M[0].side,foto()]);m.visible=true;}});return out;});
console.log(n,F.map((x,i)=>i+' '+x[0]).join('\n'));F.forEach((u,i)=>fs.writeFileSync(`/tmp/v/k3070v-${n}-${String(i).padStart(2,'0')}.png`,Buffer.from(u[1].split(',')[1],'base64')));await c.close();}
await b.close();srv.close();
