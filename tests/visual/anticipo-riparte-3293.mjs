#!/usr/bin/env node
/* [giro 3293 · PO-3520] ANTICIPO VINTO: L'EROE RIPARTE SUBITO E NEL FINALE SI VEDE IL PALLONE. Banco gi155 «Anticipi la giocata avversaria» az.0 e gi32 «Sprint di copertura» az.1, riusciti, corpi accesi, 384x758.
   Legge il corpo DISEGNATO dell'eroe e la posizione del pallone nel fotogramma. Misurato prima: vinto il pallone l'eroe restava fermo 0,6-0,7 s e nel finale il pallone, preso da un compagno alle sue spalle, era dietro la camera.
   Verde: mai fermo piu' di 0,4 s; pallone nel quadro in almeno l'80% dei fotogrammi fra 2,0 e 2,8 s. Rosso (__CPM_NO_G3293): fermo almeno 0,55 s in una delle due e pallone fuori quadro. ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__RV3293=[];let sc=0,era=false,t0=0;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const f=window.__CPM_PHASE(),ris=f==='hl_result';if(ris&&!era){sc++;t0=performance.now();}era=ris;if((!ris&&f!=='hl_choose')||window.__RV3293.length>4000)return x;
const g=window.__CPM_G96();if(!g||!g.hw||!g.bw)return x;const P=v=>v.x!=null?[v.x,v.y,v.z]:v.length>2?v:[v[0],0,v[1]],H=P(g.hw),B=P(g.bw);let m=1.5,u=null;
s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const h=o.userData.r3293||(o.userData.r3293=o.skeleton.bones.find(b=>/^(pelvis|(mixamorig:?)?hips)$/i.test(b.name)));if(!h)return;const V=new T.Vector3().setFromMatrixPosition(h.matrixWorld),d=Math.hypot(V.x-H[0],V.z-H[2]);if(d<m){m=d;u=V;}});
if(ris&&u){const q=new T.Vector3(B[0],B[1],B[2]).project(c);window.__RV3293.push([sc,+((performance.now()-t0)/1000).toFixed(3),+u.x.toFixed(3),+u.z.toFixed(3),Math.abs(q.x)<1&&Math.abs(q.y)<1&&q.z<1?1:0]);}return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const gira = (gi, az, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ar3293-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: 'success', CPM_SEC: '3', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__RV3293', CPM_FLAGS: rosso ? '__CPM_NO_G3293,__CPM_NO_G3640'/* il 3640 da solo riporta il pallone nel quadro: nel rosso si spegne anche lui */ : '' } });
  p.on('exit', c => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (c || !A) return fine(null); if (A.length < 40) return fine(null);
    let da = null, fermo = 0; for (let i = 5; i < A.length; i++) { if (A[i][1] < 0.3) continue; const q = A[i - 5], v = Math.hypot(A[i][2] - q[2], A[i][3] - q[3]) / (A[i][1] - q[1] || 1); if (v < 0.8) { if (da == null) da = q[1]; fermo = Math.max(fermo, A[i][1] - da); } else da = null; }
    const F = A.filter(r => r[1] > 2 && r[1] < 2.8); fine(F.length < 10 ? null : { fermo: +fermo.toFixed(2), pallone: +(F.filter(r => r[4]).length / F.length).toFixed(2) }); }); });
const [v1, r1] = await Promise.all([gira('155', '0', 0), gira('155', '0', 1)]), [v2, r2] = await Promise.all([gira('32', '1', 0), gira('32', '1', 1)]);
console.log('verde ' + JSON.stringify([v1, v2]) + ' · rosso ' + JSON.stringify([r1, r2])); const g = [];
if (!v1 || !v2 || !r1 || !r2) g.push('non giudicato'); else {
  for (const v of [v1, v2]) { if (v.fermo > 0.4) g.push('verde, eroe fermo ' + v.fermo + ' s'); if (v.pallone < 0.8) g.push('verde, il pallone non si vede'); }
  if (Math.max(r1.fermo, r2.fermo) < 0.55 || Math.min(r1.pallone, r2.pallone) > 0.4) g.push('il rosso non separa'); }
console.log(g.length ? '❌ anticipo-riparte-3293 ROSSO: ' + g.join(' · ') : "✅ anticipo-riparte-3293: l'eroe riparte e il pallone si vede"); process.exit(g.length ? 1 : 0);
