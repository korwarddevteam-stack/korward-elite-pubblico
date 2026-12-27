import { startServer, launchBrowser } from './lib/harness.mjs';import { apri } from './braccia-passi-1610.mjs';
const srv=await startServer(),b=await launchBrowser();
const M={fronte:`S.traverseVisible(o=>{if(o.isSkinnedMesh&&o.name=='part_00000001005'){o.material.side=0;}});`,
bianco:`S.traverseVisible(o=>{if(o.isSkinnedMesh&&o.name=='part_00000001005'){o.material=B._w=B._w||new THREE.MeshBasicMaterial({color:0xffffff,skinning:true});}});`,
luce:`S.traverseVisible(o=>{if(o.isSkinnedMesh&&o.name=='part_00000001005'){o.material=B._w=B._w||new THREE.MeshLambertMaterial({color:0xddaa88,skinning:true,side:2});}});`,
trama:`S.traverseVisible(o=>{if(o.isSkinnedMesh&&o.name=='part_00000001005'){if(!o._bb||o.material!==o._bb){const m=o.material.map;o._bb=new THREE.MeshBasicMaterial({map:m,skinning:true});o.material=o._bb;}}});`};
await Promise.all(Object.keys(M).map(async k=>{const r=await apri(b,srv.address().port,'firma',{props:{nome:'Andrea Riva'},prepara:['Andrea Riva'],foto:[4],sec:4.3,eti:'-q'+k,dsf:3,pagina:p=>p.setViewportSize({width:384,height:758}),conta:`const S=window.__P1610.s;if(!S)return;const B=window.__B80,L=B.LL=window.__B80.LL||{};${M[k]}`});if(k=='nudo')console.log(JSON.stringify(r.LL,null,0).replace(/","/g,'"\n"'));}));
await b.close();srv.close();
