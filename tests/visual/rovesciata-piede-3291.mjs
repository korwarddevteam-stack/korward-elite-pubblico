#!/usr/bin/env node
/* [giro 3291 · PO-3518] ROVESCIATA E TIRO AL VOLO: UN SALTO SOLO E IL PIEDE SUL PALLONE. Banco gi1 «Rovesciata!» e gi88 «Volée di collo potente», gol, corpi accesi, 384x758 (film-1700.mjs).
   Legge le ossa DISEGNATE dell'eroe e il pallone a ogni fotogramma del risultato. Misurato prima: bacino a 3,0 u nella rovesciata (salto della clip + salto procedurale), pallone che saliva
   addosso al corpo e partiva a 0,8-0,9 u dal piede, 5 u di scivolata; al volo il corpo si staccava da terra di 0,5 u mentre caricava.
   Verde: rovesciata, bacino <= 1,6 e piede a <= 0,35 dal pallone quando parte; al volo bacino <= 1,15 prima del calcio. Rosso (__CPM_NO_G3291): rovesciata >= 2,5 e piede >= 0,5; al volo >= 1,3. Due bracci insieme, ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__RV3291=[];let sc=0,era=false;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const ris=window.__CPM_PHASE()==='hl_result';if(ris&&!era)sc++;era=ris;if(!ris||window.__RV3291.length>1500)return x;
const g=window.__CPM_G96();if(!g||!g.hw||!g.bw)return x;const X=g.hw.x!=null?g.hw.x:g.hw[0],Z=g.hw.z!=null?g.hw.z:g.hw.length>2?g.hw[2]:g.hw[1];let m=9,u=null;const V=b=>new T.Vector3().setFromMatrixPosition(b.matrixWorld);
s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const t=re=>o.skeleton.bones.find(b=>re.test(b.name)),q=o.userData.r3291||(o.userData.r3291={p:t(/^(pelvis|(mixamorig:?)?hips)$/i),f:[t(/^(ball_r|(mixamorig:?)?righttoebase)$/i),t(/^(foot_r|(mixamorig:?)?rightfoot)$/i)].filter(Boolean)});
if(!q.p||!q.f.length)return;const P=V(q.p),d=Math.hypot(P.x-X,P.z-Z);if(d<m){m=d;const b=g.bw,B=new T.Vector3(b.x!=null?b.x:b[0],b.y!=null?b.y:b[1],b.z!=null?b.z:b[2]);u=[sc,+B.x.toFixed(2),+B.z.toFixed(2),+P.y.toFixed(2),+Math.min(...q.f.map(f=>V(f).distanceTo(B))).toFixed(2)];}});
if(u)window.__RV3291.push(u);return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rp3291-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_GI: '1,88', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '3', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__RV3291', CPM_FLAGS: rosso ? '__CPM_NO_G3291' : '' } });
  p.on('exit', c => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (c || !A) return fine(null); const scene = [...new Set(A.map(r => r[0]))].map(k => A.filter(r => r[0] === k));
    /* il calcio = primo fotogramma in cui il pallone fa piu' di 0,4 u in pianta */
    fine(scene.map(S => { const i = S.findIndex((r, j) => j > 5 && Math.hypot(r[1] - S[j - 1][1], r[2] - S[j - 1][2]) > 0.4); return i < 0 ? null : { bacino: Math.max(...S.slice(0, i).map(r => r[3])), piede: S[i - 1][4] }; })); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]);
console.log('verde ' + JSON.stringify(v) + ' · rosso ' + JSON.stringify(r)); const g = [], buono = a => a && a.length === 2 && a[0] && a[1];
if (!buono(v) || !buono(r)) g.push('non giudicato'); else {
  if (v[0].bacino > 1.6) g.push('verde, rovesciata troppo alta'); if (v[0].piede > 0.35) g.push('verde, il piede non tocca il pallone'); if (v[1].bacino > 1.15) g.push('verde, al volo il corpo si stacca');
  if (r[0].bacino < 2.5 || r[0].piede < 0.5 || r[1].bacino < 1.3) g.push('il rosso non separa'); }
console.log(g.length ? '❌ rovesciata-piede-3291 ROSSO: ' + g.join(' · ') : '✅ rovesciata-piede-3291: un salto solo e il piede sul pallone'); process.exit(g.length ? 1 : 0);
