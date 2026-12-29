#!/usr/bin/env node
/* [giro 3582 · PO-3809] NESSUN COMPAGNO DENTRO L'EROE MENTRE CONTROLLA UN CROSS E TIRA. Partita vera a passo fisso, corpi accesi: seme 536 hl 5 «Controllo e tiro fermo».
   Nei primi 2,6 s dalla scelta: per quanto tempo un compagno DISEGNATO sta a meno di 0,8 u dall'eroe, e quanto e' lontano il piu' vicino. La regola 2848 (nessuno fra camera ed eroe)
   teneva il lato scelto all'inizio: a camera girata trascinava il compagno attraverso l'eroe. Verde: 0,05 s al massimo. Rosso (__CPM_NO_G3582): almeno 0,4 s. Meno di 50 fotogrammi = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC82=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__CC82;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],c:L.filter(q=>!q.proc._isHero&&q.root.visible&&q._team==='home').map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'cc3582-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '536', CPM_HL: '5', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__CC82', CPM_FLAGS: rosso ? '__CPM_NO_G3582,__CPM_NO_G3583' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 5); if (!S.length) return fine(null);
    const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), F = S.filter(a => a.t <= 2.6 && a.c.length); if (F.length < 50) return fine(null);
    let dentro = 0, min = 99; for (let i = 1; i < F.length; i++) { const d = Math.min(...F[i].c.map(c => dist(c, F[i].h))); min = Math.min(min, d); if (d < 0.8) dentro += F[i].t - F[i - 1].t; }
    fine({ n: F.length, dentro: +dentro.toFixed(2), min: +min.toFixed(2) }); }); });
let [v, r] = await Promise.all([gira(0), gira(1)]); if (r && r.dentro < 0.4) { console.log(`rosso ${JSON.stringify(r)}: lo ripeto`); r = await gira(1); } /* [giro 3630] il braccio rosso balla fra due giri uguali (0,13 e 0,79 s): si ripete una volta sola; il verde mai */ console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.dentro > 0.05) g.push(`un compagno sta dentro l'eroe ${v.dentro} s`); if (r.dentro < 0.4) g.push('il rosso non separa'); }
console.log(g.length ? '❌ compagno-cross-3582 ROSSO: ' + g.join(' · ') : "✅ compagno-cross-3582: l'eroe controlla e tira senza nessuno addosso"); process.exit(g.length ? 1 : 0);
