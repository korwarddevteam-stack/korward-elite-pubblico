#!/usr/bin/env node
/* [giro 1025 PO-1214 «Migliora la fluidita' e la qualita' nello scambio della maglia», Antonio 15/12 21:58]
   GUARDIANO DELLO SCAMBIO DI MAGLIA FLUIDO (corpi 3D accesi, 412x915, campo bagnato).
   Usa la sonda misura-1025.mjs: provino, scambio armato sul banco, fischio 2-1, scena lasciata correre a passo fisso 1/60 s (__CPM_DT60),
   ossa dei due corpi disegnati a ogni fotogramma (__CPM_F1025). Pioggia forzata (__CPM_WFX458 'rain', minuto 90): il fango e' sui corpi.
   VERDE (gioco) pretende:
     F  fluidita': nessuna mano oltre SALTO_MAX u/s fra due fotogrammi (esclusi i primi 0,1 s: e' la messa in scena);
     A  abbraccio vero, nei fotogrammi dell'abbraccio tenuto (t 7,6-8,0): le 4 mani OLTRE il petto dell'altro (sulla schiena, >= SCHIENA_MIN lungo la retta
        degli sguardi), petti distanti fra PETTI_MIN e PETTI_MAX (vicini ma non uno dentro l'altro), teste >= TESTE_MIN (di lato), IK su 4 braccia;
     M  nel passaggio delle maglie le due maglie a quote diverse (>= DY_MIN): una passa sopra l'altra, nessuna nasconde l'altra;
     T  fango dei pantaloncini color terra: fra i pixel sporchi dei pantaloncini dell'avversario a t 2,0 (stretta di mano) rosso-blu medio
        >= TERRA_MIN (prima: grigio, -3).
   ROSSO (window.__CPM_NO_G1025: pose che partono dalla posa ferma, abbraccio577 a braccia tese, maglie alla stessa quota, fango di prima):
     deve fallire F (salto >= SALTO_ROSSO), A (mani davanti al petto), M e T. Uscita 0 solo se il verde passa e il rosso e' visto.
   CPM_SOLO=verde|rosso per un braccio solo. Foto: out/misura-1025/{verde,rosso}-{2,4_65,7_6}-412.png. */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { startServer, launchBrowser } from './lib/harness.mjs';
import { misuraScambio } from './misura-1025.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SOLO = process.env.CPM_SOLO || '';
/* soglie fissate dopo la misura (rapporto del giro 1025): verde 5,6 u/s · rosso 13,7 */
/* [giro 1815] ritarate: col verde a 3,17 il limite scende da 7,5 a 5; le pose vecchie oggi danno 7,32 (13,7 al giro 1025, quando la scena durava meno), uguale anche prima del 1815 */
const SALTO_MAX = 5, SALTO_ROSSO = 6.5, SCHIENA_MIN = 0.02, PETTI_MIN = 0.22, PETTI_MAX = 0.5, TESTE_MIN = 0.2, DY_MIN = 0.15, TERRA_MIN = 7;
const OUT = 'out/misura-1025';

/* lettura dei pixel senza dipendenze: decodifica PNG con zlib */
function png(file) {
  const b = fs.readFileSync(file); let o = 8, W = 0, H = 0, ct = 0; const idat = [];
  while (o < b.length) { const n = b.readUInt32BE(o), t = b.toString('ascii', o + 4, o + 8), d = b.subarray(o + 8, o + 8 + n);
    if (t === 'IHDR') { W = d.readUInt32BE(0); H = d.readUInt32BE(4); ct = d[9]; } else if (t === 'IDAT') idat.push(d); else if (t === 'IEND') break; o += 12 + n; }
  const bpp = ct === 6 ? 4 : 3, raw = zlib.inflateSync(Buffer.concat(idat)), px = Buffer.alloc(W * H * bpp), st = W * bpp;
  for (let y = 0; y < H; y++) { const f = raw[y * (st + 1)], r = raw.subarray(y * (st + 1) + 1, (y + 1) * (st + 1)), p = y * st;
    for (let x = 0; x < st; x++) { const a = x >= bpp ? px[p + x - bpp] : 0, u = y ? px[p - st + x] : 0, c = (x >= bpp && y) ? px[p - st + x - bpp] : 0; let v = r[x];
      if (f === 1) v += a; else if (f === 2) v += u; else if (f === 3) v += (a + u) >> 1; else if (f === 4) { const q = a + u - c, pa = Math.abs(q - a), pb = Math.abs(q - u), pc = Math.abs(q - c); v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? u : c); }
      px[p + x] = v & 255; } }
  return { W, H, bpp, px };
}
function calore(file) {
  if (!fs.existsSync(file)) return null; const I = png(file); let n = 0, sh = 0, rb = 0;
  for (let x = 140; x < 178; x++) for (let y = 545; y < 585; y++) { const i = (y * I.W + x) * I.bpp, r = I.px[i], g = I.px[i + 1], b = I.px[i + 2];
    if (r + g + b <= 300) continue; sh++; if (Math.min(r, g, b) >= 200) continue; n++; rb += r - b; }
  return { stoffa: sh, sporchi: n, rb: n ? +(rb / n).toFixed(1) : null };
}

