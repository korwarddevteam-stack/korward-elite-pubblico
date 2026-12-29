#!/usr/bin/env node
/* [giro 3725 · PO-3952] SCIVOLATA VINTA: IL BATTUTO VA OLTRE CON LO SLANCIO. Partita vera a passo fisso, corpi accesi: seme 550 hl 1, scivolata riuscita su Hayes.
   Corpi disegnati fra 0,5 e 1,6 s dalla scelta: strada di Hayes (dal primo all'ultimo punto) e distanza minima dall'eroe a terra. Verde: almeno 4 u di strada e mai sotto 0,8 u dall'eroe. Rosso (__CPM_NO_G3725): al piu' 2 u di strada.
   Meno di 20 fotogrammi = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC25=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__CC25;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,x:h.x,z:h.z,t:(n-t0)/1000,o:L.filter(q=>q!==e&&!q._isGk&&!q._isRef).map(q=>[q.proc._nf||'',q.root.position.x-h.x,q.root.position.z-h.z])});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ss3725-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '550', CPM_HL: '1', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC25', CPM_FLAGS: rosso ? '__CPM_NO_G3725' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 1 && a.t > 0.5 && a.t < 1.6); let min = 9, n = 0, p0 = null, strada = 0;
    for (const f of F) { const w = f.o.find(o => /Hayes/.test(o[0])); if (!w) continue; n++; const x = f.x + w[1], z = f.z + w[2]; if (!p0) p0 = [x, z]; strada = Math.hypot(x - p0[0], z - p0[1]); min = Math.min(min, Math.hypot(w[1], w[2])); }
    fine(n < 20 ? null : { n, strada: +strada.toFixed(2), min: +min.toFixed(2) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.strada < 4) g.push(`il battuto fa solo ${v.strada} u`); if (v.min < 0.8) g.push(`passa a ${v.min} u dall'eroe`); if (r.strada > 2) g.push('il rosso non separa'); }
console.log(g.length ? '❌ scivolata-slancio-3725 ROSSO: ' + g.join(' · ') : '✅ scivolata-slancio-3725: il battuto va oltre con lo slancio'); process.exit(g.length ? 1 : 0);
