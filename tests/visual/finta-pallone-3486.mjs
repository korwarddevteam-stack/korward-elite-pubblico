#!/usr/bin/env node
/* [giro 3486 · PO-3713] LA FINTA DA FERMO SI FA SUL PALLONE E POI SI PARTE SUBITO. Partita vera, corpi accesi, 384x758: seme 508 settima azione e seme 503 sesta («Dribbling sul fondo»). Prima l'eroe faceva la
   finta girato verso il campo col pallone di fianco, poi si voltava da fermo e solo allora partiva. `lato` = angolo (gradi) fra il corpo e il pallone a un terzo della finta; `attesa` = secondi fra la
   seconda spinta della finta e i passi in avanti (peso della corsa oltre meta'); `strada` = dove sta l'eroe a 1,5 s, uguale nei due bracci entro 0,4 u. Rosso: __CPM_NO_G3486. Quattro filmati, due alla
   volta, ~3 min; un filmato senza la scena si ripete una volta sola. CPM_CASI=0|1 per una sola azione. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const CASI = [['508', '7'], ['503', '6']].filter((_, i) => process.env.CPM_CASI == null || String(i) === process.env.CPM_CASI);
const INIT = `(()=>{window.__T3486=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();
if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}if(ph==='hl_result'){const a=window.__CPM_AV1029().find(q=>q&&q.proc&&q.proc._isHero),h=a.root.position,b=window.__CPM_G96().bw,A=(a.mx._actions||[]).filter(q=>q.isRunning()&&q._effectiveWeight>0.01);
const c=A.find(q=>/^finta/.test(q.getClip().name)),w=A.filter(q=>/^(jog|running|mx-.*sprint.*|dribble)$/.test(q.getClip().name)).reduce((s,q)=>s+q._effectiveWeight,0);
window.__T3486.push([sc,+((n-t0)/1000).toFixed(3),h.x,h.z,a.root.rotation.y,Math.atan2(b[0]-h.x,b[2]-h.z),c?c.time/c.getClip().duration:-1,w]);}}catch(e){}return r;});})();`;
const gira = (c, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fp3486-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: INIT, CPM_OUT: dir, CPM_SEME: c[0], CPM_HL: c[1], CPM_POLITICA: '7', CPM_OGNI: '9999', CPM_W: '384', CPM_H: '758', CPM_TETTO: '200000', CPM_ARRAY: '__T3486', CPM_FLAGS: rosso ? '__CPM_NO_G3486' : '' } });
  p.on('exit', k => { let A = null; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true }); if (k || !A) return fine(null);
    const F = []; for (const r of A) if (r[0] === +c[1] && (!F.length || r[1] > F[F.length - 1][1])) F.push(r);
    const i0 = F.findIndex(r => r[6] >= 0.33), i1 = F.findIndex(r => r[6] >= 0.66), i2 = F.findIndex((r, i) => i > i1 && r[7] > 0.5), i3 = F.findIndex(r => r[1] >= 1.5); if (i0 < 0 || i1 < 0 || i2 < 0 || i3 < 0) return fine(null);
    const d = F[i0][5] - F[i0][4]; fine({ lato: Math.round(Math.abs(Math.atan2(Math.sin(d), Math.cos(d))) * 57.3), attesa: +(F[i2][1] - F[i1][1]).toFixed(2), x: +F[i3][2].toFixed(2), z: +F[i3][3].toFixed(2) }); }); });
const g = [];
for (const c of CASI) { let [v, r] = await Promise.all([gira(c, 0), gira(c, 1)]); if (!v) v = await gira(c, 0); if (!r) r = await gira(c, 1); console.log(`seme ${c[0]} azione ${c[1]}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  const n = 'seme ' + c[0]; if (!v || !r) { g.push(n + ' non giudicato'); continue; }
  if (v.lato > 20) g.push(n + ': finta col pallone di fianco'); if (v.attesa > 0.34) g.push(n + ': pausa in piedi dopo la finta'); if (Math.hypot(v.x - r.x, v.z - r.z) > 0.4) g.push(n + ': la strada e\' cambiata');
  if (r.lato < 30 && r.attesa < 0.38) g.push(n + ': il rosso non separa'); }
console.log(g.length ? '❌ finta-pallone-3486 ROSSO: ' + g.join(' · ') : '✅ finta-pallone-3486: finta sul pallone e via di corsa'); process.exit(g.length ? 1 : 0);
