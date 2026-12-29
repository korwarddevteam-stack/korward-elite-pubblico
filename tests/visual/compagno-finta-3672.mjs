#!/usr/bin/env node
/* [giro 3672 · PO-3899] FINTA E TIRO: IL COMPAGNO DI FIANCO NON VIENE SPINTO DENTRO L'EROE. Partita vera a passo fisso, corpi accesi: seme 588 hl 6.
   Corpi disegnati fra 0,9 e 2,0 s dalla scelta: distanza minima fra l'eroe e Olivares. Verde: almeno 1,5 u. Rosso (__CPM_NO_G3672): al piu' 1 u. Meno di 20 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC72=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__CC72;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,o:L.filter(q=>q!==e&&!q._isGk&&!q._isRef).map(q=>[q.proc._nf||'',q.root.position.x-h.x,q.root.position.z-h.z])});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cf3672-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '588', CPM_HL: '6', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC72', CPM_FLAGS: rosso ? '__CPM_NO_G3672' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 6 && a.t > 0.9 && a.t < 2.0); if (F.length < 20) return fine(null);
    let min = 9, chi = ''; for (const f of F) for (const o of f.o) if (/Olivares/.test(o[0])) { const d = Math.hypot(o[1], o[2]); if (d < min) { min = d; chi = o[0]; } }
    if (!chi) return fine(null); fine({ n: F.length, min: +min.toFixed(2), chi }); }); });
let [v, r] = await Promise.all([gira(0), gira(1)]); if (!r || r.min > 1) r = await gira(1);/* [giro 3673] a macchina carica il rosso prende a volte l'altra versione della corsa: si ripete UNA volta, da solo (il verde mai) */ console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.min < 1.5) g.push(`compagno a ${v.min} u dall'eroe`); if (r.min > 1) g.push('il rosso non separa'); }
console.log(g.length ? '❌ compagno-finta-3672 ROSSO: ' + g.join(' · ') : '✅ compagno-finta-3672: il compagno si scosta e l\'eroe finta e calcia senza nessuno addosso'); process.exit(g.length ? 1 : 0);
