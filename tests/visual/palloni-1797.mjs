#!/usr/bin/env node
/* [giro 1797 · PO-2024] GUARDIANO: fuori dalla partita il pallone e' quello di gara (sei pannelli, cuciture, accento), non la palla a macchie tonde.
   In ogni scena cerca le sfere da pallone (raggio 0,10-0,13 con una trama, anche fuse in una maglia sola), legge la loro trama e misura: accento teal,
   cuciture sottili (i neri sono meno del 12% della sfera, pesati sulla latitudine) e stesso peso di nero ai poli e all'equatore (le macchie vecchie li'
   si schiacciavano). Non giudicato = rosso. Rosso atteso: FL=__CPM_NO_G1797. FOTO=1 salva un primo piano per scena in out/braccia-1610/. */
import fs from 'node:fs';
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri, OUT } from './braccia-passi-1610.mjs';
const FL = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FL.includes('__CPM_NO_G1797');
const LISTA = (process.env.SCENE || 'spot,scuola,bordocampo,ritiro,firma,spogliatoio,intro').split(',');
const leggi = String.raw`const P=window.__P1610,S=window.__B80;window.__k1797=(window.__k1797||0)+1;if(window.__k1797!==75||!P.s)return;
 const v=[];P.s.traverse(o=>{if(!o.isMesh||!o.material||!o.material.map||o.isSkinnedMesh)return;const im=o.material.map.image;if(!im||!im.getContext)return;
  const g=o.geometry,q=g.parameters||{};const sf=(g.type==='SphereGeometry'||g.type==='SphereBufferGeometry')&&q.radius>=0.1&&q.radius<=0.13;
  const n=o.material.map.name||'';if(!sf&&n!=='palla1797'&&!(window.__CPM_NO_G1797&&im.width===2*im.height&&im.width<=128&&!/Plane|Box/.test(g.type)))return;v.push(o);});
 const D={},out=[];let foto=null;for(const o of v){const im=o.material.map.image;if(D[o.material.map.uuid])continue;D[o.material.map.uuid]=1;const c=document.createElement('canvas');c.width=128;c.height=64;const x=c.getContext('2d');x.drawImage(im,0,0,128,64);const d=x.getImageData(0,0,128,64).data;
  let W=0,N=0,A=0;for(let j=0;j<64;j++){const w=Math.cos((0.5-(j+0.5)/64)*Math.PI);for(let i=0;i<128;i++){const k=(j*128+i)*4;W+=w;if(d[k]+d[k+1]+d[k+2]<260)N+=w;if(d[k+2]-d[k]>70)A+=w;}}
  out.push({nero:+(100*N/W).toFixed(1),teal:+(100*A/W).toFixed(1)});}
 S.palle={n:v.length,out};
 const o=v.filter(o=>/Sphere/.test(o.geometry.type)).sort((a,b)=>a.getWorldPosition(P.c.position.clone()).distanceTo(P.c.position)-b.getWorldPosition(P.c.position.clone()).distanceTo(P.c.position))[0]||v[0];
 if(o){const T3=window.THREE,cam=new T3.PerspectiveCamera(20,1,0.05,50),b=new T3.Box3().setFromObject(o),m=b.getCenter(new T3.Vector3()),r=/Sphere/.test(o.geometry.type)?0.9:2.2;const dir=P.c.getWorldPosition(new T3.Vector3()).sub(m);dir.y=Math.max(dir.y,0.3);dir.normalize();
  cam.position.copy(m).addScaledVector(dir,r);cam.lookAt(m);cam.updateMatrixWorld(true);P.salta=false;const on=S.on;S.on=false;P.r.render(P.s,cam);S.foto=P.r.domElement.toDataURL('image/jpeg',0.92);S.on=on;P.salta=true;}`;
const srv = await startServer(), b = await launchBrowser(); let ok = true; const coda = [...LISTA];
await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const s = coda.shift(); const r = await apri(b, srv.address().port, s, { sec: 2.8, flag: FL, conta: leggi, eti: '-1797' + (ROSSO ? 'r' : 'v') }).catch(e => ({ err: String(e.message).slice(0, 200) }));
  const p = r.palle, u = p && p.out || []; if (process.env.FOTO && r.foto) fs.writeFileSync(`${OUT}palla-${s}${ROSSO ? 'r' : 'v'}.jpg`, Buffer.from(r.foto.split(',')[1], 'base64'));
  const buono = u.length > 0 && u.every(x => x.teal >= 3 && x.nero <= 12); const vecchio = u.length > 0 && u.every(x => x.teal < 1);
  const e = !u.length ? 'NON GIUDICATO' : (ROSSO ? vecchio : buono) ? 'ok' : 'NO'; if (e !== 'ok') ok = false; console.log(`${s}: palloni ${p ? p.n : 0} · ${JSON.stringify(u)} · ${e} ${r.err || r.err1610 || (r.pe || []).join('|') || ''}`); } }));
console.log(ok ? (ROSSO ? '✅ ROSSO come atteso: palloni a macchie' : '✅ PASS palloni-1797') : '❌ FAIL palloni-1797'); await b.close(); srv.close(); process.exit(ok ? 0 : 1);
