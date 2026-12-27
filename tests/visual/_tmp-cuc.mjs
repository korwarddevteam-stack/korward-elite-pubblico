import { startServer, launchBrowser } from './lib/harness.mjs';import { apri } from './braccia-passi-1610.mjs';
const srv=await startServer(),b=await launchBrowser();
const M={base:``,
magenta:`S.background=new THREE.Color(1,0,1);S.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh)o.visible=false});`,
nudo:`S.traverseVisible(o=>{if(o.isSkinnedMesh)[].concat(o.material).forEach(m=>{L[o.name+'|'+m.name+'|'+m.uuid.slice(0,4)]=[o.geometry.attributes.position.count,!!m.map,!!m.normalMap,m.side,!!m.roughnessMap,!!m.aoMap,m.map&&m.map.image&&m.map.image.width,m.map&&m.map.minFilter,m.map&&m.map.anisotropy].join()})});S.traverseVisible(o=>{if(o.isSkinnedMesh&&!o._nn){o._nn=1;const f=m=>new THREE.MeshLambertMaterial({color:0xddaa88,skinning:true,side:m.side});o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)}});`,
nonorm:`S.traverseVisible(o=>{if(o.isSkinnedMesh)[].concat(o.material).forEach(m=>{if(m.normalMap){m.normalScale.set(0,0)}})});`,
};
await Promise.all(Object.keys(M).map(async k=>{const r=await apri(b,srv.address().port,'firma',{props:{nome:'Andrea Riva'},prepara:['Andrea Riva'],foto:[4],sec:4.3,eti:'-q'+k,dsf:3,pagina:p=>p.setViewportSize({width:384,height:758}),conta:`const S=window.__P1610.s;if(!S)return;const L=window.__B80.LL=window.__B80.LL||{};${M[k]}`});if(k=='nudo')console.log(JSON.stringify(r.LL,null,0).replace(/","/g,'"\n"'));}));
await b.close();srv.close();
