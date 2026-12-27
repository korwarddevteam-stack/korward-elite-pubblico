import './fluida-2588.mjs';import { startServer, launchBrowser } from './lib/harness.mjs';import { apri } from './braccia-passi-1610.mjs';
const conta=`const P=window.__P1610;if(!P.s)return;const W=window.__W=window.__W||{n:0,r:[]};W.n++;
const N=['spine_01','spine_02','spine_03','clavicle_r','upperarm_r','lowerarm_r'];const snap=()=>N.map(n=>{const b=W.M.getObjectByName(n);return b.quaternion.toArray().concat(b.position.toArray());});
if(!W.ok){W.ok=1;const o9=THREE.AnimationMixer.prototype.update;THREE.AnimationMixer.prototype.update=function(d){let r=this.getRoot(),me=false;while(r){if(r===W.M)me=true;r=r.parent;}if(!me&&W.M){W.M.traverse(o=>{if(o===this.getRoot())me=true;});}if(me)W.pre=snap();const x=o9.call(this,d);if(me){W.mix=snap();W.t=this._actions.filter(a=>a.isRunning()).map(a=>a._clip.name+' '+a.time.toFixed(3)).join('+');}return x;};
const o=_spalle146;_spalle146=function(B,...a){const me=B&&W.M&&B.hand_r===W.H;if(me)W.sp=snap();const x=o.call(this,B,...a);if(me)W.dp=snap();return x;};}
if(!W.M){P.s.traverse(o=>{if(!W.M&&o.userData&&o.userData.chi240&&o.userData.chi240.nome==='Marco Ferrante')W.M=o;});if(W.M)W.H=W.M.getObjectByName('hand_r');return;}
const h=W.H.getWorldPosition(new THREE.Vector3()).toArray();W.r.push({n:W.n,h,t:W.t,mix:W.mix,sp:W.sp,dp:W.dp});W.mix=W.sp=W.dp=null;`;
const s=await startServer(),b=await launchBrowser();let w;
await apri(b,s.address().port,'festa',{sec:7,dsf:1,eti:'x',flag:[],conta,pagina:async p=>{const c=p.context(),k=c.close.bind(c);c.close=async()=>{w=await p.evaluate(()=>window.__W.r);return k();}}});
await b.close();s.close();
const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])*100,ang=(a,b)=>{let x=0,l=0,m=0;for(let i=0;i<4;i++){x+=a[i]*b[i];l+=a[i]*a[i];m+=b[i]*b[i];}return 2*Math.acos(Math.min(1,Math.abs(x)/Math.sqrt(l*m)))*57.3;};
const p=w.map((x,i)=>i?d(x.h,w[i-1].h):0);let J=-1;for(let i=12;i<p.length-1;i++)if(p[i]>.5&&p[i]>3*Math.max(p[i-1],p[i+1])+.2)J=i;console.log('scatto',J);
if(J>0)for(let i=J-3;i<J+5;i++){const x=w[i],y=w[i-1];console.log(x.n,p[i].toFixed(2),x.t);for(const k of ['mix','sp','dp'])console.log('  ',k,x[k]&&y[k]?x[k].map((q,j)=>ang(q,y[k][j]).toFixed(1)+'°/'+(d(q.slice(4),y[k][j].slice(4))).toFixed(1)).join('  '):'-');}
