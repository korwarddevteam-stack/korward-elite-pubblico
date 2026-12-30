#!/usr/bin/env node
/* [giro 3769 · PO-3996] «RADDOPPIO COORDINATO COL COMPAGNO»: IL COMPAGNO C'E'. Partite vere a passo fisso, corpi accesi. Seme 616 hl 2: fra 0,7 e 1 s dalla scelta (l'intervento) la distanza mediana
   fra il pallone e il compagno di movimento piu' vicino. Verde: al piu' 5 u. Rosso (__CPM_NO_G3769): almeno 12 u (misurato 24-26). Seme 618 hl 2, solo verde (senza la regola chi scappa corre in cerchio
   circa due volte su tre, dipende dal carico): fra 1,3 e 3,3 s il pallone portato via fa almeno 10 u in linea d'aria. Meno di 6 fotogrammi = non giudicato = rosso. ~1 min. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__RC69=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__RC69;
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:[h.x,h.z],b:[b[0],b[2]],d:(window.__CPM_G2322||{}).d||0,c:L.filter(q=>q._team==='home'&&!q.proc._isHero&&Math.abs(q.root.position.x)<44).map(q=>[q.root.position.x,q.root.position.z])});}}catch(e){}return r;});})();`;
const gira = (rosso, seme) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rc3769-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: String(seme), CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__RC69', CPM_FLAGS: rosso ? '__CPM_NO_G3769' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const S = A.filter(a => a.sc === 2); if (!S.length) return fine(null);
    const F = S.filter(a => a.t >= 0.7 && a.t <= 1), G = S.filter(a => a.t >= 1.3 && a.t <= 3.3); if (F.length < 6 || G.length < 6) return fine(null);
    const d = F.map(a => Math.min(...a.c.map(c => Math.hypot(c[0] - a.b[0], c[1] - a.b[1])))).sort((x, y) => x - y), p = G[0].b, q = G[G.length - 1].b;
    fine({ n: F.length, compagno: +d[d.length >> 1].toFixed(1), strada: +Math.hypot(p[0] - q[0], p[1] - q[1]).toFixed(1) }); }); });
const [v, r, f] = await Promise.all([gira(0, 616), gira(1, 616), gira(0, 618)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)} · fuga ${JSON.stringify(f)}`);
const g = []; if (!v || !r || !f) g.push('non giudicato'); else { if (v.compagno > 5) g.push(`compagno a ${v.compagno} u dal pallone durante il raddoppio`); if (r.compagno < 12) g.push('il rosso non separa'); if (f.strada < 10) g.push(`chi scappa fa solo ${f.strada} u`); if (f.compagno > 5) g.push(`618: compagno a ${f.compagno} u`); }
console.log(g.length ? '❌ raddoppio-compagno-3769 ROSSO: ' + g.join(' · ') : '✅ raddoppio-compagno-3769: il compagno raddoppia insieme all\'eroe'); process.exit(g.length ? 1 : 0);
