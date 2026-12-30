#!/usr/bin/env node
/* [giro 3832 · PO-4059] CHI MURA IL TIRO DEL COMPAGNO RESTA DOV'E' CADUTO. Partita vera a passo fisso, corpi accesi: seme 636 hl 1, «Lancio smarcante per Spencer», tiro murato da Okoro.
   Strada di Okoro nei 0,65 s dopo il rimbalzo (il pallone che torna indietro verso chi ha tirato). verde al piu' 1,2 u (misurato 0,1), rosso (__CPM_NO_G3832) almeno 3 (misurato 4,95). Senza rimbalzo o meno di 10 fotogrammi = non giudicato = rosso. ~60 s.
   [giro 3874 · PO-4101] Il giro 3846 mette dopo un tetto alla velocita' di chi ha murato e il rosso scendeva a 1,1-1,6 u: spento in entrambi i bracci, qui si giudica solo il 3832. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__MC32=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc),g=k=>{const q=L.find(o=>(o.proc._nf||'').includes(k));return q?[q.proc.position.x,q.proc.position.z]:null;},b=window.__CPM_G96().bw,A=window.__MC32;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,b:b[0],d:g('Okoro'),s:g('Spencer')});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mc3832-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '636', CPM_HL: '1', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__MC32', CPM_FLAGS: '__CPM_NO_G3846' + (rosso ? ',__CPM_NO_G3832' : '') } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 1 && a.d && a.s && a.t > 1.6); let i = 1; while (i < F.length && !(F[i - 1].b > F[i].s[0] + 0.8 && F[i].b < F[i - 1].b - 0.15)) i++;
    const G = F.slice(i).filter(a => a.t <= F[i].t + 0.65); if (G.length < 10) return fine(null);
    let m = 9, w = 0; for (const f of G) { m = Math.min(m, Math.hypot(f.d[0] - f.s[0], f.d[1] - f.s[1])); w = Math.max(w, Math.hypot(f.d[0] - G[0].d[0], f.d[1] - G[0].d[1])); }
    fine({ t: +G[0].t.toFixed(2), strada: +w.toFixed(2), vicino: +m.toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.strada > 1.2) g.push(`chi ha murato scorre ancora ${v.strada} u`); if (r.strada < 3) g.push('il rosso non separa'); }
console.log(g.length ? '❌ muro-compagno-3832 ROSSO: ' + g.join(' · ') : '✅ muro-compagno-3832: fatto il muro, resta dov\'e\' caduto'); process.exit(g.length ? 1 : 0);
