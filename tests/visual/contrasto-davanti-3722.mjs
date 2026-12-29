#!/usr/bin/env node
/* [giro 3722 · PO-3949] VINTO IL CONTRASTO, L'EROE NON PASSA DIETRO AL BATTUTO. Partita vera a passo fisso, corpi accesi: seme 598 hl 3, «Contrasto pulito senza fallo» riuscito.
   Fotogrammi della camera del contrasto (testimone __CPM_F1978, fase 1): quota in cui un corpo copre l'eroe. E la strada: quanto l'eroe si allontana di lato dal punto di partenza dalla parte nascosta (z che cala) prima di tornare indietro.
   Verde: coperto al piu' 8 % e deviazione al piu' 1,2 u. Rosso (__CPM_NO_G3722): coperto almeno 15 % e deviazione almeno 1,8 u. Meno di 20 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC22=[];window.__CPM_F1978=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{window.__CPM_F1978.length=0;const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const e=window.__CPM_AV1029().find(q=>q&&q.proc&&q.proc._isHero),A=window.__CC22,w=window.__CPM_F1978[0];if(w&&(!A.length||A[A.length-1].n!==n))A.push({n,sc,t:(n-t0)/1000,c:w[0],k:w[2],z:e.root.position.z});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cd3722-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '598', CPM_HL: '3', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC22', CPM_FLAGS: rosso ? '__CPM_NO_G3722,__CPM_NO_G3724' : '' /* il 3724 da solo toglie i corpi davanti all'eroe: il gioco di prima e' senza tutti e due */ } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 3 && a.c === 1); if (F.length < 20) return fine(null);
    const z0 = F[0].z; fine({ n: F.length, coperto: +(100 * F.filter(f => f.k > 0.2).length / F.length).toFixed(0), devia: +(z0 - Math.min(...F.map(f => f.z))).toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.coperto > 8) g.push(`eroe coperto nel ${v.coperto} % dei fotogrammi`); if (v.devia > 1.2) g.push(`gira dietro di ${v.devia} u`); if (r.coperto < 15 || r.devia < 1.8) g.push('il rosso non separa'); }
console.log(g.length ? '❌ contrasto-davanti-3722 ROSSO: ' + g.join(' · ') : '✅ contrasto-davanti-3722: vinto il contrasto l\'eroe riparte davanti al battuto'); process.exit(g.length ? 1 : 0);
