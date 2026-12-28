#!/usr/bin/env node
/* [giro 1053 · PO-1256] GUARDIANO volti-1053 (npm run volti-1053): in partita, di giorno e al tramonto, i visi delle teste cotte non hanno
   l'ombra del ritratto contata due volte (chiazze scure a poligoni sul lato in ombra) ne' la macchia chiara sul lato girato verso la luce.
   Partita vera (save di prova), solo dentro gli highlight (il 3D della partita), testimone 532 con riquadro largo 0,28 (resa con le luci e
   ritratto cotto sugli STESSI pixel), CPM_N foto per ora. Misura di sonda-1053 (macchie): pixel oltre 8 L* sotto (scuri) o sopra (chiari)
   il ritratto, tolta la mediana del viso, nelle colonne <30 % e >70 %, righe 25-95 %.
   Misurato (rapporto 1053, 20 foto per braccio, giorno + tramonto): verde mediana scuri 1,3-1,6 %, rosso 3,6-4,8 %. Soglie a meta' strada.
   VERDE: almeno MIN foto, mediana degli scuri <= SOGLIA_V, nessuna foto con chiari oltre CHIARI_MAX, mediana dL dei corpi entro ±DL_MAX
          (la tinta non si sposta), nessun errore di pagina.
   ROSSO (window.__CPM_NO_G1053, normali della geometria come prima): mediana degli scuri >= SOGLIA_R. «Non giudicato» = rosso.
   [giro 3221] sola pelle del viso (macchie, opz.pelle): capelli a fili veri (2111) e orecchie facevano 2,5-3,6 % di scuri e 5,6 % di chiari col viso pulito (foto
   guardate). Di giorno, 10 foto per braccio, senza capelli e orecchie: verde mediana 0,4 %, chiari max 1,0 %; rosso mediana 9,5 %. Soglie invariate.
   Uso: node volti-1053.mjs · CPM_SOLO=verde|rosso · CPM_ORE=day,dusk · CPM_N=10 */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { partitaFoto, macchie } from './sonda-1053.mjs';
import { med } from './misura-532.mjs';
import fs from 'node:fs';
const SOGLIA_V = 2.2, SOGLIA_R = 3.0, CHIARI_MAX = 3, DL_MAX = 2.5, N = +(process.env.CPM_N || 10), MIN = Math.ceil(N * 0.8);
const ORE = (process.env.CPM_ORE || 'day,dusk').split(','), SOLO = (process.env.CPM_SOLO || 'verde,rosso').split(',');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); const out = {}, ko = [];
async function braccio(flags) { const per = { foto: [], corpi: [], err: [] };
  for (const tod of ORE) { try { const r = await partitaFoto(b, port, tod, flags, N, { raggio: 0.28 });
      if (process.env.CPM_FOTO) r.foto.forEach((f, i) => { fs.mkdirSync(process.env.CPM_FOTO, { recursive: true }); for (const t of ['resa', 'ritratto']) fs.writeFileSync(`${process.env.CPM_FOTO}/${flags.includes('__CPM_NO_G1053') ? 'rosso' : 'verde'}-${tod}-${i}-${t}.png`, Buffer.from(f[t].split(',')[1], 'base64')); });
      const m = r.foto.map(f => macchie(f.resa, f.ritratto, 8, { pelle: true })).filter(x => x && x.scuri != null);
      if (m.length < MIN) per.err.push(`${tod}: foto misurate ${m.length} < ${MIN}`);
      per.foto.push(...m.map(x => Object.assign({ tod }, x))); per.corpi.push(...r.corpi.map(c => c.dL)); per.err.push(...r.err.map(e => `${tod}: errore di pagina ${e}`));
    } catch (e) { per.err.push(`${tod}: ${String(e && e.message || e).slice(0, 160)}`); } }
  const sc = per.foto.map(x => x.scuri);
  return { n: per.foto.length, scuriMed: sc.length ? +med(sc).toFixed(2) : null, scuri: sc, chiariMax: per.foto.length ? Math.max(...per.foto.map(x => x.chiari)) : null, dLcorpi: per.corpi.length ? +med(per.corpi).toFixed(1) : null, err: per.err }; }
/* [giro 1099 · PO-1329] ENTRAMBI i bracci senza l'ombra sotto il mento del giro 1056 (window.__CPM_NO_G1056): e' un'ombra VOLUTA, accesa
   proprio in partita di giorno e al tramonto, e la misura degli scuri la contava come ombra doppia. Misurato di giorno, 10 foto per braccio,
   scuri per decimo di riga del viso con 1056 accesa/spenta: righe 0,2-0,8 uguali (1,6/2,5 · 2,0/2,8 · 4,9/5,3 · 1,2/1,5 · 2,1/2,4 · 2,4/1,8),
   righe 0,8-0,95 (sotto la mascella) 4,3/0,7 e 5,6/0,5. Con 1056 accesa la mediana del verde saliva a 4,52 % (soglia 2,2; treno 18/12 rosso),
   spenta 1,45 %. L'ombra del mento ha il suo guardiano (ombra-1056); qui si misura solo l'ombra del ritratto contata due volte. */
const SENZA1056 = ['__CPM_NO_G1056'];
/* [giro 3284] i due bracci insieme (in fila il guardiano superava i 12 minuti e finiva non giudicato) */
await Promise.all([SOLO.includes('verde') && braccio(SENZA1056).then(r => { out.verde = r; }), SOLO.includes('rosso') && braccio(['__CPM_NO_G1053', ...SENZA1056]).then(r => { out.rosso = r; })]);
await b.close(); srv.close();
fs.mkdirSync('out/g1053', { recursive: true }); fs.writeFileSync('out/g1053/volti-1053.json', JSON.stringify(out, null, 1));
for (const k in out) { const o = out[k]; console.log(`${k}: foto ${o.n} · scuri mediana ${o.scuriMed} % ${JSON.stringify(o.scuri)} · chiari max ${o.chiariMax} % · dL corpi mediana ${o.dLcorpi}${o.err.length ? ' · ' + o.err.join(' | ') : ''}`); }
const nMin = MIN * ORE.length;
if (out.verde) { const o = out.verde;
  if (o.n < nMin) ko.push(`verde · non giudicato: foto ${o.n} < ${nMin}`);
  else { if (o.scuriMed > SOGLIA_V) ko.push(`verde · mediana degli scuri ${o.scuriMed} % > ${SOGLIA_V}`); if (o.chiariMax > CHIARI_MAX) ko.push(`verde · una foto ha ${o.chiariMax} % di chiari (> ${CHIARI_MAX})`);
    if (o.dLcorpi == null || Math.abs(o.dLcorpi) > DL_MAX) ko.push(`verde · mediana dL dei corpi ${o.dLcorpi} fuori da ±${DL_MAX}`); }
  o.err.filter(e => /errore di pagina/.test(e)).forEach(e => ko.push('verde · ' + e)); }
if (out.rosso) { const o = out.rosso;
  if (o.n < nMin) ko.push(`rosso · non giudicato: foto ${o.n} < ${nMin}`); else if (o.scuriMed < SOGLIA_R) ko.push(`rosso · le chiazze non si vedono: mediana scuri ${o.scuriMed} % < ${SOGLIA_R}`); }
if (ko.length) { console.log('❌ volti-1053'); ko.forEach(x => console.log('  · ' + x)); process.exit(1); }
console.log('✅ volti-1053 verde (e il rosso si vede)');
