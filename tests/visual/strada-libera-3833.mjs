#!/usr/bin/env node
/* [giro 3833 · PO-4060, rifatto nel 3875 · PO-4102] CHI STA SULLA STRADA DI UN COMPAGNO CHE SCAPPA SI ALLARGA. Partita vera a passo fisso, corpi accesi: seme 637 hl 2, «Chiusura immediata» persa, scappa Pearce, il compagno e' Lane.
   Distanza minima fra i due corpi disegnati da 0,8 a 2,6 s dall'inizio dell'esito. Dove si trova Lane dipendeva dal carico: ora nei primi 0,12 s dell'esito la sonda lo mette sulla strada (11 · -14,6), uguale in tutti i bracci.
   verde almeno 2 u, rosso __CPM_NO_G3875 (si muove solo quando l'altro gli e' accanto) al piu' 1,7, rosso __CPM_NO_G3833 al piu' 1,2. Meno di 25 fotogrammi = non giudicato = rosso. ~90 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__SL33=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029(),g=k=>{const q=L.find(o=>o&&o.proc&&(o.proc._nf||'').includes(k));return q?[q.root.position.x,q.root.position.z]:null;},A=window.__SL33;if(sc===2&&n-t0<120){const q=L.find(o=>o&&o.proc&&(o.proc._nf||'').includes('Lane'));if(q){q.proc.position.x=11;q.proc.position.z=-14.6;}}if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,a:g('Lane'),b:g('Pearce')});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sl3833-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '637', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__SL33', CPM_FLAGS: rosso } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 2 && a.a && a.b && a.t >= 0.8 && a.t <= 2.6); if (F.length < 25) return fine(null);
    fine(+Math.min(...F.map(f => Math.hypot(f.a[0] - f.b[0], f.a[1] - f.b[1]))).toFixed(2)); }); });
const [v, r75] = await Promise.all([gira(''), gira('__CPM_NO_G3875')]), r33 = await gira('__CPM_NO_G3833');
console.log(`verde ${v} · rosso 3875 ${r75} · rosso 3833 ${r33} (distanza minima fra i due avversari)`);
const g = []; if (v === null || r75 === null || r33 === null) g.push('non giudicato'); else { if (v < 2) g.push('il compagno resta sulla strada di chi scappa'); if (r75 > 1.7) g.push('il rosso 3875 non separa'); if (r33 > 1.2) g.push('il rosso 3833 non separa'); }
console.log(g.length ? '❌ strada-libera-3833 ROSSO: ' + g.join(' · ') : '✅ strada-libera-3833: chi e\' sulla strada si allarga e lascia passare'); process.exit(g.length ? 1 : 0);
