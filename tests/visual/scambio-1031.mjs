#!/usr/bin/env node
/* [giro 1031 PO-1221, Antonio 16/12 09:07 «Lo scambio delle maglie e' ancora brutto da vedere, poco realistico e fluido, sembrano robot e la
   maglia sembra di marmo [...] lo scambio delle maglie lo farei un po' piu' raro» · 09:15 «i giocatori camminano sul posto, devono stare fermi
   con i piedi»] GUARDIANO DELLO SCAMBIO DI MAGLIA VERO (corpi 3D accesi, 412x915).
   Usa la sonda misura-1025.mjs (scambio armato sul banco, fischio 2-1, scena a passo fisso 1/60 s, ossa e piedi dei due corpi e punti delle
   due maglie di stoffa a ogni fotogramma: testimone __CPM_F1025).
   VERDE (gioco) pretende:
     P  piedi fermi: dal primo fotogramma dopo lo stacco d'apertura alla fine, nessun piede (caviglia e punta, 8 punti) si sposta di piu' di
        PIEDI_MAX mm;
     F  fluidita': nessuna mano oltre SALTO_MAX u/s fra due fotogrammi (esclusi i primi 0,1 s);
     S  la maglia e' stoffa: due maglie di stoffa in mano dal momento in cui si tolgono a quando si infilano (>= 100 fotogrammi), che pendono
        (orlo >= PENDE_MIN sotto le spalle), si piegano (fra il tratto spalle-meta' e meta'-orlo almeno PIEGA_MIN gradi) e oscillano nel
        passaggio (l'orlo percorre >= ONDA_MIN u fra t 4,35 e 4,95);
     V  il corpo e' vivo: prima della stretta, a piedi fermi, il petto si muove (respiro, peso) di almeno VITA_MIN mm;
     R  piu' raro: su due stagioni in cui OGNI settimana sarebbe buona per uno scambio, al massimo RARO_MAX scambi a stagione, mai due a meno
        di 6 settimane, e lo stesso sorteggio due volte (_raro1031, hashStr).
   ROSSO (window.__CPM_NO_G1031, letto al caricamento: gesti, distanze, sagoma piatta e frequenza del giro 1025) deve fallire P, F, S e R.
   ROSSO1815 (__CPM_NO_G1815, giro 1815): la correzione del gomito si somma a ogni fotogramma e le braccia mulinano prima e durante la stretta: deve fallire F.
   [giro 3912] S pretende anche che le due maglie siano quelle vere dei due; rosso __CPM_NO_G3912 (dentro ROSSO1818).
   ROSSO1818 (__CPM_NO_G1818, giro 1818): la maglia gia' sopra il capo resta in volo distesa per tre decimi: deve cadere «pende».
   CPM_SOLO=verde|rosso|rosso1815|rosso1818 per un braccio solo. Foto: out/misura-1025/{verde1031,rosso1031}-{3_7,4_65,7_8}-412.png. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { misuraScambio } from './misura-1025.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SOLO = process.env.CPM_SOLO || '';
/* soglie fissate dopo la misura (rapporto del giro 1031): piedi 0,9 mm mentre ci si sporge nell abbraccio, 0,4 prima (prima fino a 1.900), salto 2,8 u/s (prima 5,6), orlo 0,5-0,7 sotto le spalle */
const PIEDI_MAX = 1.5, SALTO_MAX = 4.0, PENDE_MIN = 0.3, PIEGA_MIN = 10, ONDA_MIN = 0.1, VITA_MIN = 3, RARO_MAX = 7;
const d3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const ang = (u, v) => { const d = u[0] * v[0] + u[1] * v[1] + u[2] * v[2], n = Math.hypot(...u) * Math.hypot(...v); return n > 1e-9 ? Math.acos(Math.max(-1, Math.min(1, d / n))) * 180 / Math.PI : 0; };

