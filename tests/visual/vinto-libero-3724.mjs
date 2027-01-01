#!/usr/bin/env node
/* [giro 3724 · PO-3951] PALLONE VINTO DALL'EROE: NESSUNO GLI PASSA DENTRO MENTRE RIPARTE. Partita vera a passo fisso, corpi accesi: seme 606 hl 1, «Anticipa sul primo controllo» vinto.
   Corpi disegnati fra 0,9 e 2,2 s dalla scelta: distanza minima dall'eroe del compagno Spencer. verde almeno 1,8 u, rosso (__CPM_NO_G3724) al piu' 0,9 u.
   [giro 3950 · PO-4177] Da dove partiva Spencer dipendeva dal carico (x da -1 a -0,3): su GitHub verde 1,15, sul banco rosso 1,5-1,7. Ora la sonda lo mette a (2,5 · -7,5) fino a 0,12 s dalla scelta: verde 2,41-2,45, rosso 0,31-0,55 (cinque prove, quattro a due a due). Meno di 20 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC24=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(sc===1&&(ph==='hl_choose'||ph==='hl_result'&&n-t0<120)){const q=window.__CPM_AV1029().find(o=>o&&o.proc&&/Spencer/.test(o.proc._nf||''));if(q){q.proc.position.x=2.5;q.proc.position.z=-7.5;}}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__CC24;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,o:L.filter(q=>q!==e&&!q._isGk&&!q._isRef).map(q=>[q.proc._nf||'',q.root.position.x-h.x,q.root.position.z-h.z])});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vl3724-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '606', CPM_HL: '1', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC24', CPM_FLAGS: rosso ? '__CPM_NO_G3724' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 1 && a.t > 0.9 && a.t < 2.2); let min = 9, n = 0;
    for (const f of F) { const w = f.o.find(o => /Spencer/.test(o[0])); if (!w) continue; n++; min = Math.min(min, Math.hypot(w[1], w[2]));
      if (process.env.CPM_VEDI && n % 4 === 0) console.log(rosso ? 'r' : 'v', f.t.toFixed(2), w.slice(1).map(v => v.toFixed(1)).join(' ')); }
    fine(n < 20 ? null : { n, min: +min.toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.min < 1.8) g.push(`compagno a ${v.min} u dall'eroe che riparte`); if (r.min > 0.9) g.push('il rosso non separa'); }
console.log(g.length ? '❌ vinto-libero-3724 ROSSO: ' + g.join(' · ') : '✅ vinto-libero-3724: l\'eroe riparte libero'); process.exit(g.length ? 1 : 0);
