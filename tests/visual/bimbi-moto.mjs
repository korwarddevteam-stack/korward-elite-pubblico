#!/usr/bin/env node
/* Banco dei MOVIMENTI dei bambini: una clip per riga e per angolo, i tempi in colonna, lo stesso corpo delle scene su sfondo neutro.
   Uso: node bimbi-moto.mjs <etichetta> [flag,...] ; CPM_CLIPS=jog,walk CPM_TT=0,.2,.4 CPM_AZ=0.5,2.2 CPM_BUSTO=1 (da vicino) CPM_ANNI=8 CPM_W CPM_H ; CPM_PRE=0/1/2 variante del saluto. Uscita: out/bimbi-lab/<etichetta>.jpg */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import fs from 'node:fs';
const eti = process.argv[2] || 'x', flag = (process.argv[3] || '').split(',').filter(Boolean), E = process.env, OUT = 'out/bimbi-lab/'; fs.mkdirSync(OUT, { recursive: true });
const viste = (E.CPM_VISTE || 'testa,tre,lato,corpo').split(','), eta = (E.CPM_ETA || '2,4,6,8,11').split(',').map(Number);
const srv = await startServer(), b = await launchBrowser(), c = await b.newContext({ viewport: { width: 400, height: 400 } }), p = await c.newPage(); await installCdnRoutes(p); p.on('pageerror', e => console.log('ERR', e.message));p.on('console',m=>m.type()==='error'&&console.log('C',m.text().slice(0,200)));
await p.addInitScript(f => { window.__CPM_GLB = true; for (const k of f) window[k] = 1; }, flag); await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
await p.waitForFunction(() => typeof bimbo2570 === 'function' && !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
const M=(process.env.CPM_CLIPS||'jog').split(','),TT=(process.env.CPM_TT||'0,.12,.24,.36,.48,.6').split(',').map(Number),W=+(E.CPM_W||330),H=+(E.CPM_H||400),ANNI=+(E.CPM_ANNI||8),AZ=(E.CPM_AZ||'0.5,2.2').split(',').map(Number),BUSTO=!!E.CPM_BUSTO;
const R = await p.evaluate(async ([M,TT,W,H,a,AZ,BUSTO,PRE]) => { const T = THREE, q = await carica2570({ clip: true, bimbo: true });
  const r = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(1); r.setSize(W, H); const s = new T.Scene(); s.background = new T.Color('#8fa6b8'); sviluppoColore178(r, s, { luce: 1.6, nome: 'vita2570' });
  s.add(new T.HemisphereLight(0xe8f1ff, 0xd9b98a, 0.72)); const k = new T.DirectionalLight(0xffe2b8, 0.95); k.position.set(-2.6, 4.2, 6); s.add(k); const rim = new T.DirectionalLight(0xffc98a, 0.85); rim.position.set(-6, 4.5, -6); s.add(rim);
  const K = kitCG489(new Map()),h = Math.min(1.50, 0.78 + a * 0.065),cv=document.createElement('canvas'),cx=cv.getContext('2d');cv.width=W*TT.length;cv.height=H*AZ.length*M.length;let riga=0;
  for(const m of M){const o=bimbo2570(s, q.pkg, q.pkgB, K, { x: 0, z: 0, ry: 0, h, seme: 'lab', viso: 2, pelle: 1, capelli: '#3a2614', clips: q.clips, clip: m, gesto3462:+(PRE.match(/^\d/)||[0])[0], vel: 1, fermo: 0, t: 0, guarda: new T.Vector3(0, h * 0.9, 5),divisa: { corti2813: 1, shirt: '#e8c53a', shorts: '#223a80', shoes: '#c03030', socks: '#f0f0f0' }});if(!o)throw new Error('niente '+m);
    let t=0;TT.forEach((x,i)=>{while(t<x-1e-6){const d=Math.min(1/30,x-t);t+=d;o.passo(d,t);}if(!i)o.passo(1e-4,t);if(PRE&&PRE.length>1)eval(PRE);let hp=null;o.rig.kid.traverse(z=>{if(z.isBone&&z.name==='Hip'&&!hp)hp=z;});const P=hp.getWorldPosition(new T.Vector3());
      AZ.forEach((az,j)=>{const g=new T.Vector3(P.x,BUSTO?h*0.76:h*0.55,P.z),d=(BUSTO?1.9:3.9)*h,cam=new T.PerspectiveCamera(20,W/H,0.05,50);cam.position.set(g.x+Math.sin(az)*d,g.y+0.15*h,g.z+Math.cos(az)*d);cam.lookAt(g);r.render(s,cam);cx.drawImage(r.domElement,i*W,(riga+j)*H);});});
    riga+=AZ.length;s.remove(o.rig.kid);o.rig.kid.visible=false;}
  return cv.toDataURL('image/jpeg',0.92);},[M,TT,W,H,ANNI,AZ,BUSTO,E.CPM_PRE||'']);
fs.writeFileSync(`${OUT}${eti}.jpg`,Buffer.from(R.split(',')[1],'base64'));await b.close();srv.close();
