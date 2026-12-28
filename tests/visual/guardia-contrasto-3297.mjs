#!/usr/bin/env node
/* [giro 3297 · PO-3524] PRIMA DEL CONTRASTO L'EROE SI ABBASSA IN GUARDIA. Partita vera, seme 459 hl 1 «Anticipa sul primo controllo» perso (e, con CPM_CASI=1, seme 458 hl 3 «Raddoppio»), corpi accesi, 384x758.
   Legge il bacino del corpo DISEGNATO dell'eroe (quota sul prato) fra 0,1 e 0,35 s dopo la scelta. Misurato: prima restava dritto (0,98) fino a 0,3-0,45 s e si apriva di colpo; ora 0,89-0,93.
   Verde: mediana <= 0,94 e bacino basso anche al contatto (<= 0,9 fra 0,55 e 0,75 s). Rosso (__CPM_NO_G3297): mediana >= 0,96. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__RV3297=[];let sc=0,pf='',t0=0;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const ph=window.__CPM_PHASE();if(ph!==pf){if(ph==='hl_intro')sc++;if(ph==='hl_result')t0=performance.now();pf=ph;}
if(ph!=='hl_result')return x;const t=(performance.now()-t0)/1000;if(t>1)return x;const g=window.__CPM_G96();if(!g||!g.hw)return x;const v=g.hw,H=v.x!=null?[v.x,v.z]:[v[0],v[v.length-1]];let y=null,m=1.5;
s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const b=o.userData.r3297||(o.userData.r3297=o.skeleton.bones.find(q=>q.name==='pelvis'));if(!b)return;const e=b.matrixWorld.elements,d=Math.hypot(e[12]-H[0],e[14]-H[1]);if(d<m){m=d;y=e[13];}});
if(y!=null)window.__RV3297.push([sc,+t.toFixed(3),+y.toFixed(3)]);return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const med = a => a.length ? [...a].sort((x, y) => x - y)[a.length >> 1] : null;
const gira = (seme, hl, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gc3297-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: seme, CPM_HL: hl, CPM_POLITICA: '', CPM_OGNI: '9999', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__RV3297', CPM_FLAGS: rosso ? '__CPM_NO_G3297=1' : '' } });
  p.on('exit', () => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')).filter(r => r[0] === +hl); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (!A) return fine(null); const f = (a, b) => A.filter(r => r[1] >= a && r[1] <= b).map(r => r[2]), g = f(0.1, 0.35), c = f(0.55, 0.75);
    fine(g.length < 3 || c.length < 3 ? null : { guardia: med(g), contatto: med(c) }); }); });
const g = [];
for (const [s, h] of process.env.CPM_CASI === '1' ? [['458', '3']] : [['459', '1']]) { const [v, r] = await Promise.all([gira(s, h, 0), gira(s, h, 1)]);
  console.log('seme ' + s + ' hl ' + h + ': verde ' + JSON.stringify(v) + ' · rosso ' + JSON.stringify(r));
  if (!v || !r) { g.push('non giudicato'); continue; }
  if (v.guardia > 0.94) g.push("verde, l'eroe resta dritto: " + v.guardia); if (v.contatto > 0.9) g.push('verde, contatto troppo alto: ' + v.contatto);
  if (r.guardia < 0.96) g.push('il rosso non separa: ' + r.guardia); }
console.log(g.length ? '❌ guardia-contrasto-3297 ROSSO: ' + g.join(' · ') : "✅ guardia-contrasto-3297: l'eroe si abbassa prima del contrasto"); process.exit(g.length ? 1 : 0);
