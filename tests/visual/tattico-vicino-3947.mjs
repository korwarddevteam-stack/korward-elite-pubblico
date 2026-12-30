#!/usr/bin/env node
/* [giro 3947 · PO-4174] FALLO TATTICO RIUSCITO: SI VEDE COME GLI ALTRI FALLI. Banco a passo fisso, situazione 131 («Fallo intelligente in zona», riuscita). Misura: distanza media camera-eroe da 0,5 a 1,8 s
   dell'esito; secondi in cui l'eroe copre chi e' a terra (sulla linea camera-corpo a meno di 0,7 u) da 0,5 a 3 s; secondi in cui il centro dell'arbitro sta nel
   quadro disegnato. Soglie dalla prima misura. Rosso __CPM_NO_G3947. Si ripete al massimo una volta. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__PP47=[];let pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){t0=n;pf=ph;}
const r=f(t);try{if(ph==='hl_result'){const G=window.__CPM_G96();let e=null,a=null,m=null,d=9;const A=window.__CPM_AV1029().filter(q=>q&&q.proc);const P=q=>[q.root.position.x,q.root.position.z];const h=A.find(q=>q.proc._isHero);if(h)e=P(h);const w=window.__V47;for(const q of A){if(q._isRef)a=[q.proc.position.x,q.proc.position.z];else if(e&&q._team==='away'){const p=P(q),l=Math.hypot(p[0]-e[0],p[1]-e[1]);if(w?q.proc.uuid===w:l<d){d=l;m=p;if(!w&&(n-t0)>400)window.__V47=q.proc.uuid;}}}let X=null;if(a){const c=window.__CPM3D.camera;c.updateMatrixWorld(true);X=c.position.clone().set(a[0],1.2,a[1]).project(c);X=X.z<1?X.x:9;}window.__PP47.push([(n-t0)/1000,G.c[0],G.c[2],X,e,a,m]);}}catch(e){}return r;});})();`;
const film = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pp3947-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '7', CPM_GI: '131', CPM_AZ: '0', CPM_ESITO: 'success', CPM_SEC: '4', CPM_W: '384', CPM_H: '758', CPM_OGNI: '0', CPM_ARRAY: '__PP47', CPM_FLAGS: rosso ? '__CPM_NO_G3947' : '' } });
  p.on('exit', () => { let S = []; try { S = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    let D = 0, n = 0, cop = 0, arb = 0; for (let i = 1; i < S.length; i++) { const [s, cx, cz, X, e, a, m] = S[i], dt = s - S[i - 1][0]; if (!e || !m || dt > 0.2) continue;
      if (s > 0.5 && s < 1.8) { D += Math.hypot(e[0] - cx, e[1] - cz); n++; }
      if (s > 0.5 && s < 3) { const mx = m[0] - cx, mz = m[1] - cz, L = Math.hypot(mx, mz), ex = e[0] - cx, ez = e[1] - cz, al = (ex * mx + ez * mz) / L; if (al < L && Math.abs(ex * mz - ez * mx) / L < 0.7) cop += dt; }
      if (s > 1.5 && X != null && Math.abs(X) < 0.97) arb += dt; }
    fine({ n: S.length, camera: n ? +(D / n).toFixed(1) : null, coperto: +cop.toFixed(2), arbitro: +arb.toFixed(2) }); }); });
const giro = async () => { const [v, r] = await Promise.all([film(0), film(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`); const g = [];
  if (v.n < 60 || r.n < 60 || !v.camera || !r.camera) g.push('non giudicato'); else { if (v.camera > 9.5) g.push(`camera a ${v.camera} u`); if (v.coperto > 0.3) g.push(`chi e' a terra coperto per ${v.coperto} s`); if (v.arbitro < 0.8) g.push(`arbitro nel quadro solo ${v.arbitro} s`); if (r.coperto < 0.8) g.push('il rosso non separa'); } return g; };
let g = await giro(); if (g.length) { console.log('ripeto una volta: ' + g.join(' · ')); g = await giro(); }
console.log(g.length ? '❌ tattico-vicino-3947 ROSSO: ' + g.join(' · ') : '✅ tattico-vicino-3947: il fallo tattico si vede da vicino, con chi cade e l\'arbitro'); process.exit(g.length ? 1 : 0);
