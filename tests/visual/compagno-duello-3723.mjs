#!/usr/bin/env node
/* [giro 3723 · PO-3950] FINTA PERSA: IL COMPAGNO NON PASSA IN MEZZO AL DUELLO. Partita vera a passo fisso, corpi accesi: seme 601 hl 3, «Finta e cambio di passo» persa.
   Corpi disegnati fra 1,0 e 2,2 s dalla scelta: distanza minima del compagno Wright dal segmento fra l'eroe e Okoro, che scappa col pallone. Verde: almeno 1,1 u. Rosso (__CPM_NO_G3723): al piu' 0,5 u.
   Meno di 20 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC23=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__CC23;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,o:L.filter(q=>q!==e&&!q._isGk&&!q._isRef).map(q=>[q.proc._nf||'',q.root.position.x-h.x,q.root.position.z-h.z])});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cd3723-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '601', CPM_HL: '3', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC23', CPM_FLAGS: rosso ? '__CPM_NO_G3723' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 3 && a.t > 1 && a.t < 2.2); let mezzo = 9, eroe = 9, ladro = 9, n = 0;
    for (const f of F) { const w = f.o.find(o => /Wright/.test(o[0])), k = f.o.find(o => /Okoro/.test(o[0])); if (!w || !k) continue; n++;
      const u = Math.max(0, Math.min(1, (w[1] * k[1] + w[2] * k[2]) / (k[1] * k[1] + k[2] * k[2] || 1))); mezzo = Math.min(mezzo, Math.hypot(w[1] - k[1] * u, w[2] - k[2] * u)); eroe = Math.min(eroe, Math.hypot(w[1], w[2])); ladro = Math.min(ladro, Math.hypot(w[1] - k[1], w[2] - k[2]));
      if (process.env.CPM_VEDI && n % 4 === 0) console.log(rosso ? 'r' : 'v', f.t.toFixed(2), w.slice(1).map(v => v.toFixed(1)), k.slice(1).map(v => v.toFixed(1))); }
    fine(n < 20 ? null : { n, mezzo: +mezzo.toFixed(2), eroe: +eroe.toFixed(2), ladro: +ladro.toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.mezzo < 1.1) g.push(`compagno a ${v.mezzo} u dal duello`); if (r.mezzo > 0.5) g.push('il rosso non separa'); }
console.log(g.length ? '❌ compagno-duello-3723 ROSSO: ' + g.join(' · ') : '✅ compagno-duello-3723: il compagno gira al largo del duello'); process.exit(g.length ? 1 : 0);
