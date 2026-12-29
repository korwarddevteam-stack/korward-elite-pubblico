#!/usr/bin/env node
/* [giro 3766 · PO-3993] CONTRASTO PERSO: IL COMPAGNO CHE RINCORRE STA DI FIANCO ALL'EROE, NON ADDOSSO. Partita vera a passo fisso, corpi accesi: seme 613 hl 1, «Chiusura immediata» persa.
   Corpi disegnati fra 1 e 2,6 s dalla scelta: quota dei fotogrammi con un compagno a meno di 1,8 u dall'eroe. Verde: al piu' 15% (misurato 2-8%). Rosso (__CPM_NO_G3766): almeno 18% (misurato 21-42%; una volta su sei il compagno parte largo e il difetto
   non si presenta: il rosso si ripete fino a 3 volte, basta una; il verde si gioca una volta sola). Meno di 20 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC66=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__CC66;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,x:h.x,z:h.z,t:(n-t0)/1000,o:L.filter(q=>q!==e&&q._team==='home'&&!q._isGk&&!q._isRef).map(q=>[q.proc._nf||'',q.root.position.x-h.x,q.root.position.z-h.z])});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cl3766-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '613', CPM_HL: '1', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC66', CPM_FLAGS: rosso ? '__CPM_NO_G3766' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 1 && a.t > 1 && a.t < 2.6 && a.o.length); let min = 9, c = 0;
    for (const f of F) { const d = Math.min(...f.o.map(w => Math.hypot(w[1], w[2]))); min = Math.min(min, d); if (d < 1.8) c++; }
    fine(F.length < 20 ? null : { n: F.length, addosso: Math.round(100 * c / F.length), min: +min.toFixed(2) }); }); });
let [v, r] = await Promise.all([gira(0), gira(1)]); for (let k = 1; k < 3 && !(r && r.addosso >= 18); k++) { console.log(`rosso ripetuto (${k + 1} di 3), prima ${JSON.stringify(r)}`); r = await gira(1); }
console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.addosso > 15) g.push(`compagno addosso all'eroe per il ${v.addosso}% dei fotogrammi`); if (r.addosso < 18) g.push('il rosso non separa'); }
console.log(g.length ? '❌ compagno-largo-3766 ROSSO: ' + g.join(' · ') : "✅ compagno-largo-3766: il compagno rincorre di fianco all'eroe"); process.exit(g.length ? 1 : 0);
