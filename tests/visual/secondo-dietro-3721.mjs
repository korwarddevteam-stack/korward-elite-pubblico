#!/usr/bin/env node
/* [giro 3721 · PO-3948] CONDUCI E TIRA: IL SECONDO DIFENSORE RESTA DIETRO FINCHE' IL TIRO NON PARTE. Partita vera a passo fisso, corpi accesi: seme 595 hl 3.
   Corpi disegnati fra 1,5 e 2,3 s dalla scelta (corsa finale e caricamento): distanza minima di Mitchell, il secondo inseguitore, dall'eroe e dal compagno Okoro. Verde: almeno 2,2 u dall'eroe e 1,4 u da Okoro. Rosso (__CPM_NO_G3721): al piu' 1,6 u dall'eroe e 1,2 u da Okoro. Meno di 15 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC21=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__CC21;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,o:L.filter(q=>q!==e&&!q._isGk&&!q._isRef).map(q=>[q.proc._nf||'',q.root.position.x-h.x,q.root.position.z-h.z])});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sd3721-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '595', CPM_HL: '3', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC21', CPM_FLAGS: rosso ? '__CPM_NO_G3721' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 3 && a.t > 1.5 && a.t < 2.3); if (F.length < 15) return fine(null);
    let eroe = 9, comp = 9, n = 0; for (const f of F) { const m = f.o.find(o => /Mitchell/.test(o[0])), k = f.o.find(o => /Okoro/.test(o[0])); if (!m || !k) continue; n++; eroe = Math.min(eroe, Math.hypot(m[1], m[2])); comp = Math.min(comp, Math.hypot(m[1] - k[1], m[2] - k[2])); }
    if (n < 15) return fine(null); fine({ n, eroe: +eroe.toFixed(2), comp: +comp.toFixed(2) }); }); });
let [v, r] = await Promise.all([gira(0), gira(1)]); if (!r || r.eroe > 1.6 || r.comp > 1.2) r = await gira(1);/* a macchina carica il rosso prende a volte l'altra versione della corsa: si ripete UNA volta, da solo (il verde mai) */ console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.eroe < 2.2) g.push(`secondo difensore a ${v.eroe} u dall'eroe`); if (v.comp < 1.4) g.push(`a ${v.comp} u dal compagno`); if (r.eroe > 1.6 || r.comp > 1.2) g.push('il rosso non separa'); }
console.log(g.length ? '❌ secondo-dietro-3721 ROSSO: ' + g.join(' · ') : '✅ secondo-dietro-3721: il secondo difensore resta dietro mentre l\'eroe calcia'); process.exit(g.length ? 1 : 0);
