#!/usr/bin/env node
/* [giro 3833 · PO-4060] CHI STA SULLA STRADA DI UN COMPAGNO CHE SCAPPA SI ALLARGA. Partita vera a passo fisso, corpi accesi: seme 637 hl 2, «Chiusura immediata» persa, scappa Pearce, il compagno e' Lane.
   Distanza minima fra i due corpi disegnati da 0,8 a 2,6 s dall'inizio dell'esito. verde almeno 1,6 u (misurato 1,8-4,7 in sette prove), rosso (__CPM_NO_G3833) al piu' 1,2 (misurato 0,65-0,9 quando esce).
   La posizione di partenza di Lane dipende dal carico: nel braccio rosso il difetto esce in circa meta' delle prove, quindi il rosso si ripete fino a 5 volte e deve uscire almeno una. Meno di 25 fotogrammi = non giudicato = rosso. ~60-180 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__SL33=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029(),g=k=>{const q=L.find(o=>o&&o.proc&&(o.proc._nf||'').includes(k));return q?[q.root.position.x,q.root.position.z]:null;},A=window.__SL33;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,a:g('Lane'),b:g('Pearce')});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sl3833-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '637', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__SL33', CPM_FLAGS: rosso ? '__CPM_NO_G3833' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 2 && a.a && a.b && a.t >= 0.8 && a.t <= 2.6); if (F.length < 25) return fine(null);
    fine(+Math.min(...F.map(f => Math.hypot(f.a[0] - f.b[0], f.a[1] - f.b[1]))).toFixed(2)); }); });
const [v, r0] = await Promise.all([gira(0), gira(1)]); const R = [r0], V = [v];
while (!R.some(r => r !== null && r <= 1.2) && R.length < 5) { const [r, w] = await Promise.all([gira(1), gira(0)]); R.push(r); V.push(w); }
console.log(`verde ${V.join(' ')} · rosso ${R.join(' ')} (distanza minima fra i due avversari)`);
const g = []; if (V.includes(null) || R.every(r => r === null)) g.push('non giudicato'); else { if (V.some(x => x < 1.6)) g.push('il compagno finisce addosso a chi scappa'); if (!R.some(r => r !== null && r <= 1.2)) g.push('il rosso non separa'); }
console.log(g.length ? '❌ strada-libera-3833 ROSSO: ' + g.join(' · ') : '✅ strada-libera-3833: chi e\' sulla strada si allarga e lascia passare'); process.exit(g.length ? 1 : 0);
