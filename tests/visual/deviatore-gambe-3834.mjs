#!/usr/bin/env node
/* [giro 3834 · PO-4061] CHI DEVIA IL TIRO NON ROTOLA NELLE GAMBE DELL'EROE. Partita vera a passo fisso, corpi accesi: seme 642 hl 3, «Tiro di potenza», devia Okoro in scivolata.
   Distanza minima fra testa o schiena del difensore e gambe dell'eroe, sulle ossa dei corpi disegnati, nei primi 2 s dell'esito. Soglie: verde almeno 0,7 u, rosso (__CPM_NO_G3834) al piu' 0,45.
   Meno di 25 fotogrammi, o difensore che non fa la scivolata = non giudicato = rosso. ~60-90 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__DG34=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;
const ossa=(q,re)=>{let sk=null;q.root.traverse(b=>{if(b.isSkinnedMesh&&b.skeleton){let p=b,v=true;while(p){if(!p.visible)v=false;p=p.parent;}if(v&&(!sk||b.skeleton.bones.length>sk.length))sk=b.skeleton.bones;}});return (sk||[]).filter(b=>re.test(b.name)).map(b=>{const m=b.matrixWorld.elements;return [m[12],m[13],m[14]];});};
window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029(),a=L.find(o=>o&&o.proc&&(o.proc._nf||'').includes('Okoro')),e=L.find(o=>o&&o.proc&&o.proc._isHero),A=window.__DG34;if(a&&e&&(!A.length||A[A.length-1].n!==n)){let d=9;for(const x of ossa(a,/^(head|neck|spine)/i))for(const y of ossa(e,/^(thigh|calf|foot|ball)/i))d=Math.min(d,Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2]));A.push({n,sc,t:(n-t0)/1000,d,g:a._gName||''});}
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dg3834-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '642', CPM_HL: '3', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__DG34', CPM_FLAGS: rosso ? '__CPM_NO_G3834' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 3 && a.t <= 2 && a.d < 9); if (F.length < 25 || !F.some(f => f.g === 'tackle')) return fine(null);
    fine(+Math.min(...F.map(f => f.d)).toFixed(2)); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]);
console.log(`verde ${v} · rosso ${r} (distanza minima testa/schiena del difensore - gambe dell'eroe)`);
const g = []; if (v === null || r === null) g.push('non giudicato'); else { if (v < 0.7) g.push('il difensore rotola nelle gambe dell\'eroe'); if (r > 0.45) g.push('il rosso non separa'); }
console.log(g.length ? '❌ deviatore-gambe-3834 ROSSO: ' + g.join(' · ') : '✅ deviatore-gambe-3834: chi devia il tiro resta fuori dalle gambe dell\'eroe'); process.exit(g.length ? 1 : 0);
