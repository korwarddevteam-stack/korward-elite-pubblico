#!/usr/bin/env node
// [giro 3262 PO-3489] DOPO IL LANCIO LA GAMBA CHE CALCIA SI FERMA ALL'ANCA. Partita vera a passo fisso (film-1700.mjs), seme 431, secondo highlight («Lancio smarcante»), corpi accesi.
// Misura: a ogni disegno dell'esito, quota del piede piu' alto del corpo dell'eroe e quota della sua testa. Misurato prima: piede 1,93 e testa 1,75 (piede sopra la testa); ora 1,41.
// Verde: nel primo secondo e mezzo il piede non passa 1,55 e il gesto c'e' ancora (almeno 1,0). Rosso (__CPM_NO_G3262): almeno 1,75. Meno di 10 misure = «non giudicato» = rosso.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const INIT = `(()=>{window.__P3262=[];let pf='',t0=0,n=0;const p=()=>{const T=window.THREE;if(!(T&&T.WebGLRenderer&&T.SkinnedMesh))return setTimeout(p,5);
const O=T.WebGLRenderer;T.WebGLRenderer=function(a){const r=new O(a),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);try{
 if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const ph=window.__CPM_PHASE();if(ph!==pf){if(ph==='hl_result'){t0=performance.now();n++;}pf=ph;}
 if(ph!=='hl_result')return x;const t=(performance.now()-t0)/1000;if(t>1.5)return x;const h=window.__CPM_G96().hw;if(!h)return x;const X=h.x!=null?h.x:h[0],Z=h.z!=null?h.z:h[2]!=null?h[2]:h[1];let d0=1.2,q=null;const v=new T.Vector3();
 s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const B=o.skeleton.bones,H=B.find(b=>/^(mixamorig:?)?head$/i.test(b.name));if(!H)return;v.setFromMatrixPosition(H.matrixWorld);const d=Math.hypot(v.x-X,v.z-Z);if(d<d0){d0=d;const y=v.y;q=[n,+t.toFixed(3),+Math.max(...B.filter(b=>/foot|ball|toe/i.test(b.name)).map(b=>v.setFromMatrixPosition(b.matrixWorld).y)).toFixed(2),+y.toFixed(2)];}});if(q)window.__P3262.push(q);}catch(e){}return x;};return r;};T.WebGLRenderer.prototype=O.prototype;};p();})();`;
const gira = rosso => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'gl3262-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_INIT: INIT, CPM_OUT: d, CPM_SEME: '431', CPM_HL: '2', CPM_POLITICA: 'last', CPM_OGNI: '9999', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__P3262', CPM_FLAGS: '__CPM_CONTA2178=1' + (rosso ? ',__CPM_NO_G3262' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')) || []; } catch (e) {} fs.rmSync(d, { recursive: true, force: true });
    const k = A.length ? A[A.length - 1][0] : null, G = A.filter(r => r[0] === k); ok({ n: G.length, piede: G.length ? Math.max(...G.map(r => r[2])) : null, testa: G.length ? Math.max(...G.map(r => r[3])) : null }); }); });
const [V, R] = await Promise.all([gira(0), gira(1)]), okV = V.n >= 10 && V.piede >= 1 && V.piede <= 1.55, okR = R.n >= 10 && R.piede >= 1.75;
console.log(`${okV ? '✓' : '✗'} verde ${JSON.stringify(V)}\n${okR ? '✓' : '✗'} rosso ${JSON.stringify(R)}\n${okV && okR ? '✅ gamba-lancio-3262 verde' : '❌ gamba-lancio-3262 ROSSO'}`); process.exit(okV && okR ? 0 : 1);
