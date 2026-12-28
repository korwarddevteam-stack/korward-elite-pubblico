#!/usr/bin/env node
/* [giro 3294 · PO-3521] DOPO UN DRIBBLING RIUSCITO L'EROE SE NE VA COL PALLONE. Partita vera, seme 452, quinta azione «Finta e cambio di passo» riuscita, corpi accesi, 384x758.
   Misurato prima: il compagno a un passo si prendeva il pallone; l'eroe lo superava, tornava indietro e dal secondo 1,5 restava fermo, col pallone fino a 4 u da lui.
   Fra 1,0 e 3,3 s dell'esito. Verde: pallone mai oltre 1,6 u dall'eroe, eroe che avanza di almeno 8 u, mai all'indietro. Rosso (__CPM_NO_G3294): pallone oltre 2,5 u e meno di 5 u di strada. ~1,5 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const LETTORE = `(()=>{window.__RV3294=[];let sc=0,era=false,t0=0;const vesti=T=>{const O=T.WebGLRenderer;T.WebGLRenderer=function(p){const r=new O(p),R=r.render;r.render=function(s,c){const x=R.apply(this,arguments);
if(r.getRenderTarget()||!c||!c.isPerspectiveCamera||!window.__CPM_PHASE||!window.__CPM_G96)return x;const ris=window.__CPM_PHASE()==='hl_result';if(ris&&!era){sc++;t0=performance.now();}era=ris;if(!ris||window.__RV3294.length>6000)return x;
const g=window.__CPM_G96();if(!g||!g.hw||!g.bw)return x;const P=v=>v.x!=null?[v.x,v.z]:[v[0],v[v.length-1]],H=P(g.hw),B=P(g.bw);let e='';try{const q=window.__CPM_TIMELINE().filter(o=>JSON.stringify(o).includes('ActionResolved'));e=JSON.stringify(q[q.length-1]||'').slice(0,320)}catch(_){}
window.__RV3294.push([sc,+((performance.now()-t0)/1000).toFixed(3),+H[0].toFixed(3),+Math.hypot(H[0]-B[0],H[1]-B[1]).toFixed(3),/"dribble"/.test(e)&&/"ok":true/.test(e)&&/"chance"/.test(e)?1:0]);return x};return r};T.WebGLRenderer.prototype=O.prototype};const w=()=>window.THREE&&window.THREE.WebGLRenderer&&window.THREE.SkinnedMesh?vesti(window.THREE):setTimeout(w,5);w()})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds3294-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '452', CPM_HL: '5', CPM_OGNI: '0', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__RV3294', CPM_FLAGS: rosso ? '__CPM_NO_G3294' : '' } });
  p.on('exit', c => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    if (c || !A) return fine(null); const D = A.filter(r => r[4]), k = D.length ? D[D.length - 1][0] : -1, F = D.filter(r => r[0] === k && r[1] >= 1 && r[1] <= 3.3); if (F.length < 30) return fine(null);
    let ind = 0, mx = -1e9; for (const r of F) { mx = Math.max(mx, r[2]); ind = Math.max(ind, mx - r[2]); }
    fine({ pallone: Math.max(...F.map(r => r[3])), strada: +(F[F.length - 1][2] - F[0][2]).toFixed(2), indietro: +ind.toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]);
console.log('verde ' + JSON.stringify(v) + ' · rosso ' + JSON.stringify(r)); const g = [];
if (!v || !r) g.push('non giudicato'); else {
  if (v.pallone > 1.6) g.push('verde, pallone a ' + v.pallone + ' u'); if (v.strada < 8) g.push('verde, strada ' + v.strada + ' u'); if (v.indietro > 0.2) g.push('verde, torna indietro di ' + v.indietro + ' u');
  if (r.pallone < 2.5 || r.strada > 5) g.push('il rosso non separa'); }
console.log(g.length ? '❌ dribbling-suo-3294 ROSSO: ' + g.join(' · ') : "✅ dribbling-suo-3294: l'eroe se ne va col pallone"); process.exit(g.length ? 1 : 0);
