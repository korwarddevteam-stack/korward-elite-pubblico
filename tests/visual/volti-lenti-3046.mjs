#!/usr/bin/env node
/* [giro 3046 · PO-3273] GUARDIANO: sui telefoni lenti i volti della partita si preparano a meta' definizione (256² invece di 512²), sui buoni no.
   Nella pagina del gioco (niente partita: la fase la mette la sonda) si chiedono quattro figurine con preparaTeste502, la prima fa l'eroe.
   LENTO  = soglia abbassata a 1 ms (la prima cottura intera basta a dichiarare lento il telefono): eroe 512, le altre 256, coperture sempre
            512², colore medio vicino a quello intero, processore per volto <= 0,75 volte. Poi il disco: in partita si ritrova la piccola,
            fuori dalla partita si rifa' intera.
   BUONO  = soglia irraggiungibile: tutte 512. ROSSO = __CPM_NO_G3046 col telefono lento: tutte 512 (il controllo deve accendersi).
   Uso: CPM_CHROME=... node volti-lenti-3046.mjs */
import fs from 'node:fs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const MAN = JSON.parse(fs.readFileSync(new URL('../../assets/portraits/ai/manifest.json', import.meta.url)));
const PELLE = JSON.parse(fs.readFileSync(new URL('../../tools/ritratti/pelle-225.json', import.meta.url)));
const FIG = [5, 29, 3, 773].map(n => ({ n, file: MAN.find(x => +x.id.replace(/\D/g, '') === n).file, p: PELLE[n] || null }));
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), errs = [], R = {};
for (const braccio of ['buono', 'lento', 'rosso']) {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs });
  R[braccio] = await page.evaluate(async ([FIG, braccio]) => {
    window.__CPM_GLB = true; window.__CPM_BASSO3046 = 1; window.__CPM_DISCO502 = 1; window.__CPM_NO_G3396 = 1;/* [giro 3396] si prova la strada di riserva: il telefono che prepara il volto da se' */ if (braccio === 'rosso') window.__CPM_NO_G3046 = 1;
    BASSO3046.soglia = braccio === 'buono' ? 1e9 : 1;
    const media = R => { const c = document.createElement('canvas'); c.width = c.height = 32; const g = c.getContext('2d'); g.drawImage(R.tex.image, 0, 0, 32, 32); return Array.from(g.getImageData(0, 0, 32, 32).data); };
    const giro = async (fase, scritte) => { window.__CPM_FASE496 = fase; const P = _PRE502, S = TESTE470; for (const f of FIG) { delete P.stato[f.n]; delete S.rit[f.n]; } P.chiesti = P.pronti = 0;
      const t0 = performance.now(), sc0 = _DB502.scritti; if (!preparaTeste502(FIG.map(f => Object.assign({}, f)))) return { ko: 'preparaTeste502 non parte' };
      while (P.pronti < FIG.length || _DB502.scritti - sc0 < scritte) { if (performance.now() - t0 > 90000) return { ko: 'tempo scaduto', pronti: P.pronti, scritte: _DB502.scritti - sc0, err: window.__CPM_ERR470 || window.__CPM_ERR502 }; await new Promise(r => setTimeout(r, 50)); }
      return { t: FIG.map(f => { const R = S.rit[f.n]; return { n: f.n, lato: R.tex.image.width, cov: R.cotta.cov8.length, disco: !!R.disco502, media: media(R) }; }), eroe: P.eroe3046 }; };
    const out = { partita: await giro('playing', FIG.length), tempi: window.__CPM_T3046 };
    if (braccio === 'lento' && !out.partita.ko) { await new Promise(r => setTimeout(r, 600)); out.daDisco = await giro('playing', 0); out.fuori = await giro('', 0); }
    return out;
  }, [FIG, braccio]);
  await ctx.close();
}
await b.close(); srv.close();
const ko = [], no = m => ko.push(m), lati = g => (g && g.t || []).map(x => x.lato).join(' ');
for (const k in R) for (const g of ['partita', 'daDisco', 'fuori']) if (R[k][g] && R[k][g].ko) no(`${k}/${g}: NON GIUDICATO ${JSON.stringify(R[k][g])}`);
if (!ko.length) {
  const L = R.lento, B = R.buono; console.log('lati  buono', lati(B.partita), '· lento', lati(L.partita), '· dal disco', lati(L.daDisco), '· fuori partita', lati(L.fuori), '· rosso', lati(R.rosso.partita));
  if (lati(B.partita) !== '512 512 512 512') no('telefono buono: un volto non e\' intero'); if (lati(L.partita) !== '512 256 256 256') no('telefono lento: attesi eroe 512 e gli altri 256');
  if (lati(L.daDisco) !== '512 256 256 256' || !L.daDisco.t.every(x => x.disco)) no('dal disco in partita: attesi gli stessi volti, letti'); if (lati(L.fuori) !== '512 512 512 512') no('fuori dalla partita i volti devono essere interi');
  if (!L.partita.t.every(x => x.cov === 512 * 512)) no('copertura dei capelli non a 512');
  L.partita.t.forEach((x, i) => { const y = B.partita.t[i].media; let s = 0; x.media.forEach((v, j) => { s += Math.abs(v - y[j]); }); s /= y.length; console.log(`  volto ${x.n}: scarto medio dal volto intero ${s.toFixed(2)} su 255`); if (s > 6) no(`volto ${x.n}: colore lontano dall'intero (${s.toFixed(2)})`); });
  const T = L.tempi, int = B.tempi.msIntera / B.tempi.intere, bas = T.msBassa / T.basse; console.log(`processore per volto: intero ${int.toFixed(0)} ms · piccolo ${bas.toFixed(0)} ms (${(bas / int).toFixed(2)})`); if (!(bas <= 0.75 * int)) no('il volto piccolo non costa meno');
  if (lati(R.rosso.partita) !== '512 512 512 512') no('braccio rosso: l\'interruttore non spegne il giro');
}
if (errs.length) no('errori di pagina: ' + errs.slice(0, 2).join(' | '));
console.log(ko.length ? 'ROSSO volti-lenti-3046\n - ' + ko.join('\n - ') : 'VERDE volti-lenti-3046'); process.exit(ko.length ? 1 : 0);
