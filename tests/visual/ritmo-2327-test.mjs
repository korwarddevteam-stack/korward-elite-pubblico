#!/usr/bin/env node
/* [giro 2327 PO-2554] GUARDIANO: LE BRACCIA DEL TUFFO SI APRONO LUNGO TUTTO IL VOLO. Partita vera filmata a passo fisso (film-1700, 33 ms a fotogramma), semi 41 e 42, ossa del portiere
   avversario lette subito dopo il disegno. Misura: rotazione piu' grande di omero e avambraccio in UN fotogramma, col tuffo fra 0,02 e 1,2 s della clip. Verde <= 47 gradi in tutte e due le
   partite; rosso (__CPM_NO_G2327) >= 50 in almeno una e somma delle due piu' alta di 15 rispetto al verde. Meno di 8 fotogrammi di tuffo = non giudicata = rosso (una ripetizione). ~2 min. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const INIT = `(()=>{const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const R=T.WebGLRenderer;
const W=function(o){const r=new R(o),orig=r.render.bind(r);r.render=(S,C)=>{const x=orig(S,C);try{if(S.isScene&&!r.getRenderTarget()&&window.__CPM_AV1029&&/^hl_/.test(window.__CPM_PHASE()))tick()}catch(e){}return x};return r};W.prototype=R.prototype;Object.assign(W,R);T.WebGLRenderer=W;},2);
window.__R2327=[];function tick(){const T=window.THREE,av=window.__CPM_AV1029().filter(a=>a&&a._isGk&&a.proc).sort((x,y)=>y.root.position.x-x.root.position.x)[0];if(!av||av._gName!=='dive')return;let os=null;(av.visualRoot||av.root).traverseVisible(o=>{if(!os&&o.isSkinnedMesh)os=o.skeleton.bones});if(!os)return;
const q=new T.Quaternion();window.__R2327.push([av._gAct?av._gAct.time:0,performance.now(),...['upperarm_l','upperarm_r','lowerarm_l','lowerarm_r'].map(n=>{os.find(z=>z.name===n).getWorldQuaternion(q);return q.normalize().toArray()})]);}})();`;
const unaVolta = (seme, hl, rosso) => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r2327-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: path.dirname(new URL(import.meta.url).pathname), stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_LEGGI: '__R2327', CPM_SEME: seme, CPM_HL: hl, CPM_OGNI: 40, CPM_MAXF: 2500, CPM_OUT: out, CPM_FLAGS: rosso ? '__CPM_NO_G2327' : '' } });
  p.on('exit', () => { let r = null; try { const F = JSON.parse(fs.readFileSync(out + '/indice.json')).pop().v.__R2327; let m = 0, n = 0;
      for (let i = 1; i < F.length; i++) { const a = F[i - 1], b = F[i]; if (!(b[0] > 0.02 && b[0] < 1.2) || b[1] - a[1] > 60) continue; n++;
        for (let k = 2; k < 6; k++) m = Math.max(m, 114.59 * Math.acos(Math.min(1, Math.abs(a[k].reduce((s, x, j) => s + x * b[k][j], 0))))); }
      if (n >= 8) r = Math.round(m); } catch (e) {} fs.rmSync(out, { recursive: true, force: true }); ok(r); }); });
const scena = async (...a) => (await unaVolta(...a)) ?? await unaVolta(...a);
const S = [[41, 3], [42, 2]], V = await Promise.all(S.map(s => scena(...s, false))), R = await Promise.all(S.map(s => scena(...s, true)));
console.log(`verde: semi 41 e 42 al massimo ${V.join(' e ')} gradi in un fotogramma · rosso: ${R.join(' e ')}`);
const g = V.every(x => x != null) && R.every(x => x != null), ok = g && V.every(x => x <= 47) && Math.max(...R) >= 50 && R[0] + R[1] - V[0] - V[1] >= 15;
console.log(ok ? '✓ ritmo-2327' : '✗ ritmo-2327' + (g ? '' : ': scena non giudicata')); process.exit(ok ? 0 : 1);
