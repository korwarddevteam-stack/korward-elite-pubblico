#!/usr/bin/env node
/* [giro 2724 PO-2951] GUARDIANO: SUL PASSAGGIO DECISIVO IL PORTIERE ASPETTA IL TIRO DEL COMPAGNO IN GUARDIA. Partite vere filmate a passo fisso (film-1700, 33 ms a fotogramma),
   semi 75 (secondo highlight) e 72 (primo), esito riuscito, bacino del portiere avversario letto subito dopo il disegno. Misura: altezza massima del bacino nei 12 fotogrammi prima del
   tuffo (0,4 s). Verde <= 0,90 in tutte e due (ginocchia piegate: 0,80-0,81); rosso (__CPM_NO_G2724) >= 0,95 in almeno una (dritto in piedi: 0,99). Nessun tuffo o meno di 12
   fotogrammi prima = non giudicata = rosso (una ripetizione). ~2 min. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `(()=>{const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const R=T.WebGLRenderer;
const W=function(o){const r=new R(o),orig=r.render.bind(r);r.render=(S,C)=>{const x=orig(S,C);try{if(S.isScene&&!r.getRenderTarget()&&window.__CPM_AV1029&&window.__CPM_PHASE()==='hl_result')tick()}catch(e){}return x};return r};W.prototype=R.prototype;Object.assign(W,R);T.WebGLRenderer=W;},2);
window.__R2724=[];function tick(){const T=window.THREE,av=window.__CPM_AV1029().filter(a=>a&&a._isGk&&a.proc).sort((x,y)=>y.root.position.x-x.root.position.x)[0];if(!av)return;let os=null;(av.visualRoot||av.root).traverseVisible(o=>{if(!os&&o.isSkinnedMesh)os=o.skeleton.bones});if(!os)return;
const v=new T.Vector3();os.find(z=>/pelvis/.test(z.name)).getWorldPosition(v);window.__R2724.push([av._gName||'',+v.y.toFixed(3),performance.now()]);}})();`;
const unaVolta = (seme, hl, rosso) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r2724-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: path.dirname(new URL(import.meta.url).pathname), stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__R2724', CPM_SEME: seme, CPM_HL: hl, CPM_ESITO: 'success', CPM_OGNI: 40, CPM_MAXF: 2500, CPM_OUT: out, CPM_FLAGS: rosso ? '__CPM_NO_G2724' : '' } });
  p.on('exit', () => { let r = null; try { let F = JSON.parse(fs.readFileSync(out + '/indice.json')).pop().v.__R2724; /* solo l'ultimo highlight: gli altri stanno prima di un buco di tempo */
      for (let i = F.length - 1; i > 0; i--) if (F[i][2] - F[i - 1][2] > 1000) { F = F.slice(i); break; }
      const t = F.findIndex(f => f[0] === 'dive'); if (t >= 12) r = Math.max(...F.slice(t - 12, t).map(f => f[1])); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(r); }); });
const scena = async (...a) => (await unaVolta(...a)) ?? await unaVolta(...a);
const S = [[75, 2], [72, 1]], V = await Promise.all(S.map(s => scena(...s, false))), R = await Promise.all(S.map(s => scena(...s, true)));
console.log(`altezza massima del bacino prima del tuffo — verde: ${V.join(' e ')} · rosso: ${R.join(' e ')}`);
const g = V.every(x => x != null) && R.every(x => x != null), ok = g && V.every(x => x <= 0.90) && Math.max(...R) >= 0.95;
console.log(ok ? '✓ guardia-compagno-2724' : '✗ guardia-compagno-2724' + (g ? '' : ': scena non giudicata')); process.exit(ok ? 0 : 1);
