#!/usr/bin/env node
/* [giro 3292 · PO-3519] COLPO DI TESTA E GIOCATE AL VOLO: IL PALLONE ARRIVA DALL'ALTO. Banco gi6 «Stacco di testa» az.0, gi42 «Tiro a giro» az.2, gi16 «Cross teso» az.0, tutti falliti, corpi accesi, 384x758.
   Legge il pallone e la testa DISEGNATI in scelta e risultato. Misurato prima (partita seme 448 hl 4): pallone dentro la testa per tutta la scelta (0,03-0,3 u, invisibile) e in equilibrio sulla fronte 0,6 s prima del colpo.
   Verde: in scelta pallone oltre 3 u dalla testa; colpo di testa: sulla fronte (<= 0,4 u) per meno di 0,25 s e la tocca (<= 0,4); nessun passo oltre 2,6 u a fotogramma, scelta compresa. Rosso (__CPM_NO_G3292): in scelta entro 1,2 u. Due bracci insieme, ~2 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__RV3292=[];let sc=0,era=false,t0=0;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const f=window.__CPM_PHASE(),ris=f==='hl_result';if(ris&&!era){sc++;t0=performance.now();}era=ris;if((!ris&&f!=='hl_choose')||window.__RV3292.length>4000)return x;
const g=window.__CPM_G96();if(!g||!g.hw||!g.bw)return x;const P=v=>v.x!=null?[v.x,v.y,v.z]:v.length>2?v:[v[0],0,v[1]],H=P(g.hw),B=P(g.bw);let m=1.5,u=null;
s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const h=o.userData.r3292||(o.userData.r3292=o.skeleton.bones.find(b=>/^(mixamorig:?)?head$/i.test(b.name)));if(!h)return;const V=new T.Vector3().setFromMatrixPosition(h.matrixWorld),d=Math.hypot(V.x-H[0],V.z-H[2]);if(d<m){m=d;u=V;}});
if(u)window.__RV3292.push([ris?sc:sc+1,ris?1:0,+((performance.now()-t0)/1000).toFixed(3),+B[0].toFixed(2),+B[1].toFixed(2),+B[2].toFixed(2),+u.distanceTo(new T.Vector3(B[0],B[1],B[2])).toFixed(2)]);return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const gira = (gi, az, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pt3292-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_GI: gi, CPM_AZ: az, CPM_ESITO: 'fail', CPM_SEC: '3', CPM_ATTESA: '90', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_ARRAY: '__RV3292', CPM_FLAGS: rosso ? '__CPM_NO_G3292' : '' } });
  p.on('exit', c => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (c || !A) return fine(null); const s = A.filter(r => !r[1]), e = A.filter(r => r[1] && r[2] < 1.2); if (!s.length || e.length < 15) return fine(null);
    const S = A.slice(-1e4).filter(r => r[1] ? r[2] < 1.2 : s.slice(-30).includes(r)), passo = Math.max(...S.slice(1).map((r, i) => Math.hypot(r[3] - S[i][3], r[4] - S[i][4], r[5] - S[i][5]))), fronte = e.filter(r => r[6] <= 0.4);
    fine({ scelta: Math.min(...s.slice(-5).map(r => r[6])), passo: +passo.toFixed(2), tocca: Math.min(...e.map(r => r[6])), fermo: fronte.length ? +(fronte[fronte.length - 1][2] - fronte[0][2]).toFixed(2) : 0 }); }); });
const [t, r] = await Promise.all([gira('6', '0', 0), gira('6', '0', 1)]), [a, c] = await Promise.all([gira('42', '2', 0), gira('16', '0', 0)]);
console.log('testa ' + JSON.stringify(t) + ' · tiro ' + JSON.stringify(a) + ' · cross ' + JSON.stringify(c) + ' · rosso ' + JSON.stringify(r)); const g = [];
if (!t || !a || !c || !r) g.push('non giudicato'); else {
  for (const [n, q] of [['testa', t], ['tiro', a], ['cross', c]]) { if (q.scelta < 3) g.push('verde, ' + n + ': in scelta il pallone sta addosso'); if (q.passo > 2.6) g.push('verde, ' + n + ': il pallone scatta'); }
  if (t.tocca > 0.4) g.push('verde, la fronte non tocca il pallone'); if (t.fermo > 0.25) g.push('verde, il pallone resta sulla fronte');
  if (r.scelta > 1.2) g.push('il rosso non separa'); }
console.log(g.length ? '❌ pallone-testa-3292 ROSSO: ' + g.join(' · ') : '✅ pallone-testa-3292: il pallone arriva dall\'alto e la fronte lo colpisce'); process.exit(g.length ? 1 : 0);
