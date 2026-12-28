#!/usr/bin/env node
/* [giro 3379 · PO-3606] MENTRE L'EROE PORTA PALLA DOPO UN DRIBBLING RIUSCITO, NESSUN COMPAGNO GLI CORRE ADDOSSO. Partita vera a passo fisso, corpi accesi: seme 484 hl 2 «Finta e cambio di passo».
   Legge le posizioni dei corpi disegnati fra 1,0 e 2,7 s dalla scelta: distanza minima fra l'eroe e il compagno che lo affianca (Spencer). Verde: almeno 1,6 u, e il compagno non cambia lato mentre e' affiancato (entro 1,2 u in lunghezza).
   Rosso (__CPM_NO_G3379): sotto 0,8 u. Meno di 30 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CL79=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__CL79;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,o:L.filter(q=>q!==e&&!q._isGk&&!q._isRef).map(q=>[q.proc._nf||'',q.root.position.x-h.x,q.root.position.z-h.z])});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cl3379-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '484', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__CL79', CPM_FLAGS: rosso ? '__CPM_NO_G3379' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 2 && a.t > 1 && a.t < 2.7); if (F.length < 30) return fine(null);
    let min = 9, chi = ''; for (const f of F) for (const o of f.o) if (/Spencer/.test(o[0])) { const d = Math.hypot(o[1], o[2]); if (d < min) { min = d; chi = o[0]; } }
    if (!chi) return fine(null); const lati = new Set(F.flatMap(f => f.o.filter(o => o[0] === chi && Math.abs(o[1]) < 1.2).map(o => Math.sign(o[2])))); fine({ n: F.length, min: +min.toFixed(2), chi, lati: lati.size }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.min < 1.6) g.push(`compagno a ${v.min} u dall'eroe`); if (v.lati > 1) g.push('il compagno taglia la strada'); if (r.min > 0.8) g.push('il rosso non separa'); }
console.log(g.length ? '❌ compagno-largo-3379 ROSSO: ' + g.join(' · ') : '✅ compagno-largo-3379: il compagno accompagna di lato, senza entrare nell\'eroe'); process.exit(g.length ? 1 : 0);
