import fs from 'node:fs';import {startServer,launchBrowser,installCdnRoutes} from './lib/harness.mjs';
const srv=await startServer(),b=await launchBrowser(),p=await (await b.newContext({viewport:{width:600,height:600},serviceWorkers:'block'})).newPage();await installCdnRoutes(p);p.on('pageerror',e=>console.log(e.message));p.on('console',m=>/error/i.test(m.text())&&console.log(m.text().slice(0,500)));
if(process.env.ROSSO)await p.addInitScript(r=>{window[r]=true},process.env.ROSSO);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`,{waitUntil:'load'});await p.waitForFunction(()=>typeof corpoCG23==='function'&&typeof kitCG489==='function',null,{timeout:90000});
const u=await p.evaluate(async()=>{const T=THREE,W=600,re=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});re.setSize(W,W);re.outputEncoding=T.sRGBEncoding;const cv=document.createElement('canvas');cv.width=W*4;cv.height=W*2;const g=cv.getContext('2d'),info={};
const pkg=await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb');info.clip=(pkg.animations||[]).map(a=>a.name);
for(let r=0;r<2;r++){const kit={shirt:'#a81c33',c2:'#f0dc60',shorts:r?'#1d3f8f':'#ffffff',socks:'#a81c33',shoes:'#f4f4f4',pattern:'solid'},K=kitCG489(new Map()),av=corpoCG23(pkg,{...kit,altezza:1.8});K._applyHyperKit(av,kit,null,9);const o=av.isObject3D?av:av.root||av.visualRoot;
const s=new T.Scene();s.background=new T.Color(0x88aa99);s.add(new T.HemisphereLight(0xffffff,0x888888,1.0));const d=new T.DirectionalLight(0xffffff,.45);s.add(d);s.add(o);o.traverse(x=>x.frustumCulled=false);s.updateMatrixWorld(true);
const B={};o.traverse(x=>{if(x.isBone&&!B[x.name])B[x.name]=x});const P=n=>new T.Vector3().setFromMatrixPosition(B[n].matrixWorld);
if(!r)o.traverse(x=>{if(x.isMesh&&/HyperShorts/.test((x.material||{}).name||'')){const a=x.geometry.attributes.position;x.geometry.computeBoundingBox();info.bb=x.geometry.boundingBox;info.n=a.count;let z=[];for(let q=0;q<a.count;q++)if(Math.abs(a.getX(q))<.02)z.push([+a.getX(q).toFixed(3),+a.getY(q).toFixed(3),+a.getZ(q).toFixed(3)]);info.c=z;}});
const L=P('thigh_l'),R=P('thigh_r'),lat=L.clone().sub(R).setY(0).normalize(),dav=new T.Vector3().crossVectors(lat,new T.Vector3(0,1,0));if(P('ball_l').sub(P('foot_l')).dot(dav)<0)dav.negate();d.position.copy(dav).multiplyScalar(.6).add(new T.Vector3(.3,1,0));
const alt=L.y-P('foot_l').y;
const ruota=(n,ax,ang)=>{const b=B[n],q=new T.Quaternion().setFromAxisAngle(ax,ang),pw=new T.Quaternion();b.parent.getWorldQuaternion(pw);const w=new T.Quaternion();b.getWorldQuaternion(w);w.premultiply(q);b.quaternion.copy(pw.invert().multiply(w));b.updateMatrixWorld(true)};
const foto=(i,dir,cy)=>{const m=P('thigh_l').add(P('thigh_r')).multiplyScalar(.5);m.y+=cy*alt;const h=alt*.36,k=new T.OrthographicCamera(-h,h,h,-h,.01,50*alt);k.position.copy(m).addScaledVector(dir,alt*6);k.lookAt(m);re.render(s,k);g.drawImage(re.domElement,i*W,r*W)};
foto(0,dav,-.16);foto(3,dav.clone().negate(),-.1);
for(const l of ['l','r']){ruota('thigh_'+l,lat,-1.45);ruota('calf_'+l,lat,1.45);ruota('thigh_'+l,new T.Vector3(0,1,0),(l==='l'?1:-1)*.22*(dav.dot(new T.Vector3(0,0,1))>0?1:-1))}
foto(1,dav.clone().multiplyScalar(1).add(new T.Vector3(0,.28,0)).normalize(),0);foto(2,dav.clone().addScaledVector(lat,.7).add(new T.Vector3(0,.3,0)).normalize(),0);}
return{u:cv.toDataURL(),info}});await b.close();srv.close();fs.writeFileSync('/tmp/v/'+(process.env.OUT||'corti')+'.png',Buffer.from(u.u.split(',')[1],'base64'));const I=u.info;console.log(I.clip.length,JSON.stringify(I.bb),I.n,JSON.stringify(I.c).slice(0,1500));
