#!/usr/bin/env node
/* [giro 3323 · PO-3550, Antonio 28/12 «Migliora l'abbraccio, sembrano manichini»] Guardiano dell'abbraccio allo scambio di maglia.
   Misura sullo scambio vero (stessa messa in scena di misura-1025, passo fisso 1/60 s) nella finestra dell'abbraccio pieno (7,4-7,9 s):
     S  ogni mano dei due sta SULLA SCHIENA dell'altro: oltre il petto dell'altro di almeno 2 cm (misurato 3,8 cm al minimo, rosso -2,7) (prima: mani davanti/di lato, -0,15);
     A  nessuna mano all'altezza della testa dell'altro: almeno 14 cm sotto (prima: avambraccio agganciato al collo, gomito sopra la testa);
     B  una mano alta (spalle/scapole) e una bassa (vita): quote diverse di almeno 8 cm per ciascuno;
     F  nessuna mano sulla faccia dell'altro (>= 0,22 u dalla testa);
     P  (28/12, «restano poco naturali») mezzo passo: ciascuno porta avanti il piede destro di 5-25 cm, il sinistro resta fermo (<= 1,5 mm);
     M  (giro 3324) la maglia si sfila arrotolandosi e si infila scendendo: almeno 8 quote intermedie in ciascun verso (rosso CPM_ROSSO=3324 = __CPM_NO_G3324: sparisce e compare);
     C  (giro 3324) nel passaggio di mano le due maglie stanno ad almeno 25 cm (prima si attraversavano al centro); anche C deve cadere col rosso 3324;
     D  (giro 3325) nessun braccio dentro il busto dell'altro oltre 9 cm fra 6,8 e 8,6 s; rosso CPM_ROSSO=3325 (__CPM_NO_G3325) deve far cadere D;
     V  le mani non saltano (velocita' massima dopo la messa in scena <= 4 u/s, la soglia di scambio-1031).
   Verde: tutto rispettato. Rosso `CPM_ROSSO=1` (bandiera __CPM_NO_G3323 = abbraccio del giro 1580): deve fallire S o A. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { misuraScambio } from './misura-1025.mjs';
const ROSSO = !!process.env.CPM_ROSSO, R3324 = process.env.CPM_ROSSO === '3324', R3325 = process.env.CPM_ROSSO === '3325', R3691 = process.env.CPM_ROSSO === '3691', SP = !(R3691 || R3325 || (ROSSO && !R3324));/* [giro 3691] nel gioco c'e' la stretta: S A B (mani sulla schiena) valgono per l'abbraccio, che resta solo nei rossi */
const T0 = 7.4, T1 = 7.9;
const srv = await startServer(); const b = await launchBrowser();
let esito = 1;
try {
  const R = await misuraScambio(b, srv.address().port, { raw: true, flag: ['__CPM_PEN3325', ...(R3691 ? ['__CPM_NO_G3691'] : R3325 ? ['__CPM_NO_G3325','__CPM_NO_G3691'] : R3324 ? ['__CPM_NO_G3324'] : ROSSO ? ['__CPM_NO_G3323','__CPM_NO_G3691'] : [])], extra: p => p.evaluate(() => ({ ...(window.__CPM_RIV3324 || { via: [], veste: [] }), pen: window.__CPM_P3325 || [] })) });
  const W = R.raw.filter(r => r[0] >= T0 && r[0] <= T1 && r[2] === 'abbraccio' && r[3] && r[4]);
  const d3 = (a, c) => Math.hypot(a[0] - c[0], a[1] - c[1], a[2] - c[2]);
  let sMin = 9, aMin = 9, bMin = 9, fMin = 9;
  for (const r of W) for (const [A, B] of [[r[3], r[4]], [r[4], r[3]]]) {
    const ax = B.pe[0] - A.pe[0], az = B.pe[2] - A.pe[2], n = Math.hypot(ax, az) || 1;
    for (const k of ['hl', 'hr']) { const h = A[k];
      sMin = Math.min(sMin, ((h[0] - B.pe[0]) * ax + (h[2] - B.pe[2]) * az) / n);
      aMin = Math.min(aMin, B.te[1] - h[1]); fMin = Math.min(fMin, d3(h, B.te)); }
    bMin = Math.min(bMin, Math.abs(A.hl[1] - A.hr[1]));
  }
  /* P passo: nell'abbraccio ciascuno porta avanti il piede destro di 5-25 cm, il sinistro resta fermo (<= 1,5 mm) */
  let pMin = 9, pMax = 0, sx = 0;
  for (const bi of [3, 4]) { const v = R.raw.filter(r => r[0] >= 0.03 && r[bi] && r[bi].foot_r); if (!v.length) { pMin = 0; continue; }
    let m = 0; for (const r of v) { m = Math.max(m, d3(r[bi].foot_r, v[0][bi].foot_r)); if (r[bi].foot_l) sx = Math.max(sx, d3(r[bi].foot_l, v[0][bi].foot_l)); }
    pMin = Math.min(pMin, m); pMax = Math.max(pMax, m); }
  /* M (giro 3324) la maglia si sfila e si infila a poco a poco: almeno 8 quote intermedie diverse in ciascun verso */
  const X = R.extra || { via: [], veste: [] }, mid = (L, a, z) => new Set(L.filter(v => v > a && v < z)).size;
  const mVia = mid(X.via, 0.4, 0.95), mVeste = mid(X.veste, 0.25, 0.95);
  /* C (giro 3324) nel passaggio le due maglie viaggiano su due corsie: i loro punti di presa restano ad almeno 25 cm */
  let cMin = 9, nC = 0; for (const r of R.raw) { if (r[0] < 4.35 || r[0] > 4.95 || !r[5] || !r[5].st || r[5].st.length < 2) continue; const m = c => [(c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2, (c[0][2] + c[1][2]) / 2]; cMin = Math.min(cMin, d3(m(r[5].st[0]), m(r[5].st[1]))); nC++; }
  /* D (giro 3325, Antonio 29/12 «Il braccio attraversa il corpo dell'altro») nessun braccio entra nel busto dell'altro piu' di 9 cm fra 6,8 e 8,6 s
     (misurato sulla pelle attorno allo scheletro; una mano appoggiata sulla schiena legge 3-4 cm). Versione del 29/12 mattina: 13 cm */
  let dMax = -9, nD = 0, dDove = ''; for (const [t, a, o] of (X.pen || [])) { if (t < 6.8 || t > 8.6) continue; for (const [chi, L] of [['eroe', a], ['avv', o]]) if (Array.isArray(L)) { nD++; for (const [l, d] of L) if (d > dMax) { dMax = d; dDove = `${chi}-${l} a ${t}`; } } }
  const V = R.saltoScena ?? 99;
  const c = { S: sMin >= 0.02, A: aMin >= 0.14, B: bMin >= 0.08, F: fMin >= 0.22, V: V <= 4, P: pMin >= 0.05 && pMax <= 0.25 && sx <= 0.0015, M: mVia >= 8 && mVeste >= 8, C: nC >= 20 && cMin >= 0.25, D: nD >= 100 && dMax <= (SP ? 0.05 : 0.09) };
  if (SP) { c.S = true; c.A = true; c.B = true; }
  const f = x => x.toFixed(3);
  console.log(`campioni ${W.length} (t ${T0}-${T1}) · S mani oltre il petto min ${f(sMin)} · A sotto la testa min ${f(aMin)} · B dislivello min ${f(bMin)} · F faccia min ${f(fMin)} · V ${V} · P passo ${f(pMin)}-${f(pMax)} sinistro ${(sx*1000).toFixed(2)} mm · M quote via ${mVia} veste ${mVeste} · C corsie min ${f(cMin)} (${nC}) · D braccio dentro max ${f(dMax)} (${dDove}, ${nD})`);
  const ok = W.length >= 20 && Object.values(c).every(Boolean);
  if (!(W.length >= 20)) console.log('NON GIUDICATO: troppo pochi campioni nell\'abbraccio');
  if (R3691) { esito = (W.length >= 20 && nD >= 100 && dMax > 0.05) ? 0 : 1; console.log(`braccio ROSSO 3691 (__CPM_NO_G3691 = abbraccio): ${esito ? 'NON cade (male)' : 'cade come deve'} · braccio dentro ${f(dMax)} (tetto della stretta 0.05)`); }
  else if (R3325) { esito = (W.length >= 20 && nD >= 100 && !c.D) ? 0 : 1; console.log(`braccio ROSSO 3325 (__CPM_NO_G3325): ${esito ? 'NON cade (male)' : 'cade come deve'} · ${JSON.stringify(c)}`); }
  else if (R3324) { esito = (W.length >= 20 && !c.M && !c.C) ? 0 : 1; console.log(`braccio ROSSO 3324 (__CPM_NO_G3324): ${esito ? 'NON cade (male)' : 'cade come deve'} · ${JSON.stringify(c)}`); }
  else if (ROSSO) { esito = (W.length >= 20 && (!c.S || !c.A)) ? 0 : 1; console.log(`braccio ROSSO (__CPM_NO_G3323): ${esito ? 'NON cade (male)' : 'cade come deve'} · ${JSON.stringify(c)}`); }
  else { esito = ok ? 0 : 1; console.log(`braccio VERDE: ${ok ? 'verde' : 'ROSSO'} · ${JSON.stringify(c)}`); }
} finally { await b.close().catch(() => {}); srv.close(); }
process.exit(esito);
