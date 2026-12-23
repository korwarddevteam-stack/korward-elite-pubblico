#!/usr/bin/env node
/* [giri 1610-1611 · PO-1837/1838, Antonio 23/12 «al movimento del braccio e relativa posizione umana, in molte scene sembrano contorcersi»]
   GUARDIANO DEL BRACCIO CHE NON TREMA E DELLA CORSA CHE NON SI FERMA, nella scena del ritiro (corpi in piedi e corpi che corrono), con la sonda a
   passi di 1/30 s braccia-passi-1610.mjs. Tre bracci in parallelo:
   VERDE: nessun gomito di lato o all'indietro (piega oltre 15 gradi, asse contro la moda del corpo) e nessun colpo di fermo nella falcata.
   ROSSO A __CPM_NO_G1610 (con __CPM_NO_G1614: la spalla del giro 1614 da sola ne toglie quasi tutti): il gomito quasi disteso prende un piano a caso -> gomiti fuori cerniera (>= 10 fotogrammi).
   ROSSO B __CPM_NO_G1611: la clip che gira in tondo sta ferma 1/24 s a ogni giro -> braccia ferme un fotogramma in mezzo alla corsa (>= 10). */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser();
const corsa = (eti, flag) => apri(b, srv.address().port, 'ritiro', { sec: 6, eti: '-g' + eti, flag });
const E = await Promise.all([corsa('v', []), corsa('a', ['__CPM_NO_G1610', '__CPM_NO_G1614']), corsa('b', ['__CPM_NO_G1611'])]); await b.close(); srv.close();
const ang = (p, q) => Math.acos(Math.max(-1, Math.min(1, p.reduce((s, x, i) => s + x * q[i], 0) / (Math.hypot(...p) * Math.hypot(...q))))) * 180 / Math.PI;
const giudica = r => { const R = (r.righe || []).filter(x => x.length > 31), g = {}; for (const x of R) (g[x[1] + '|' + x[2]] = g[x[1] + '|' + x[2]] || []).push(x);
  let storti = 0, piegati = 0, fermi = 0, inCorsa = 0; for (const k in g) { const A = g[k], P = A.filter(x => x[9] > 15); piegati += P.length;
    if (P.length >= 5) { let best = null, bs = -1; for (const c of P) { let s = 0; for (const x of P) if (c[21] * x[21] + c[22] * x[22] + c[23] * x[23] > 0.8) s++; if (s > bs) { bs = s; best = c; } } for (const x of P) if (best[21] * x[21] + best[22] * x[22] + best[23] * x[23] < 0.57) storti++; }
    const v = A.slice(1).map((c, i) => c[0] - A[i][0] > 0.05 ? null : ang(A[i].slice(15, 18), c.slice(15, 18)) + ang(A[i].slice(18, 21), c.slice(18, 21)));
    for (let i = 1; i < v.length - 1; i++) if (v[i - 1] > 6 && v[i + 1] > 6) { inCorsa++; if (v[i] < 1) fermi++; } }
  return { righe: R.length, corpi: new Set(R.map(x => x[1])).size, piegati, storti, inCorsa, fermi, pe: (r.pe || []).length }; };
const [V, A, B] = E.map(giudica); for (const [n, x] of [['verde', V], ['rosso A', A], ['rosso B', B]]) console.log(`  ${n}: ${JSON.stringify(x)}`);
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.righe >= 6000 && V.corpi >= 20 && V.piegati >= 1000 && V.inCorsa >= 300 && !V.pe, `VERDE giudicato: righe ${V.righe}, corpi ${V.corpi}, gomiti piegati ${V.piegati}, fotogrammi in corsa ${V.inCorsa}, errori ${V.pe}`);
ok(V.storti === 0, `VERDE cerniera: gomiti di lato o all'indietro ${V.storti} (0)`);
ok(V.fermi === 0, `VERDE falcata: fotogrammi fermi in mezzo alla corsa ${V.fermi} (0)`);
ok(A.righe >= 6000 && A.storti >= 10, `ROSSO A __CPM_NO_G1610 cade: gomiti storti ${A.storti} (>= 10)`);
ok(B.righe >= 6000 && B.fermi >= 10, `ROSSO B __CPM_NO_G1611 cade: fotogrammi fermi ${B.fermi} (>= 10)`);
console.log(why.length ? '\n❌ BRACCIA-1610: FALLITO' : '\n✅ BRACCIA-1610: verde e rossi come attesi');
console.log(`BRACCI verde+rossoA+rossoB · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
