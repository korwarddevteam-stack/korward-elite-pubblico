#!/usr/bin/env node
/* GUARDIANO giro 1232 (PO-1459, «portiere che a volte parte in ritardo col tuffo»): sul gol, se il portiere sta sulla linea del pallone
   e il tuffo parte troppo tardi per spostarlo, il pallone non gli passa attraverso il corpo ma a lato (src/12, decisione del giro 702).
   Il caso dipende dai fotogrammi al secondo, quindi si PROVOCA: __CPM_PROV1232 mette il portiere a 0,15 u dalla linea del pallone e il suo tuffo non lo sposta di lato.
   [giro 3304] Prima era la partita vera del seme 2 (dieci minuti): dopo le novita' il gol della scena 1 non c'era piu' («non giudicato» a ogni treno). Ora tre gol di testa
   su cross forzati (film-1700.mjs, gi47, gi106, gi108, passo fisso, circa un minuto). Misura: distanza di lato fra pallone e bacino visibile nel fotogramma in cui il pallone passa
   il piano del bacino. Mezzo busto (0,3) piu' pallone (0,2) fanno 0,5 u: sotto, gli passa nel corpo.
   VERDE: almeno 0,8 u su tutti e tre (misurato 0,94 · 1,08 · 0,98, due corse). ROSSO (__CPM_NO_G1232P): sotto 0,5 su tutti e tre (misurato 0,39 · 0,15 · 0,13).
   Il caso del portiere accanto al palo (giro 1447) in queste scene non capita: non e' piu' coperto qui. Decisione del giro 702 non presa o pallone mai sul piano = NON GIUDICATO = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const SCENE = [47, 106, 108];
const INIT = `window.__CPM_PROV1232=1;window.__K=[];(()=>{const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const R=T.WebGLRenderer;
const W=function(o){const r=new R(o),orig=r.render.bind(r);r.render=(S,C)=>{const x=orig(S,C);try{if(S.isScene&&!r.getRenderTarget()&&window.__CPM_AV1029)tick(S)}catch(e){}return x};return r};W.prototype=R.prototype;Object.assign(W,R);T.WebGLRenderer=W;},2);
let pf='',pb=null;function tick(S){const p=window.__CPM_PHASE();if(p==='hl_result'&&pf!=='hl_result'){pb=null;window.__K.push({gi:(window.__CPM_CURSIT()||{}).gi,lato:null,quota:null,deciso:0})}pf=p;if(p!=='hl_result')return;
const q=window.__K[window.__K.length-1];for(const w of window.__CPM_G702||[])if(w.t==='driver')q.deciso=1;window.__CPM_G702=[];
const g=window.__CPM_AV1029().filter(a=>a&&a.proc&&a._isGk).sort((x,y)=>y.root.position.x-x.root.position.x)[0],b=window.__CPM_BALL&&window.__CPM_BALL();if(!g||!b)return;const T=window.THREE;
let os=null;(g.visualRoot||g.root).traverseVisible(o=>{if(!os&&o.isSkinnedMesh)os=o.skeleton.bones});if(!os)return;const P=os.find(o=>/pelvis/.test(o.name)).getWorldPosition(new T.Vector3()),c={x:b.x-50,z:(b.y-50)*0.68};
if(pb&&q.lato==null&&pb.x<P.x&&c.x>=P.x){q.lato=+Math.abs(c.z-P.z).toFixed(2);q.quota=b.worldY}pb=c}})();`;
const braccio = flag => new Promise(ok => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'p1232-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, CPM_OUT: d, CPM_INIT: INIT, CPM_ARRAY: '__K', CPM_SEME: '42', CPM_GI: SCENE.join(','), CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '3.5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(d + '/array.json')); } catch (e) {} fs.rmSync(d, { recursive: true, force: true }); ok(SCENE.map(g => A.find(q => q.gi === g) || { gi: g })); }); });
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G1232P')]);
const buona = q => q.deciso && q.lato != null; let ok = true;
for (const [nome, L, va] of [['verde', V, q => q.lato >= 0.8], ['rosso', R, q => q.lato < 0.5]]) for (const q of L) { const p = buona(q) && va(q); ok = ok && p;
  console.log(`${p ? '✅' : '❌'} ${nome} gi${q.gi}: ${buona(q) ? `pallone a ${q.lato} u di lato dal bacino visibile, quota ${q.quota}` : 'non giudicato'}`); }
console.log(ok ? '✅ portiere-1232 verde (e il rosso si vede)' : '❌ portiere-1232 rosso');
process.exit(ok ? 0 : 1);
