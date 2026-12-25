#!/usr/bin/env node
/* [giro 2725 PO-2952] GUARDIANO: CHI CORRE GIRA INTORNO AL PORTIERE A TERRA. Partita vera filmata a passo fisso (film-1700, 33 ms a fotogramma), semi 79 e 80,
   secondo highlight, esito fallito: distanza in pianta fra il bacino del portiere avversario e quello del corpo piu' vicino, ossa lette subito dopo il disegno, in hl_result.
   Verde: in nessuna delle due piu' di 2 fotogrammi sotto 0,75 u. Rosso (__CPM_NO_G2725): almeno 8 nel seme 79 (misurati 19-27, minimo 0,15 u). Meno di 100 fotogrammi letti o
   nessuno entro 3 u = non giudicata = rosso (una ripetizione). ~3 min. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `(()=>{const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const R=T.WebGLRenderer;
const W=function(o){const r=new R(o),orig=r.render.bind(r);r.render=(S,C)=>{const x=orig(S,C);try{if(S.isScene&&!r.getRenderTarget()&&window.__CPM_AV1029&&window.__CPM_PHASE()==='hl_result')tick(C)}catch(e){window.__VE=''+e}return x};return r};W.prototype=R.prototype;Object.assign(W,R);T.WebGLRenderer=W;},2);
window.__VC=[];const bon=new WeakMap();function pel(a){let o=bon.get(a);if(!o||!o.vis.visible){let sk=null;(a.visualRoot||a.root).traverseVisible(z=>{if(!sk&&z.isSkinnedMesh)sk=z});if(!sk)return null;o={vis:sk,p:sk.skeleton.bones.find(z=>/pelvis/.test(z.name))};bon.set(a,o)}return o.p}
function tick(C){const T=window.THREE,L=window.__CPM_AV1029().filter(a=>a&&a.proc),g=L.filter(a=>a._isGk).sort((x,y)=>y.root.position.x-x.root.position.x)[0];if(!g)return;const v=new T.Vector3(),q=pel(g);if(!q)return;q.getWorldPosition(v);const G=v.clone();
let b=[];for(const a of L){if(a===g)continue;const p=pel(a);if(!p)continue;p.getWorldPosition(v);const d=Math.hypot(v.x-G.x,v.z-G.z);if(d<3)b.push([+d.toFixed(2),L.indexOf(a),a._gName||'-',a._team||'',+(a._spS||0).toFixed(1),+v.x.toFixed(2),+v.z.toFixed(2)])}b.sort((x,y)=>x[0]-y[0]);const n=G.clone().project(C);
window.__VC.push([Math.round(performance.now()),g._gName||'-',g._gAct?+g._gAct.time.toFixed(2):0,+G.x.toFixed(2),+G.y.toFixed(2),+G.z.toFixed(2),b.slice(0,2),Math.abs(n.x)<1&&Math.abs(n.y)<1&&n.z<1?1:0]);}})();`;
const unaVolta = (seme, rosso) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r2725-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: path.dirname(new URL(import.meta.url).pathname), stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__VC', CPM_SEME: seme, CPM_HL: 2, CPM_ESITO: 'fail', CPM_OGNI: 60, CPM_MAXF: 3000, CPM_OUT: out, CPM_FLAGS: rosso ? '__CPM_NO_G2725' : '' } });
  p.on('exit', () => { let r = null; try { const F = JSON.parse(fs.readFileSync(out + '/indice.json')).pop().v.__VC, D = F.filter(f => f[6].length).map(f => f[6][0][0]);
      if (F.length >= 100 && D.length) r = { n: D.filter(d => d < 0.75).length, min: Math.min(...D) }; } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(r); }); });
const scena = async (...a) => (await unaVolta(...a)) ?? await unaVolta(...a);
const [V79, V80] = await Promise.all([scena(79, false), scena(80, false)]), R = await scena(79, true);
const d = x => x ? `${x.n} (minimo ${x.min} u)` : 'non letta';
console.log(`fotogrammi con un corpo dentro il portiere — verde: ${d(V79)} e ${d(V80)} · rosso: ${d(R)}`);
const g = V79 && V80 && R, ok = g && V79.n <= 2 && V80.n <= 2 && R.n >= 8;
console.log(ok ? '✓ intorno-portiere-2725' : '✗ intorno-portiere-2725' + (g ? '' : ': scena non giudicata')); process.exit(ok ? 0 : 1);
