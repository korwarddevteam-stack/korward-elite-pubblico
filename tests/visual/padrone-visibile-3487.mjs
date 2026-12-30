#!/usr/bin/env node
/* [giro 3487 · PO-3714] VINTA LA CHIUSURA, SI VEDE IL COMPAGNO CHE PORTA VIA IL PALLONE. Partita vera a passo fisso, corpi accesi: seme 513 hl 1 «Chiusura immediata» riuscita, il pallone va a un compagno alle spalle dell'eroe.
   Fra 1,3 e 3 s dalla scelta: quota dei fotogrammi in cui chi ha il pallone (corpo entro 1,4 u) e' disegnato, e distanza massima fra eroe e pallone. Verde: almeno 75% (il pallone vinto non rimbalza sempre uguale: 84-100%; sotto 2,2 u dall'obiettivo chi copre il quadro resta spento, ed e' giusto).
   Rosso (__CPM_NO_G3487, e dal giro 3765 anche __CPM_NO_G3765: con la strada nuova dell'eroe il compagno non finisce piu' attaccato alla camera e il difetto non si presenta): sotto 30% (misurato 2-12%). La distanza fra eroe e pallone si stampa e non si giudica: balla di 1 u da una volta all'altra. Meno di 30 fotogrammi col pallone di qualcuno = non giudicato = rosso. ~45 s. */
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { spawn } from 'node:child_process';
const LETTORE = `(()=>{window.__PV87=[];let sc=0,pf='',t0=0;const T=window.requestAnimationFrame;window.requestAnimationFrame=f=>T(t=>{const r=f(t);try{const ph=window.__CPM_PHASE&&window.__CPM_PHASE(),n=performance.now();if(ph!==pf){if(ph==='hl_intro')sc++;t0=n;pf=ph;}
if(ph==='hl_result'){const L=window.__CPM_AV1029().filter(q=>q&&q.proc&&q.root),h=L.find(q=>q.proc._isHero).root.position,b=window.__CPM_G96().bw,A=window.__PV87;let d=99,v=0;for(const q of L){if(q.proc._isHero)continue;const e=Math.hypot(q.root.position.x-b[0],q.root.position.z-b[2]);if(e<d){d=e;v=q.root.visible?1:0;}}
if(!A.length||A[A.length-1].n!==n)A.push({n,sc,t:(n-t0)/1000,d,v,e:Math.hypot(h.x-b[0],h.z-b[2])});}}catch(e){}return r;});})();`;
const gira = rosso => new Promise(fine => { const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pv3487-'));
  const p = spawn(process.execPath, ['film-1700.mjs'], { cwd: import.meta.dirname, stdio: 'ignore', env: { ...process.env, CPM_INIT: LETTORE, CPM_OUT: dir, CPM_SEME: '513', CPM_HL: '1', CPM_POLITICA: '7', CPM_OGNI: '0', CPM_W: '200', CPM_H: '390', CPM_TETTO: '200000', CPM_ARRAY: '__PV87', CPM_FLAGS: rosso ? '__CPM_NO_G3487,__CPM_NO_G3765' : '' } });
  p.on('exit', () => { let A = []; try { A = JSON.parse(fs.readFileSync(dir + '/array.json')); } catch (e) {} fs.rmSync(dir, { recursive: true, force: true });
    const F = A.filter(a => a.sc === 1 && a.t >= 1.3 && a.t <= 3), P = F.filter(a => a.d < 1.4); if (P.length < 30) return fine(null);
    fine({ n: P.length, visto: Math.round(100 * P.filter(a => a.v).length / P.length), lontano: +Math.max(...F.map(a => a.e)).toFixed(1) }); }); });
const [v, r] = await Promise.all([gira(0), gira(1)]); console.log(`verde ${JSON.stringify(v)} · rosso ${JSON.stringify(r)}`);
const g = []; if (!v || !r) g.push('non giudicato'); else { if (v.visto < 75) g.push(`chi ha il pallone si vede solo nel ${v.visto}% dei fotogrammi`); if (r.visto > 30) g.push('il rosso non separa'); }
console.log(g.length ? '❌ padrone-visibile-3487 ROSSO: ' + g.join(' · ') : '✅ padrone-visibile-3487: il compagno col pallone si vede'); process.exit(g.length ? 1 : 0);