/* il sorteggio dello scambio, nella pagina: due stagioni, ogni settimana buona */
const raro = page => page.evaluate(() => { if (typeof _raro1031 !== 'function') return { assente: true };
  const giro = () => { const L = [], per = {}; for (let s = 1; s <= 2; s++) for (let w = 1; w <= 38; w++) if (_raro1031(L, s, w, 'club-' + (w % 9) + '|cup', false)) { L.unshift({ s, w }); per[s] = (per[s] || 0) + 1; }
    let gap = 99; for (let i = 0; i + 1 < L.length; i++) if (L[i].s === L[i + 1].s) gap = Math.min(gap, L[i].w - L[i + 1].w); return { per, gap, firma: L.map(x => x.s + ':' + x.w).join(',') }; };
  const a = giro(), b = giro(); return { per: a.per, gap: a.gap, uguale: a.firma === b.firma }; });

/* [giro 3323, Antonio 28/12 «I video degli abbracci restano poco naturali»] nell'abbraccio ognuno fa mezzo passo avanti col piede destro
   (t 6,6-8,8) e poi lo riporta: quel piede in quel tratto lo giudica abbraccio-3323 (passo), qui resta fermo tutto il resto. */
const PASSO3323 = !process.env.CPM_NO_PASSO3323;
function giudica(R) {
  const ko = [], L = R.raw || [], N = {};
  if (!(R.fotogrammi > 300) || !(R.tMax >= 8.6)) ko.push(`P: scena non giocata fino in fondo (${R.fotogrammi} fotogrammi, t ${R.tMax}) — non giudicato`);
  /* P */
  let piedi = 0, nP = 0; for (const bi of [3, 4]) { const v = L.filter(r => r[0] >= 0.03 && r[bi] && r[bi].foot_l); if (!v.length) continue;
    for (const k of ['foot_l', 'foot_r', 'ball_l', 'ball_r']) { if (!v[0][bi][k]) continue; nP++; for (const r of v) { if (PASSO3323 && (k === 'foot_r' || k === 'ball_r') && r[0] >= 6.55 && r[0] <= 8.85) continue; piedi = Math.max(piedi, d3(r[bi][k], v[0][bi][k])); } } }
  N.piediMm = +(piedi * 1000).toFixed(2); N.puntiPiedi = nP;
  if (nP < 8) ko.push(`P: piedi non misurati (${nP} punti su 8) — non giudicato`); else if (!(N.piediMm <= PIEDI_MAX)) ko.push(`P: piedi che si spostano di ${N.piediMm} mm (max ${PIEDI_MAX})`);
  /* F */
  N.salto = R.saltoScena; if (!(R.saltoScena != null && R.saltoScena <= SALTO_MAX)) ko.push(`F: mano a ${R.saltoScena} u/s in un fotogramma (max ${SALTO_MAX})`);
  /* S */
  const st = L.filter(r => r[5] && Array.isArray(r[5].st));
  N.stoffa = st.length;
  if (st.length < 100) ko.push(`S: maglie di stoffa in ${st.length} fotogrammi (< 100: ${L.some(r => r[5] && r[5].tee1031) ? 'sagome piatte' : 'nessuna'})`);
  else { let pende = 9, piega = 0, onda = [0, 0]; const prev = [null, null];
    for (const r of st) r[5].st.forEach((c, i) => { const sp = [(c[0][0] + c[1][0]) / 2, (c[0][1] + c[1][1]) / 2, (c[0][2] + c[1][2]) / 2];
      const ap = typeof c[6] === 'number' ? c[6] : null; if (ap != null) N.vere = (N.vere || 0) + 1; if (ap == null || ap >= 0.98) { N.aperte = (N.aperte || 0) + 1; pende = Math.min(pende, sp[1] - c[2][1]); }/* [giro 3912] appena tolta e prima di infilarla e' raccolta fra le mani di proposito */ piega = Math.max(piega, ang(sub(c[5], sp), sub(c[2], c[5])));
      if (r[0] >= 4.35 && r[0] <= 4.95) { if (prev[i]) onda[i] += d3(c[2], prev[i]); prev[i] = c[2]; } });
    N.pende = +pende.toFixed(3); N.piega = +piega.toFixed(1); N.onda = onda.map(x => +x.toFixed(3));
    if (N.vere !== 2 * st.length) ko.push(`S: ${N.vere || 0} maglie vere su ${2 * st.length} (nome, numero e sponsor di chi la portava)`); if (!(N.aperte >= 150)) ko.push(`S: maglie aperte in ${N.aperte} letture (min 150)`);
    if (!(pende >= PENDE_MIN)) ko.push(`S: la maglia non pende (orlo ${N.pende} sotto le spalle, min ${PENDE_MIN})`);
    if (!(piega >= PIEGA_MIN)) ko.push(`S: la maglia non si piega (${N.piega} gradi, min ${PIEGA_MIN})`);
    if (!(Math.min(...onda) >= ONDA_MIN)) ko.push(`S: la maglia non oscilla nel passaggio (orlo ${N.onda.join('/')} u, min ${ONDA_MIN})`); }
  /* V */
  let vita = 0; for (const bi of [3, 4]) { const v = L.filter(r => r[0] >= 0.3 && r[0] <= 1.2 && r[bi]); for (const r of v) vita = Math.max(vita, d3(r[bi].pe, v[0][bi].pe)); }
  N.vitaMm = +(vita * 1000).toFixed(1); if (!(N.vitaMm >= VITA_MIN)) ko.push(`V: corpo immobile prima della stretta (petto ${N.vitaMm} mm, min ${VITA_MIN})`);
  /* R */
  const X = R.extra || {}; N.raro = X;
  if (X.assente) ko.push('R: _raro1031 assente — non giudicato');
  else { const mx = Math.max(...Object.values(X.per || { 1: 99 }));
    if (!(mx <= RARO_MAX) || !(X.gap >= 6) || !X.uguale) ko.push(`R: scambi troppo frequenti (${JSON.stringify(X.per)} a stagione, max ${RARO_MAX} · distanza minima ${X.gap} settimane · stesso sorteggio ${X.uguale})`); }
  return { ko, N };
}

