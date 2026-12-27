import './fluida-2588.mjs';import { startServer, launchBrowser } from './lib/harness.mjs';import { apri } from './braccia-passi-1610.mjs';
const conta=`const P=window.__P1610;if(!P.s||window.__I)return;let M=null;P.s.traverse(o=>{if(!M&&o.userData&&o.userData.chi240)M=o;});if(!M)return;
const mxs=[];const o9=THREE.AnimationMixer.prototype.update;if(!window.__H){window.__H=1;THREE.AnimationMixer.prototype.update=function(d){for(const a of this._actions)if(a._clip.name==='idle')window.__C=a._clip;return o9.call(this,d);};return;}
const c=window.__C;if(!c)return;const I=window.__I={d:c.duration,t:{}};const qa=new THREE.Quaternion(),qb=new THREE.Quaternion();
for(const t of c.tracks){if(!/quaternion$/.test(t.name)||t.times.length<3)continue;const S=[];for(let i=1;i<t.times.length;i++){qa.fromArray(t.values,(i-1)*4);qb.fromArray(t.values,i*4);S.push([+t.times[i].toFixed(3),+(qa.angleTo(qb)*57.3/(t.times[i]-t.times[i-1])).toFixed(0)]);}I.t[t.name]=S;}`;
const s=await startServer(),b=await launchBrowser();let w;
await apri(b,s.address().port,'festa',{sec:1,dsf:1,eti:'x',flag:[],conta,pagina:async p=>{const c=p.context(),k=c.close.bind(c);c.close=async()=>{w=await p.evaluate(()=>window.__I);return k();}}});
await b.close();s.close();console.log(w.d,Object.keys(w.t).length);
for(const [n,S] of Object.entries(w.t)){if(!/spine|clav|upperarm|lowerarm|hand_|neck|head|pelvis|thigh/.test(n)||/twist/.test(n))continue;const v=S.map(x=>x[1]).sort((a,b)=>a-b),m=v[v.length>>1];const top=[...S].sort((a,b)=>b[1]-a[1]).slice(0,5);console.log(n.slice(0,30).padEnd(30),'chiavi',S.length,'med',m,'°/s top',top.map(x=>x.join('s:')).join(' '));}
