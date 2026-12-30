#!/usr/bin/env node
/* [giro 3543 · PO-3770] VINTO IL PALLONE, L'EROE SPAZZA SUBITO. Partita vera a passo fisso, corpi accesi: seme 527 hl 1 «Chiusura immediata» riuscita.
   Pausa = secondi di scena fra l'eroe fermo sul pallone (entro 1 u, sotto 1 u/s) e il pallone che parte (oltre 2 u da lui); calci = volte che la clip kick si monta.
   Verde: pausa al massimo 0,45 s un calcio solo, e poi l'eroe sale di almeno 5 u. Rosso (__CPM_NO_G3543): viola la regola del verde (oltre 0,45 s; misurato 0,50: oggi l'eroe arriva sul pallone piu' tardi, prima era 0,8) e sale meno di 3 u.
   [giro 3942 · PO-4169] Terzo braccio (__CPM_NO_G3942): il calcio riparte a vuoto mentre l'eroe corre via, 2 calci. Meno di 40 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__SP43=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const a=window.__CPM_AV1029().find(q=>q&&q.proc&&q.root&&q.proc._isHero),h=a.root.position,b=window.__CPM_G96().bw,A=window.__SP43;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],g:a._gName||''});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sp3543-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '527', CPM_HL: '1', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__SP43', CPM_FLAGS: ['', '__CPM_NO_G3543', '__CPM_NO_G3942'][rosso] } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 1); if (S.length < 40) return fine(null);
    const d = a => Math.hypot(a.h[0] - a.b[0], a.h[1] - a.b[1]);
    const i = S.findIndex((a, k) => k > 0 && a.t > 0.6 && d(a) < 1 && Math.hypot(a.h[0] - S[k - 1].h[0], a.h[1] - S[k - 1].h[1]) / Math.max(1e-3, a.t - S[k - 1].t) < 1), j = S.findIndex((a, k) => k > i && d(a) > 2);
    if (i < 0 || j < 0) return fine(null);
    fine({ n: S.length, sale: +Math.max(...S.slice(j).map(a => a.h[0] - S[j].h[0])).toFixed(1), pausa: +(S[j].t - S[i].t).toFixed(2), calci: S.filter((a, k) => /^kick/.test(a.g) && !(k && /^kick/.test(S[k - 1].g))).length }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]), d = await gira(2); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)} · doppio calcio ${JSON.stringify(d)}`);
const g = []; if (!v || !r || !d) g.push('non giudicato'); else { if (v.pausa > 0.45) g.push(`fermo sul pallone ${v.pausa} s`); if (v.sale < 5) g.push(`dopo la spazzata resta fermo (${v.sale} u)`); if (v.calci !== 1) g.push(`${v.calci} calci`); if (d.calci < 2) g.push('il rosso 3942 non cade'); if (r.pausa <= 0.45 || r.sale > 3) g.push('il rosso non separa'); }
console.log(g.length ? '❌ spazza-subito-3543 ROSSO: ' + g.join(' · ') : '✅ spazza-subito-3543: vinto il pallone, lo spazza subito'); process.exit(g.length ? 1 : 0);
