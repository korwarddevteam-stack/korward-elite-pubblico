#!/usr/bin/env node
/* [giro 3400 · PO-3627] SPAZZATO IL PALLONE IN PIEDI, L'EROE NON RESTA A GAMBE LARGHE. Partita vera a passo fisso, corpi accesi: seme 483 hl 2 «Chiusura immediata» riuscita.
   Legge il corpo disegnato: peso della posa dell'intervento a 1,1-1,3 s dalla scelta e strada dell'eroe fra 0,7 e 1,7 s. Verde: peso sotto 0,25, almeno 2,6 u (stessa velocita' media di prima, 1,8 u in 0,7 s), e fra 1,35 e 1,65 s il corpo guarda dove corre (entro 60 gradi). Rosso (__CPM_NO_G3400): peso oltre 0,8 e corpo girato di oltre 90 gradi. [giro 3543] la strada non separa piu' i due bracci (stessa in entrambi, 1,75 u, gia' senza il 3543): il corpo scorre anche nel rosso, ma con la posa montata e all'indietro.
   Meno di 15 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__SR80=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const e=window.__CPM_AV1029().find(q=>q&&q.proc&&q.proc._isHero),h=e.root.position,A=window.__SR80;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,x:h.x,z:h.z,r:e.root.rotation.y,g:e._gAct?e._gAct.getClip().name:'',w:e._gAct?e._gAct.getEffectiveWeight():0});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr3400-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '483', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__SR80', CPM_FLAGS: rosso ? '__CPM_NO_G3400' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 2 && a.t >= 0.7 && a.t <= 1.7); if (F.length < 15 || !F.some(a => /chiusura582/.test(a.g))) return fine(null);
    const a = F[0], b = F[F.length - 1], P = F.filter(f => f.t > 1.1 && f.t < 1.3).map(f => /582/.test(f.g) ? f.w : 0);
    const C = A.filter(a => a.sc === 2 && a.t >= 1.35 && a.t <= 1.65), rotta = Math.atan2(C[C.length - 1].x - C[0].x, C[C.length - 1].z - C[0].z), giro = Math.round(Math.max(...C.map(f => Math.abs(((f.r - rotta) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI))) * 57.3);
    fine({ giro, n: F.length, posa: +Math.max(...P).toFixed(2), strada: +Math.hypot(b.x - a.x, b.z - a.z).toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.posa > 0.25) g.push(`posa ancora montata (${v.posa})`); if (v.strada < 2.6) g.push(`eroe fermo (${v.strada} u)`); if (v.giro > 60) g.push(`corre girato di ${v.giro} gradi`); if (r.posa < 0.8 || r.giro < 90) g.push('il rosso non separa'); }
console.log(g.length ? '❌ spazzato-riparte-3400 ROSSO: ' + g.join(' · ') : '✅ spazzato-riparte-3400: dopo il tocco la gamba rientra e l\'eroe riparte'); process.exit(g.length ? 1 : 0);
