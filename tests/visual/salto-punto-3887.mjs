#!/usr/bin/env node
/* [giro 3887 PO-4114] GUARDIANO «all'apertura della scena il pallone si sposta solo a nero pieno, anche quando nasce lontano dall'eroe».
   Dal giro 1283 nelle scene di cross, angolo e servizio il pallone nasce sul punto della scena; la regola che aspetta il nero (1231/1289) misurava invece la distanza dal pallone di prima
   e lo lasciava saltare scoperto. Partite vere (misura-758), pallone di prima provocato in entrambi i bracci (__CPM_PROV3887), taglio d'ingresso del 1979 spento perche' copre lui lo scatto.
     verde: nessuno spostamento scoperto · rosso (__CPM_NO_G3887): almeno uno (misurato 33 u a nero 0).
   [giro 3889] nel verde, mentre lo scatto aspetta il nero, il pallone lontano ce lo porta la regola del velo (1565/2372, giudicata da velo-nero-2372) o il ri-taglio a nero: vale come spostamento avvenuto,
   prima il verde usciva «non giudicato» quasi sempre. Il verde gioca almeno quattro scene (il difetto nasce dalla seconda in poi) e finche' ne vede due, il rosso finche' vede uno scatto scoperto.
   Si giudicano i soli spostamenti del pallone (almeno 2 nel verde): i ri-tagli dei corpi, che sul runner potevano non capitare in cinque scene (uscita 2 della sonda), li giudica salto-scena-1231. */
import { spawn } from 'node:child_process';
const gira = no => new Promise(fine => { let t = ''; const p = spawn(process.execPath, ['misura-758.mjs'], { cwd: import.meta.dirname, env: { ...process.env, CPM_CPU: process.env.CPM_CPU || '2', CPM_BUDGET_MS: process.env.CPM_BUDGET_MS || '420000', CPM_PALLE: no ? '1' : '2', CPM_SCENE_MIN: no ? '1' : '4', CPM_PALLE_SCOP: no ? '1' : '', CPM_LENTO: no ? '' : '1', CPM_FLAGS: '__CPM_PROV3887,__CPM_NO_G1979' + (no ? ',__CPM_NO_G3887' : '') } });
  p.stdout.on('data', d => { t += d; }); p.on('close', c => fine({ c, t, scop: +((t.match(/SCOPERTI (\d+)/) || [])[1] ?? -1), palla: (t.match(/scatto pallone|portato dal velo/g) || []).length + [...t.matchAll(/ri-taglio corpi ·\s+([\d.]+) u/g)].filter(q => +q[1] >= 2).length })); });
const [V, R] = await Promise.all([gira(0), gira(1)]), g = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: ${x.palla} spostamenti del pallone, ${x.scop} scoperti (uscita ${x.c})\n` + x.t.split('\n').filter(q => /scatto pallone|portato dal velo|macchina lenta|SCOPERTO|errori/.test(q)).slice(0, 10).join('\n'));
if (V.scop < 0) g.push('verde non giudicato'); else if (V.scop) g.push(`verde: ${V.scop} spostamenti scoperti`);
if (V.palla < 2) g.push(`verde non giudicato: ${V.palla} spostamenti del pallone (servono 2)`); if (!(R.scop >= 1)) g.push('rosso: il difetto non si vede');
console.log(g.length ? '❌ salto-punto-3887\n  · ' + g.join('\n  · ') : '✅ salto-punto-3887 (verde + rosso)'); process.exit(g.length ? 1 : 0);