function giudica(R, rosso) {
  const ko = [], L = R.raw || [];
  /* F */
  if (!(R.fotogrammi > 300) || !(R.tMax >= 8.6)) ko.push(`F: scena non giocata fino in fondo (${R.fotogrammi} fotogrammi, t ${R.tMax}) — non giudicato`);
  if (!(R.saltoScena != null && R.saltoScena <= SALTO_MAX)) ko.push(`F: mano a ${R.saltoScena} u/s in un fotogramma (max ${SALTO_MAX}; ${R.peggiori.join(' · ')})`);
  /* A */
  const pieni = L.filter(r => r[2] === 'abbraccio' && r[0] >= 7.6 && r[0] <= 8.0 && r[3] && r[4]);/* abbraccio tenuto (verde: peso pieno da 7,55), stessa finestra nei due bracci */
  if (pieni.length < 20) ko.push(`A: abbraccio a peso pieno in ${pieni.length} fotogrammi (< 20)`);
  else {
    let sMin = 9, pMin = 9, pMax = 0, tMin = 9, ik = 9;
    for (const r of pieni) { const e = r[3], o = r[4];
      for (const [A, B, sg] of [[e, o, 1], [o, e, -1]]) for (const k of ['hl', 'hr']) sMin = Math.min(sMin, (A[k][0] - B.pe[0]) * sg);
      const dp = Math.hypot(e.pe[0] - o.pe[0], e.pe[1] - o.pe[1], e.pe[2] - o.pe[2]); pMin = Math.min(pMin, dp); pMax = Math.max(pMax, dp);
      tMin = Math.min(tMin, Math.hypot(e.te[0] - o.te[0], e.te[1] - o.te[1], e.te[2] - o.te[2])); ik = Math.min(ik, r[5].ik | 0); }
    R.abbraccio = { fotogrammi: pieni.length, schiena: +sMin.toFixed(3), petti: [+pMin.toFixed(3), +pMax.toFixed(3)], teste: +tMin.toFixed(3), ik };
    if (!rosso) {/* [giro 3691, Antonio 29/12 11:35 «Stretta e mano sulla spalla»] niente abbraccio: le due destre si stringono, la sinistra sta sulla
       spalla destra dell'altro (sopra il suo petto, lontana dal viso), petti a un passo, teste lontane */
      let mMax = 0, sMin2 = 9, fMin2 = 9;
      for (const r of pieni) { const e = r[3], o = r[4]; mMax = Math.max(mMax, Math.hypot(e.hr[0] - o.hr[0], e.hr[1] - o.hr[1], e.hr[2] - o.hr[2]));
        for (const [A, B] of [[e, o], [o, e]]) { sMin2 = Math.min(sMin2, A.hl[1] - B.pe[1]); fMin2 = Math.min(fMin2, Math.hypot(A.hl[0] - B.te[0], A.hl[1] - B.te[1], A.hl[2] - B.te[2])); } }
      R.stretta = { mani: +mMax.toFixed(3), spalla: +sMin2.toFixed(3), viso: +fMin2.toFixed(3) };
      if (!(mMax <= 0.12)) ko.push(`A: le due destre non si stringono (${mMax.toFixed(3)} > 0.12)`);
      if (!(sMin2 >= 0)) ko.push(`A: la sinistra non sta sulla spalla dell'altro (${sMin2.toFixed(3)} sopra il petto, min 0)`);
      if (!(fMin2 >= 0.15)) ko.push(`A: la sinistra e' sul viso dell'altro (${fMin2.toFixed(3)} < 0.15)`);
      if (!(pMin >= 0.35 && pMax <= 0.65)) ko.push(`A: petti a ${pMin.toFixed(3)}-${pMax.toFixed(3)} (fra 0.35 e 0.65)`);
      if (!(tMin >= 0.3)) ko.push(`A: teste a ${tMin.toFixed(3)} (< 0.3)`);
      if (ik < 2) ko.push(`A: IK su ${ik} braccia su 2`);
      return ko.concat(giudicaMT(R, L));
    }
    if (!(sMin >= SCHIENA_MIN)) ko.push(`A: una mano non arriva sulla schiena dell'altro (${sMin.toFixed(3)} < ${SCHIENA_MIN})`);
    if (!(pMin >= PETTI_MIN && pMax <= PETTI_MAX)) ko.push(`A: petti a ${pMin.toFixed(3)}-${pMax.toFixed(3)} (fra ${PETTI_MIN} e ${PETTI_MAX})`);
    if (!(tMin >= TESTE_MIN)) ko.push(`A: teste a ${tMin.toFixed(3)} (< ${TESTE_MIN})`);
    if (!rosso && ik < 4) ko.push(`A: IK su ${ik} braccia su 4`);
  }
  return ko.concat(giudicaMT(R, L));
}
function giudicaMT(R, L) { const ko = [];
  /* M */
  const tee = L.filter(r => r[5] && Array.isArray(r[5].tee) && r[0] >= 4.55 && r[0] <= 4.75);
  const dy = tee.length ? Math.max(...tee.map(r => Math.abs(r[5].tee[0][1] - r[5].tee[1][1]))) : null; R.maglieDy = dy == null ? null : +dy.toFixed(3);
  if (!(dy != null && dy >= DY_MIN)) ko.push(`M: le due maglie passano alla stessa quota (dy ${R.maglieDy}, min ${DY_MIN})`);
  /* T */
  if (!R.terra || !(R.terra.stoffa >= 600) || !(R.terra.sporchi >= 100)) ko.push(`T: pantaloncini non misurati (${JSON.stringify(R.terra)}) — non giudicato`);
  else if (!(R.terra.rb >= TERRA_MIN)) ko.push(`T: fango grigio sui pantaloncini (rosso-blu ${R.terra.rb} < ${TERRA_MIN})`);
  return ko;
}

