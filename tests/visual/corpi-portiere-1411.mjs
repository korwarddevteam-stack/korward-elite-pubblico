#!/usr/bin/env node
/* [giro 1411 PO-1638] GUARDIANO: nell'esito eroe e portiere non finiscono uno dentro l'altro.
   Misurato prima (corpi accesi, gi0 «1 contro 1» parato): dopo il tiro l'eroe continuava la corsa e si fermava a 0,62 u dal portiere
   (soglia generale del giro 96a D5), coi due corpi compenetrati per tutta la presa.
   [giro 3365 PO-3592] Da solo l'eroe non ci arriva piu' (nel rosso restava a 2,3-5,7 u: rosso cieco): lo porta li' il banco (__CPM_OST1411, uguale nei due
   bracci). Due tiri sbagliati forzati (film-1700), un minuto. Misura: radici DISEGNATE di eroe e portiere avversario dopo il disegno, distanza in pianta in hl_result.
   VERDE, su ogni scena: mai piu' di 2 fotogrammi sotto 1,0 u. ROSSO window.__CPM_NO_G1411: in ogni scena almeno 8 fotogrammi sotto 0,8 u.
   Meno di 20 fotogrammi entro 3 u = non giudicata = rosso. */
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const FILA = (process.env.CPM_GI || '0,43').split(',').map(Number);
const INIT = `window.__CPM_OST1411=1;window.__V11=[];(()=>{const iv=setInterval(()=>{const T=window.THREE;if(!T||!T.WebGLRenderer)return;clearInterval(iv);const R=T.WebGLRenderer;
const W=function(o){const r=new R(o),orig=r.render.bind(r);r.render=(S,C)=>{const x=orig(S,C);try{if(S.isScene&&!r.getRenderTarget()&&window.__CPM_AV1029&&window.__CPM_PHASE()==='hl_result'){const P=window.__CPM_GLBPOSE675(),A=window.__CPM_AV1029(),g=A[P.gk.i],e=A[P.eroe.i];
window.__V11.push([(window.__CPM_CURSIT()||{}).gi,+Math.hypot(g.root.position.x-e.root.position.x,g.root.position.z-e.root.position.z).toFixed(2),g._gName||'-']);}}catch(q){}return x};return r};W.prototype=R.prototype;T.WebGLRenderer=W;},2)})();`;
const braccio = flag => new Promise(ok => { const out = fs.mkdtempSync(path.join(os.tmpdir(), 'r1411-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_ARRAY: '__V11', CPM_SEME: '42', CPM_GI: FILA.join(','), CPM_AZ: '0', CPM_ESITO: 'fail', CPM_SEC: '4', CPM_OGNI: '0', CPM_W: '384', CPM_H: '600', CPM_DSF: '0.4', CPM_OUT: out, CPM_FLAGS: flag } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(out + '/array.json')); } catch (e) {} fs.rmSync(out, { recursive: true, force: true });
    ok(FILA.map(gi => { const D = A.filter(q => q[0] === gi).map(q => q[1]); return { gi, vicini: D.filter(d => d < 3).length, min: D.length ? Math.min(...D) : null, s10: D.filter(d => d < 1).length, s08: D.filter(d => d < 0.8).length }; })); }); });
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G1411')]); let ok = true;
const dico = (nome, q, p) => { p = p && q.vicini >= 20; ok = ok && p; console.log(`${p ? '✅' : '❌'} ${nome} gi${q.gi}: ${q.vicini < 20 ? 'non giudicata, ' : ''}minimo ${q.min} u · ${q.s10} fotogrammi sotto 1,0 u · ${q.s08} sotto 0,8 u · ${q.vicini} entro 3 u`); };
for (const q of V) dico('verde', q, q.s10 <= 2); for (const q of R) dico('rosso', q, q.s08 >= 8);
console.log(ok ? '✅ corpi-portiere-1411' : '❌ corpi-portiere-1411'); process.exit(ok ? 0 : 1);
