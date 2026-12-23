#!/usr/bin/env node
/* GUARDIANO giro 1232 (PO-1459, «portiere che a volte parte in ritardo col tuffo»): sul gol, se il portiere sta sulla linea del pallone
   e il tuffo parte troppo tardi per spostarlo, il pallone non gli passa attraverso il corpo ma a lato (src/12, decisione del giro 702).
   Partita vera, corpi accesi (misura-410-vere.mjs, seme 13: la scena 6 e' il passaggio in rete in cui il difetto e' stato misurato,
   pallone a 0,46-0,53 u dal bacino visibile con tre partite insieme). Il caso dipende dai fotogrammi al secondo, quindi si PROVOCA:
   __CPM_PROV1232 mette il portiere a 0,15 u dalla linea del pallone e il suo tuffo non lo sposta di lato.
   VERDE (__CPM_PROV1232): pallone ad almeno 1,3 u dal bacino visibile sul gol della scena 6 (seme 13) e, dal giro 1447, sul gol da cross della scena 1 del seme 2.
   ROSSO (__CPM_PROV1232 + __CPM_NO_G1232P): sotto 1,3 u (misurato 1,0: il corpo si sposta solo con la clip).
   [giro 1447 PO-1674] Su GitHub la partita del seme 13 arrivava solo alla scena 4 nei 540 s: «scena 6 non trovata» a ogni treno. Ora
   seme 2, scena 1 (cross e gol, raggiunta in ~3 minuti), che e' anche il caso del portiere accanto al palo (z -2,82, palo -3,35):
   misurato verde 1,39 u col margine 1,7 (ora 2,0), rosso __CPM_NO_G1447 0,50, rosso __CPM_NO_G1232P 0,01.
   Scena non trovata = NON GIUDICATO = rosso. I due bracci girano insieme (~10 minuti). */
import { spawn } from 'node:child_process';
const SOGLIA = 1.3;
const corri = (flag) => new Promise((res) => {
  const p = spawn(process.execPath, ['misura-410-vere.mjs'], { cwd: new URL('.', import.meta.url).pathname,
    env: { ...process.env, CPM_SEMI: '2', CPM_PAR: '1', CPM_TETTO: process.env.CPM_TETTO || '360', CPM_FLAG: flag } });
  let out = ''; p.stdout.on('data', d => out += d); p.stderr.on('data', d => out += d);
  p.on('close', () => { const r = out.split('\n').find(l => l.startsWith('JSON702 ')); let g = null;
    try { g = (JSON.parse(r.slice(8)).gol || []).find(o => o.sd === 2 && o.hk === 1); } catch (e) {}
    res({ g, coda: out.slice(-1500) }); });
});
const [V, R] = await Promise.all([corri('__CPM_PROV1232'), corri('__CPM_PROV1232,__CPM_NO_G1232P')]);
const esiti = []; let ok = true;
if (!V.g) { console.log(V.coda); esiti.push('❌ verde: gol della scena 1 (seme 2) non trovato (non giudicato)'); ok = false; }
else { const p = V.g.vis >= SOGLIA; ok = ok && p; esiti.push(`${p ? '✅' : '❌'} verde: pallone a ${V.g.vis} u dal bacino visibile (serve >= ${SOGLIA}) · tuffo ${V.g.ct} s al contatto`); }
if (!R.g) { console.log(R.coda); esiti.push('❌ rosso: gol della scena 1 (seme 2) non trovato (non giudicato)'); ok = false; }
else { const p = R.g.vis < SOGLIA; ok = ok && p; esiti.push(`${p ? '✅' : '❌'} rosso __CPM_NO_G1232P: pallone a ${R.g.vis} u dal bacino visibile (${p ? 'il difetto si vede' : 'il difetto NON si vede'})`); }
for (const e of esiti) console.log(e);
console.log(ok ? '✅ portiere-1232 verde (e il rosso si vede)' : '❌ portiere-1232 rosso');
process.exit(ok ? 0 : 1);