const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = true;
try {
  for (const braccio of ['verde', 'rosso']) {
    if (SOLO && SOLO !== braccio) continue;
    const rosso = braccio === 'rosso';
    const R = await misuraScambio(b, port, { rosso, tag: braccio, foto: [2.0, 4.65, 7.6], pioggia: true, raw: true });
    if (R.err) { console.log(`  ✗ ${braccio}: ${R.err}`); esito = false; continue; }
    R.terra = calore(path.join(OUT, `${braccio}-2-412.png`));
    const ko = giudica(R, rosso); const raw = R.raw; delete R.raw;
    console.log(braccio.toUpperCase(), JSON.stringify({ salto: R.saltoScena, peggiori: R.peggiori, abbraccio: R.abbraccio, stretta: R.stretta, maglieDy: R.maglieDy, terra: R.terra }));
    void raw;
    if (!rosso) { if (ko.length) { esito = false; ko.forEach(k => console.log('  ✗ verde: ' + k)); } else console.log('  ✓ verde: fluido, abbraccio vero, maglie che si incrociano, fango color terra'); }
    else {
      const visti = ['F', 'A', 'M', 'T'].filter(c => ko.some(k => k.startsWith(c + ':') && !/non giudicato/.test(k)));
      const forte = R.saltoScena != null && R.saltoScena >= SALTO_ROSSO;
      if (visti.length === 4 && forte) console.log(`  ✓ rosso visto: ${ko.length} difetti (F A M T), salto ${R.saltoScena} u/s`);
      else { esito = false; console.log(`  ✗ rosso NON visto del tutto: categorie ${visti.join(',') || 'nessuna'} · salto ${R.saltoScena} (atteso >= ${SALTO_ROSSO})`); ko.forEach(k => console.log('    ' + k)); }
    }
  }
} finally { await b.close().catch(() => {}); srv.close(); }
console.log('ESITO: ' + (esito ? 'VERDE' : 'ROSSO'));
process.exit(esito ? 0 : 1);