const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = true;
try {
  for (const braccio of ['verde', 'rosso', 'rosso1815', 'rosso1818']) {
    if (SOLO && SOLO !== braccio) continue;
    const rosso = braccio === 'rosso';
    const R = await misuraScambio(b, port, { no1031: rosso, flag: /^rosso18/.test(braccio) ? ['__CPM_NO_G' + braccio.slice(5), '__CPM_NO_G3912'] : [], fine: braccio === 'rosso1815' ? 2.4 : 9.2, tag: braccio + '1031', foto: braccio === 'rosso1815' ? [] : [3.7, 4.65, 7.8], raw: true, extra: raro });
    if (R.err) { console.log(`  ✗ ${braccio}: ${R.err}`); esito = false; continue; }
    const { ko, N } = giudica(R);
    console.log(braccio.toUpperCase(), JSON.stringify(N));
    if (braccio === 'rosso1815') { if (N.salto > SALTO_MAX) console.log(`  ✓ rosso1815 visto: braccia che mulinano, mano a ${N.salto} u/s`); else { esito = false; console.log(`  ✗ rosso1815 NON visto: mano a ${N.salto} u/s`); } continue; }
    if (braccio === 'rosso1818') { if (N.pende < 0.3 && !N.vere) console.log(`  ✓ rosso1818 visto: maglia distesa sopra la testa, pende ${N.pende}, nessuna maglia vera (__CPM_NO_G3912)`); else { esito = false; console.log(`  ✗ rosso1818 NON visto: pende ${N.pende}`); } continue; }
    if (!rosso) { if (ko.length) { esito = false; ko.forEach(k => console.log('  ✗ verde: ' + k)); } else console.log('  ✓ verde: piedi fermi, fluido, maglia di stoffa, corpo vivo, scambio raro'); }
    else { const visti = ['P', 'F', 'S', 'R'].filter(c => ko.some(k => k.startsWith(c + ':') && !/non giudicato/.test(k)));
      if (visti.length === 4) console.log(`  ✓ rosso visto: ${ko.length} difetti (${visti.join(' ')})`);
      else { esito = false; console.log(`  ✗ rosso NON visto del tutto: ${visti.join(',') || 'nessuna'}`); ko.forEach(k => console.log('    ' + k)); } }
  }
} finally { await b.close().catch(() => {}); srv.close(); }
console.log('ESITO: ' + (esito ? 'VERDE' : 'ROSSO'));
process.exit(esito ? 0 : 1);
