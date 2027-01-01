#!/usr/bin/env node
/* [giro 2725 PO-2952] GUARDIANO: CHI CORRE GIRA INTORNO AL PORTIERE A TERRA. Tiri sbagliati forzati (film-1700, gi17, gi43, gi16, gi62, un minuto): distanza in pianta fra il bacino
   del portiere avversario e quello del corpo piu' vicino, ossa lette subito dopo il disegno, in hl_result.
   [giro 3304 PO-3531] Le partite vere dei semi 79 e 80 non mostravano piu' il caso (rosso cieco): ora il banco lo provoca (__CPM_OST2725, uguale nei bracci): appena il portiere e' a terra il
   corpo libero piu' vicino gli corre addosso in linea retta. Cosi' si e' visto che chi stava facendo pressing gli passava ancora dentro (gi62).
   Verde: in nessuna piu' di 2 fotogrammi sotto 0,75 u. Rosso (__CPM_NO_G2725): almeno 5 in gi62 (misurati 15, verde 0; dal giro 3699, prima gi16, che ora passa a 0,63-0,76 u). Rosso (__CPM_NO_G3304): almeno 5 in gi62 (misurati 9).
   [giro 3365 PO-3592] Rosso (__CPM_NO_G3365): almeno 5 in gi62 e gi3 (misurati 7-8, verde 0), il difensore che esce palla al piede.
   [giro 3700 PO-3927] Rosso (__CPM_NO_G3700): almeno 4 in gi62 su quattro partenze vicine (verde 0), il difensore che va sul pallone che rotola.
   [giro 4040 PO-4267] Il braccio «pallone che rotola» copre anche chi devia il tiro accanto al portiere in tuffo (__CPM_NO_G4040G: 4-19 fotogrammi in meta' delle corse a pagina lenta, percio' non e' un braccio rosso a se').
   Meno di 20 fotogrammi con un corpo entro 3 u = non giudicata = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `window.__CPM_OST2725=1;(()=>{const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const R=T.WebGLRenderer;
const W=function(o){const r=new R(o),orig=r.render.bind(r);r.render=(S,C)=>{const x=orig(S,C);try{if(S.isScene&&!r.getRenderTarget()&&window.__CPM_AV1029&&window.__CPM_PHASE()==='hl_result')tick(C)}catch(e){window.__VE=''+e}return x};return r};W.prototype=R.prototype;Object.assign(W,R);T.WebGLRenderer=W;},2);
window.__VC=[];const bon=new WeakMap();function pel(a){let o=bon.get(a);if(!o||!o.vis.visible){let sk=null;(a.visualRoot||a.root).traverseVisible(z=>{if(!sk&&z.isSkinnedMesh)sk=z});if(!sk)return null;o={vis:sk,p:sk.skeleton.bones.find(z=>/pelvis/.test(z.name))};bon.set(a,o)}return o.p}
function tick(C){const T=window.THREE,L=window.__CPM_AV1029().filter(a=>a&&a.proc),g=L.filter(a=>a._isGk).sort((x,y)=>y.root.position.x-x.root.position.x)[0];if(!g)return;const v=new T.Vector3(),q=pel(g);if(!q)return;q.getWorldPosition(v);const G=v.clone();
let b=[];for(const a of L){if(a===g)continue;const p=pel(a);if(!p)continue;p.getWorldPosition(v);const d=Math.hypot(v.x-G.x,v.z-G.z);if(d<3)b.push([+d.toFixed(2),L.indexOf(a),a._gName||'-',a._team||'',+(a._spS||0).toFixed(1),+v.x.toFixed(2),+v.z.toFixed(2)])}b.sort((x,y)=>x[0]-y[0]);const n=G.clone().project(C);
window.__VC.push([(window.__CPM_CURSIT()||{}).gi,g._gName||'-',g._gAct?+g._gAct.time.toFixed(2):0,+G.x.toFixed(2),+G.y.toFixed(2),+G.z.toFixed(2),b.slice(0,2),Math.abs(n.x)<1&&Math.abs(n.y)<1&&n.z<1?1:0]);}})();`;
const braccio = (gi, flag) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r2725-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__VC', CPM_SEME: '42', CPM_GI: gi.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
    ok(gi.map(g => { const D = A.filter(q => q[0] === g && q[6].length).map(q => q[6][0][0]); return { gi: g, letti: D.length, n: D.filter(d => d < 0.75).length, min: D.length ? Math.min(...D) : null }; })); }); });
/* [giro 4000 · controlli rossi] una scena non giudicata (meno di 20 fotogrammi: sul runner con quattro film insieme il rosso 3700 ne aveva 0 su 0) si rifa' UNA volta, poi e' rossa */
const braccio1 = braccio, braccio2 = async (gi, flag) => { const r = await braccio1(gi, flag); return r.some(q => q.letti < 20 && q.gi !== 97) ? braccio1(gi, flag) : r; };
/* la stessa fila in tutti i bracci: la messa in scena dipende da quelle prima; gi97 fa solo da passaggio (a volte il portiere resta in piedi) */
const FILA = [17, 43, 97, 16, 62], [V, R25, R04] = await Promise.all(['', '__CPM_NO_G2725', '__CPM_NO_G3304'].map(f => braccio2(FILA, f)));
let ok = true; const dico = (nome, q, va) => { const p = q.letti >= 20 && va(q.n); ok = ok && p; console.log(`${p ? '✅' : '❌'} ${nome} gi${q.gi}: ${q.letti < 20 ? 'non giudicata, ' : ''}${q.n} fotogrammi con un corpo dentro il portiere su ${q.letti} (minimo ${q.min} u)`); };
for (const q of V) if (q.gi !== 97) dico('verde', q, n => n <= 2); dico('rosso 2725', R25[4], n => n >= 5); dico('rosso 3304', R04[4], n => n >= 5);
/* [giro 3699] chi esce palla al piede col portiere davanti: lo mette in scena il gancio __CPM_K3365, uguale nei due bracci (da solo il caso non capita piu') */
/* [giro 3700 PO-3927] chi va a prendere il pallone che rotola: partenza provocata da __CPM_K3700 (nelle scene naturali 1 volta su 5) */
const [V65, R65, V70, R70] = await Promise.all([...['', ',__CPM_NO_G3365'].map(f => braccio2([62, 3], '__CPM_OST2725=0,__CPM_K3365' + f)), ...['', ',__CPM_NO_G3700'].map(f => braccio2([62, 62, 62, 62], '__CPM_OST2725=0,__CPM_K3700' + f))]);
dico('verde pallone che rotola', V70[0], n => n === 0); dico('rosso 3700', R70[0], n => n >= 4);
for (const q of V65) dico('verde palla al piede', q, n => n <= 2); for (const q of R65) dico('rosso 3365', q, n => n >= 5);
console.log(ok ? '✅ intorno-portiere-2725' : '❌ intorno-portiere-2725'); process.exit(ok ? 0 : 1);
