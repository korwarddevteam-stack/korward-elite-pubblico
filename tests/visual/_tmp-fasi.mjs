import './fluida-2588.mjs';import { startServer, launchBrowser } from './lib/harness.mjs';import { apri } from './braccia-passi-1610.mjs';
const [,,sc,chi,lato,...fr]=process.argv;const L=fr.map(Number);
const conta=`const P=window.__P1610;if(!P.s)return;const W=window.__W=window.__W||{n:0,r:[],f:[]};W.n++;const l='${lato}';
if(!W.ok){W.ok=1;const wrap=(nome,get)=>{const o=eval(nome);const g=function(B,...a){const h=B&&(B['hand_'+l]);let r;const p=()=>{const k=(n)=>B[n+'_'+l].getWorldPosition(new THREE.Vector3()).toArray();return [k('upperarm'),k('lowerarm'),k('hand')];};if(!h||!W.H||h!==W.H)return o.call(this,B,...a);const x=p();r=o.call(this,B,...a);W.f.push([nome,x,p(),String(r).slice(0,5)]);return r;};eval(nome+'=g');};for(const n of ['_spalle146','_gomito1875','_polso1875','_torsione1875'])try{wrap(n);}catch(e){W.e=String(e);}}
let M=null;P.s.traverse(o=>{if(!M&&o.userData&&o.userData.chi240&&o.userData.chi240.nome&&o.userData.chi240.nome.startsWith('${chi}'))M=o;});if(!M)return;if(!W.H){const B=_ossa23(M);W.H=B['hand_'+l];W.B=B;}
const k=n=>W.B[n+'_'+l].getWorldPosition(new THREE.Vector3()).toArray();W.r.push([W.n,W.f,[k('upperarm'),k('lowerarm'),k('hand')]]);W.f=[];`;
const s=await startServer(),b=await launchBrowser();let w;
const r=await apri(b,s.address().port,sc,{sec:7,dsf:1,eti:'x',flag:(process.env.FL||'').split(',').filter(Boolean),conta,pagina:async p=>{const c=p.context(),k=c.close.bind(c);c.close=async()=>{w=await p.evaluate(()=>({n:window.__W.n,r:window.__W.r,e:window.__W.e}));return k();}}});
await b.close();s.close();console.log(w.e||'',w.r.length);const f=v=>v.map(q=>q.map(x=>(x*100).toFixed(1)).join(',')).join(' | ');
for(const [n,F,E] of w.r)if(L.some(x=>Math.abs(x-n)<=1)){console.log('#'+n);for(const [nm,a,z,r] of F)console.log('  ',nm.padEnd(14),'prima',f(a),' dopo',f(z),r);console.log('   fine                 ',f(E));}
