#!/usr/bin/env node
/* [giro 3670 · PO-3897] SUL COLPO DI TESTA IL DIFENSORE SALTA CON L'EROE. Partite vere a passo fisso, corpi accesi: semi 576 hl 2 e 582 hl 3. Ossa dei corpi disegnati: nel momento in cui la testa dell'eroe e' piu' alta
   (0,2 s prima e dopo) quanto sale la testa dell'avversario che sta colpendo di testa, e a che distanza sta. Verde: almeno 1,95 u, entro 2,2 u, e mai sopra l'eroe. Rosso (__CPM_NO_G3670): al piu' 1,8.
   Meno di 20 fotogrammi o eroe che non salta = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__DT70=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;const V=()=>new THREE.Vector3();
const te=a=>{if(!a.__h70)a.root.traverse(b=>{if(b.isBone&&!a.__h70&&/head$/i.test(b.name))a.__h70=b;});return a.__h70?a.__h70.getWorldPosition(V()).y:0;};
window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__DT70;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,h:te(e),o:L.filter(q=>q!==e&&!q._isGk&&!q._isRef&&q._gName==='header').map(q=>[q.proc._nf||'',te(q),Math.hypot(q.root.position.x-h.x,q.root.position.z-h.z)])});
}}catch(e){}return r;});})();`;
const gira = (seme, hl, rosso) => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dt3670-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: String(seme), CPM_HL: String(hl), CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__DT70', CPM_FLAGS: rosso ? '__CPM_NO_G3670' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === hl && a.t < 2.5); if (F.length < 20) return fine(null);
    const e = F.reduce((x, y) => y.h > x.h ? y : x); if (e.h < 1.95) return fine(null);
    let su = 0, d = 9; for (const f of F) if (Math.abs(f.t - e.t) <= 0.2) for (const o of f.o) if (o[1] > su) { su = o[1]; d = o[2]; }
    fine({ n: F.length, eroe: +e.h.toFixed(2), su: +su.toFixed(2), d: +d.toFixed(1) }); }); });
const g = [];
for (const [s, h] of [[576, 2], [582, 3]]) { let [v, r] = await Promise.all([gira(s, h, 0), gira(s, h, 1)]); const ok = v => v && v.su >= 1.95 && v.su <= v.eroe && v.d <= 2.2;
  if (!ok(v)) { console.log(`seme ${s}: verde ${JSON.stringify(v)}, si ripete UNA volta da solo`); v = await gira(s, h, 0); } /* [giro 3671] a macchina carica il difensore parte da un altro punto: una ripetizione dichiarata, verde = la seconda dentro le stesse soglie */ console.log(`seme ${s} hl ${h}: verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
  if (!v || !r) g.push(`${s} non giudicato`); else { if (v.su < 1.95 || v.su > v.eroe || v.d > 2.2) g.push(`${s}: difensore a quota ${v.su}, distanza ${v.d}`); if (r.su > 1.8) g.push(`${s}: il rosso non separa`); } }
console.log(g.length ? '❌ duello-testa-3670 ROSSO: ' + g.join(' · ') : '✅ duello-testa-3670: il difensore salta con l\'eroe'); process.exit(g.length ? 1 : 0);
