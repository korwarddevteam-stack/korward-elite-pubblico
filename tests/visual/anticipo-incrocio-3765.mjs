#!/usr/bin/env node
/* [giro 3765 · PO-3992] ANTICIPO VINTO IN PIEDI: IL BATTUTO NON COPRE L'EROE. Partita vera a passo fisso, corpi accesi: seme 610 hl 2, «Anticipa sul primo controllo» riuscito su Okoro.
   Corpi disegnati fra 0,5 e 2 s dalla scelta (la camera sta a z positiva): quando Okoro incrocia l'eroe (meno di 0,45 u lungo il campo) si misura da che lato passa. Verde: sempre dietro (z sotto -0,4) e mai sotto 0,6 u dall'eroe (misurato 0,71-0,82).
   Rosso (__CPM_NO_G3765): passa davanti (z sopra 0,4). Nel gioco di prima il lato dipendeva da dove rimbalzava il pallone, che col carico cambia: il rosso si ripete fino a 3 volte, basta una; il verde si gioca una volta sola.
   Meno di 20 fotogrammi o nessun incrocio = non giudicato = rosso. ~60 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__CC65=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),e=L.find(q=>q.proc._isHero),h=e.root.position,A=window.__CC65;if(!A.length||A[A.length-1].n!==n)A.push({n,sc,x:h.x,z:h.z,t:(n-t0)/1000,o:L.filter(q=>q!==e&&!q._isGk&&!q._isRef).map(q=>[q.proc._nf||'',q.root.position.x-h.x,q.root.position.z-h.z])});
}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ai3765-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '610', CPM_HL: '2', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '260000', CPM_ARRAY: '__CC65', CPM_FLAGS: rosso ? '__CPM_NO_G3765' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 2 && a.t > 0.5 && a.t < 2); let min = 9, n = 0, z = null;
    for (const f of F) { const w = f.o.find(o => /Okoro/.test(o[0])); if (!w) continue; n++; min = Math.min(min, Math.hypot(w[1], w[2])); if (Math.abs(w[1]) < 0.45) z = z === null ? w[2] : Math.max(z, w[2]); }
    fine(n < 20 || z === null ? null : { n, z: +z.toFixed(2), min: +min.toFixed(2) }); }); });
let [v, r] = await Promise.all([gira(0), gira(1)]); for (let k = 1; k < 3 && !(r && r.z > 0.4); k++) { console.log(`rosso ripetuto (${k + 1} di 3), prima ${JSON.stringify(r)}`); r = await gira(1); }
console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.z > -0.4) g.push(`il battuto incrocia l'eroe a z ${v.z}, non dietro`); if (v.min < 0.6) g.push(`passa a ${v.min} u dall'eroe`); if (r.z < 0.4) g.push('il rosso non separa'); }
console.log(g.length ? '❌ anticipo-incrocio-3765 ROSSO: ' + g.join(' · ') : "✅ anticipo-incrocio-3765: il battuto passa dietro l'eroe"); process.exit(g.length ? 1 : 0);
