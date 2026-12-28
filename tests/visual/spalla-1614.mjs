#!/usr/bin/env node
/* [giro 1614 · PO-1841, Antonio 23/12 «al movimento del braccio e relativa posizione umana, in molte scene sembrano contorcersi»]
   GUARDIANO DELLA SPALLA CHE NON SCATTA, sulla parata (tetto del pullman e tifosi lungo la via), sonda a passi di 1/30 s braccia-passi-1610.mjs.
   COLPO = l'omero o l'avambraccio va oltre 15 gradi da una parte e nel fotogramma dopo torna dov'era (fra il prima e il dopo meno di 8 gradi).
   VERDE: nessun colpo in 26 secondi. ROSSO __CPM_NO_G1614: la spalla alta scende o non scende a seconda di un soffio, e il gomito salta (>= 3). */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
const srv = await startServer(), b = await launchBrowser();
const E = await Promise.all([['v', []], ['r', ['__CPM_NO_G1614']]].map(([e, flag]) => apri(b, srv.address().port, 'parata', { sec: 26 /* [giro 3395] era 9: col braccio di oggi il rosso scatta di rado, 1-2 volte in 9 s, 4-5 in 26 */, eti: '-g1614' + e, flag }))); await b.close(); srv.close();
const ang = (p, q) => Math.acos(Math.max(-1, Math.min(1, p.reduce((s, x, i) => s + x * q[i], 0) / (Math.hypot(...p) * Math.hypot(...q))))) * 180 / Math.PI;
const giudica = r => { const R = (r.righe || []).filter(x => x.length > 31), g = {}; for (const x of R) (g[x[1] + '|' + x[2]] = g[x[1] + '|' + x[2]] || []).push(x);
  let colpi = 0, max = 0; const chi = new Set(); for (const k in g) { const A = g[k]; for (let i = 1; i < A.length - 1; i++) { if (A[i + 1][0] - A[i - 1][0] > 0.08) continue;
    for (const s of [15, 18]) { const v = j => A[j].slice(s, s + 3), d1 = ang(v(i - 1), v(i)), d2 = ang(v(i), v(i + 1)); if (d1 > 15 && d2 > 15 && ang(v(i - 1), v(i + 1)) < 8) { colpi++; max = Math.max(max, d1); chi.add(k); break; } } } }
  return { righe: R.length, corpi: new Set(R.map(x => x[1])).size, colpi, max: +max.toFixed(1), braccia: chi.size, pe: (r.pe || []).length }; };
const [V, R] = E.map(giudica); console.log('  verde: ' + JSON.stringify(V)); console.log('  rosso: ' + JSON.stringify(R));
const why = []; const ok = (c, m) => { console.log((c ? 'OK   ' : 'NO   ') + m); if (!c) why.push(m); };
ok(V.righe >= 12000 && V.corpi >= 20 /* quanti tifosi si contano dipende da dove comincia la via: 20-51 */ && !V.pe, `VERDE giudicato: righe ${V.righe}, corpi ${V.corpi}, errori ${V.pe}`);
ok(V.colpi === 0, `VERDE: colpi di un fotogramma ${V.colpi} (0)`);
ok(R.righe >= 12000 && R.colpi >= 3, `ROSSO __CPM_NO_G1614 cade: colpi ${R.colpi} (>= 3), fino a ${R.max} gradi`);
console.log(why.length ? '\n❌ SPALLA-1614: FALLITO' : '\n✅ SPALLA-1614: verde e rosso come attesi');
console.log(`BRACCI verde+rosso · MOTIVO ${why.length ? why.join(' · ') : 'nessuno'}`);
process.exit(why.length ? 1 : 0);
