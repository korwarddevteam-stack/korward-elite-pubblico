#!/usr/bin/env node
/* [giro 2013 · PO-2240] GUARDIANO: nella camminata della presentazione la gamba non salta un pezzo del passo. Metro: suole vere di piedi-1716.mjs,
   orologio a passi (un campione ogni 1/15 s). Di ogni piede si prende il punto di suola che si e' mosso MENO fra due campioni; la velocita' massima
   dipende da quali fotogrammi capitano nel campione (verde 5,2-6,1 m/s, rosso 7,2-8,4), quindi si giudicano il tetto e il rapporto fra i due bracci,
   che campionano gli stessi istanti: verde <= 6,6 e rosso almeno 1,2 volte il verde. La strada camminata deve esserci (oltre 2 m), o la scena non si
   e' vista. Lo striscio a terra lo giudica passi-1718. Rosso __CPM_NO_G2013. */
import { misura } from './piedi-1716.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const MAX = 6.6, srv = await startServer(), b = await launchBrowser();
const giro = async rosso => { const m = await misura(b, srv.address().port, 'presentazione', { sec: 9, flag: rosso ? ['__CPM_NO_G2013'] : [], eti: rosso ? '-g2013r' : '-g2013v' }); let v = 0, a = 0, via = 0;
  for (const o of m.grezzi) for (let i = 1; i < o.r.length; i++) { const r = o.r[i], p = o.r[i - 1], dt = (r[0] - p[0]) / 1000; if (!r[1] || !p[1] || dt <= 0 || dt > 0.08) continue; const bac = Math.hypot(r[2] - p[2], r[4] - p[4]) / o.m1; if (bac / dt > 9) continue; via += bac;
    for (const l of [0, 1]) { let d = 1e9; for (let k = 0; k < 16; k++) { const j = 5 + l * 48 + k * 3; d = Math.min(d, Math.hypot(r[j] - p[j], r[j + 2] - p[j + 2]) / o.m1); } if (d / dt > v) { v = d / dt; a = (r[0] - o.r[0][0]) / 1000; } } }
  return { v: +v.toFixed(2), a: +a.toFixed(1), via: +via.toFixed(2), corpi: m.grezzi.length, err: m.err }; };
const [V, R] = await Promise.all([giro(false), giro(true)]); await b.close(); srv.close(); const er = [];
if (V.err || !(V.via > 2)) er.push('verde non misurato'); if (R.err || !(R.via > 2)) er.push('rosso non misurato');
if (V.v > MAX) er.push(`verde: un piede scatta a ${V.v} m/s`); if (R.v < 1.2 * V.v) er.push(`rosso non rosso: ${R.v} m/s`);
console.log(`verde ${JSON.stringify(V)}\nrosso ${JSON.stringify(R)}\n${er.length ? '❌ ' + er.join(' · ') : '✅'} passo-2013: piede piu' veloce ${V.v} m/s (rosso ${R.v})`); process.exit(er.length ? 1 : 0);
