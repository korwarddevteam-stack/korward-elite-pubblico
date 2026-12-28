#!/usr/bin/env node
/* [giro 3296 · PO-3523] IL COLPO DI TESTA HA LA FRUSTATA. Partite vere, corpi accesi, 384x758: seme 458 sesta azione e seme 456 terza azione. Misurato prima, sulle ossa disegnate: al colpo il busto
   era all'indietro e ci restava, le mani tese davanti alla testa, le gambe diritte. Per ogni azione, nel verso in cui guarda l'eroe (dal bacino): `arco` = testa dietro il bacino prima del colpo; `scatto` =
   quanto la testa va avanti dall'arco a 0,2 s dopo il colpo; `mani` = quanto le mani stanno davanti alla testa 0,1-0,2 s dopo; `gambe` = quanto i piedi stanno dietro il bacino in volo. Il colpo e' il fotogramma
   col pallone piu' vicino alla testa. Rosso: __CPM_NO_G3296. Quattro filmati, due alla volta, ~2,5 min. CPM_CASI=0|1 per una sola azione.
   Soglie messe a meta' fra i due bracci misurati: scatto 0,42 contro 0,21 · mani -0,07 contro 0,32 · gambe 0,49 contro 0,05. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__RV3296=[];let sc=0,era=false,t0=0;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const ris=window.__CPM_PHASE()==='hl_result';if(ris&&!era){sc++;t0=performance.now();}era=ris;const t=(performance.now()-t0)/1000;if(!ris||t>2.4||window.__RV3296.length>4000)return x;
const g=window.__CPM_G96();if(!g||!g.hw||!g.bw)return x;const P=v=>v.x!=null?[v.x,v.z]:[v[0],v[v.length-1]],H=P(g.hw),B=P(g.bw);let best=9,o1=null;
s.traverseVisible(o=>{if(!o.isSkinnedMesh||!o.skeleton)return;const q=o.userData.__g3296||(o.userData.__g3296=['pelvis','head','thigh_l','thigh_r','hand_l','hand_r','foot_l','foot_r'].map(n=>o.skeleton.bones.find(b=>b.name===n)));if(q.some(b=>!b))return;const v=q.map(b=>{const e=b.matrixWorld.elements;return[+e[12].toFixed(3),+e[14].toFixed(3),+e[13].toFixed(3)]}),d=Math.hypot(v[0][0]-H[0],v[0][1]-H[1]);if(d<best){best=d;o1=v}});
let e='';try{const q=window.__CPM_TIMELINE().filter(o=>JSON.stringify(o).includes('ActionResolved'));e=JSON.stringify(q[q.length-1]||'').slice(0,320)}catch(_){}
if(o1)window.__RV3296.push([sc,+t.toFixed(3),+B[0].toFixed(3),+B[1].toFixed(3),o1,g.bw.y!=null?+g.bw.y.toFixed(3):+(g.bw[1]).toFixed(3),/"hlType":"header"/.test(e)?1:0]);return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const CASI = [['458', '6'], ['456', '3']].filter((_, i) => process.env.CPM_CASI == null || String(i) === process.env.CPM_CASI);
const gira = (c, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ft3296-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: c[0], CPM_HL: c[1], CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__RV3296', CPM_FLAGS: rosso ? '__CPM_NO_G3296' : '' } });
  p.on('exit', k => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); if (k || !A) return fine(null);
    const D = A.filter(r => r[6]), u = D.length ? D[D.length - 1][0] : -1, F = D.filter(r => r[0] === u); if (F.length < 25) return fine(null);
    const M = F.map(r => { const [b, te, cl, cr, ml, mr, pl, pr] = r[4], rx = cr[0] - cl[0], rz = cr[1] - cl[1], l = Math.hypot(rx, rz) || 1, fx = rz / l, fz = -rx / l;/* avanti = su x destra */
      const av = (p, q) => (p[0] - q[0]) * fx + (p[1] - q[1]) * fz; return { t: r[1], d: Math.hypot(r[2] - te[0], r[3] - te[1], r[5] - te[2]), testa: av(te, b), mani: (av(ml, te) + av(mr, te)) / 2, piedi: (av(pl, b) + av(pr, b)) / 2 }; });
    const i = M.reduce((m, x, j) => x.d < M[m].d ? j : m, 0), tc = M[i].t, fra = (a, z) => M.filter(x => x.t >= tc + a && x.t <= tc + z); if (M[i].d > 1 || fra(-0.35, 0).length < 4 || fra(0.1, 0.2).length < 2) return fine(null);
    const arco = Math.min(...fra(-0.35, 0).map(x => x.testa));
    fine({ colpo: tc, vicino: +M[i].d.toFixed(2), arco: +(-arco).toFixed(2), scatto: +(Math.max(...fra(0, 0.2).map(x => x.testa)) - arco).toFixed(2), mani: +Math.max(...fra(0.1, 0.2).map(x => x.mani)).toFixed(2), gambe: +Math.max(...fra(-0.35, 0.1).map(x => -x.piedi)).toFixed(2) }); }); });
const buono = m => m.scatto >= 0.32 && m.mani <= 0.2 && m.gambe >= 0.4, g = [];
for (const c of CASI) { const [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]); console.log(`seme ${c[0]} azione ${c[1]}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push('seme ' + c[0] + ' non giudicato'); else { if (!buono(v)) g.push('seme ' + c[0] + ': colpo di testa rigido'); if (buono(r)) g.push('seme ' + c[0] + ': il rosso non separa'); } }
console.log(g.length ? '❌ frustata-testa-3296 ROSSO: ' + g.join(' · ') : '✅ frustata-testa-3296: arco, scatto e braccia che si aprono'); process.exit(g.length ? 1 : 0);
