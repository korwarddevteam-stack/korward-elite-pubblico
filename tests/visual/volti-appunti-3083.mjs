#!/usr/bin/env node
/* [giro 3083 · PO-3310] GUARDIANO: un volto pronto non tiene in memoria gli appunti della sua cottura, ed e' lo stesso volto.
   Nella pagina del gioco si preparano sei figurine con preparaTeste502 (prima cotte e scritte sul disco, poi rilette dal disco), nei due bracci.
   VERDE se: a cottura finita e a rilettura fatta nessun volto tiene lo spessore dei capelli (cotta.den8); i blocchi da 256 KB vivi dopo la raccolta
   sono almeno 4 in meno del rosso su sei volti (misurato 5-8: uno o due blocchi di altri vanno e vengono); trama, copertura e posizioni dei tre livelli hanno la stessa impronta nei due bracci, cotte e rilette; la
   firma del disco e' la stessa (le teste gia' salvate restano buone). ROSSO = __CPM_NO_G3083: gli appunti restano (il controllo deve accendersi).
   Uso: CPM_CHROME=... node volti-appunti-3083.mjs */
import fs from 'node:fs';
import { apriBancoV2 } from './lib/banco-v2.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const MAN = JSON.parse(fs.readFileSync(new URL('../../assets/portraits/ai/manifest.json', import.meta.url)));
const PELLE = JSON.parse(fs.readFileSync(new URL('../../tools/ritratti/pelle-225.json', import.meta.url)));
const FIG = [5, 29, 3, 773, 12, 230].map(n => ({ n, file: MAN.find(x => +x.id.replace(/\D/g, '') === n).file, p: PELLE[n] || null }));
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(), errs = [];
const giraBraccio = async braccio => {
  const { ctx, page } = await apriBancoV2(b, port, { k: 't412', w: 412, h: 915, touch: true }, { errs }), cdp = await ctx.newCDPSession(page);
  /* quanti blocchi da 512x512 byte sono davvero vivi dopo la raccolta: contati nell'istantanea, non stimati dalla memoria totale (che balla di qualche MB) */
  const vivi = async () => { await cdp.send('HeapProfiler.collectGarbage'); await cdp.send('HeapProfiler.collectGarbage'); const pz = [], su = e => pz.push(e.chunk); cdp.on('HeapProfiler.addHeapSnapshotChunk', su);
    await cdp.send('HeapProfiler.takeHeapSnapshot', { reportProgress: false }); cdp.off('HeapProfiler.addHeapSnapshotChunk', su); const d = JSON.parse(pz.join('')), F = d.snapshot.meta.node_fields, k = F.indexOf('self_size'), nm = F.indexOf('name');
    let n = 0; for (let q = 0; q < d.nodes.length; q += F.length) if (d.nodes[q + k] >= 262144 && d.nodes[q + k] < 262400 && /ArrayBufferData/.test(d.strings[d.nodes[q + nm]])) n++; return n; };
  /* la scrittura sul disco e la compressione tengono ancora copie per un attimo: si guarda finche' due letture di fila sono uguali e non piu' alte (al massimo 6) */
  const fermi = async () => { let v = await vivi(); for (let i = 0; i < 5; i++) { await new Promise(r => setTimeout(r, 1200)); const w = await vivi(); if (w === v && i > 0) break; v = Math.min(v, w); } return v; };
  await page.evaluate(([FIG, rosso]) => {
    window.__CPM_GLB = true; window.__CPM_DISCO502 = 1; window.__CPM_NO_G3396 = 1;/* [giro 3396] si prova la strada di riserva: il telefono che prepara il volto da se' */ if (rosso) window.__CPM_NO_G3083 = 1; window.__CPM_FASE496 = '';
    const h = a => { let v = 2166136261; for (let i = 0; i < a.length; i++) v = Math.imul(v ^ a[i], 16777619) >>> 0; return v.toString(36); }, by = a => new Uint8Array(a.buffer, a.byteOffset, a.byteLength);
    window.__giro3083 = async (scritte) => { const P = _PRE502, S = TESTE470; for (const f of FIG) { delete P.stato[f.n]; delete S.rit[f.n]; } P.chiesti = P.pronti = 0;
      const t0 = performance.now(), sc0 = _DB502.scritti; if (!preparaTeste502(FIG.map(f => Object.assign({}, f)))) return { ko: 'preparaTeste502 non parte' };
      while (P.pronti < FIG.length || _DB502.scritti - sc0 < scritte) { if (performance.now() - t0 > 80000) return { ko: 'tempo scaduto', pronti: P.pronti, scritte: _DB502.scritti - sc0, err: window.__CPM_ERR470 || window.__CPM_ERR502 }; await new Promise(r => setTimeout(r, 50)); }
      await new Promise(r => setTimeout(r, 400)); return { ok: 1 }; };
    window.__leggi3083 = () => FIG.map(f => { const R = TESTE470.rit[f.n], c = R.tex.image, x = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, P = R.mod.pos502 || {};
      return { n: f.n, den: !!R.cotta.den8, disco: !!R.disco502, imp: [h(x), h(R.cotta.cov8), ...['lod0', 'lod1', 'lod2'].map(l => P[l] ? h(by(P[l].pos)) : 'manca')].join(' ') }; });
  }, [FIG, braccio === 'rosso']);
  const o = { cotte: await page.evaluate(n => window.__giro3083(n), FIG.length) };
  if (!o.cotte.ko) { o.viviCotti = await fermi(); o.voltiCotti = await page.evaluate(() => window.__leggi3083());
    o.rilette = await page.evaluate(() => window.__giro3083(0)); if (!o.rilette.ko) { o.viviDisco = await fermi(); o.voltiDisco = await page.evaluate(() => window.__leggi3083()); } o.firma = await page.evaluate(() => _firma502()); }
  await ctx.close(); return o; };
const [V, R] = await Promise.all(['verde', 'rosso'].map(giraBraccio)); await b.close(); srv.close();
const ko = [], no = m => ko.push(m);
for (const [k, x] of [['verde', V], ['rosso', R]]) for (const g of ['cotte', 'rilette']) if (!x[g] || x[g].ko) no(`${k}/${g}: NON GIUDICATO ${JSON.stringify(x[g] || null)}`);
if (!ko.length) {
  console.log(`blocchi da 256 KB vivi: cotti rosso ${R.viviCotti} · verde ${V.viviCotti} — riletti rosso ${R.viviDisco} · verde ${V.viviDisco}`); console.log('appunti rimasti: cotti rosso', R.voltiCotti.filter(x => x.den).length, 'verde', V.voltiCotti.filter(x => x.den).length, '· riletti rosso', R.voltiDisco.filter(x => x.den).length, 'verde', V.voltiDisco.filter(x => x.den).length);
  if (V.voltiCotti.concat(V.voltiDisco).some(x => x.den)) no('verde: un volto tiene ancora lo spessore dei capelli'); if (!R.voltiCotti.some(x => x.den) || !R.voltiDisco.some(x => x.den)) no('rosso: gli appunti non restano, il controllo non vede il difetto');
  if (!V.voltiDisco.every(x => x.disco)) no('verde: un volto non viene dal disco'); if (R.viviCotti - V.viviCotti < 4 || R.viviDisco - V.viviDisco < 4) no(`blocchi vivi: attesi almeno 4 in meno (sei volti; uno o due blocchi di altri vanno e vengono), cotti ${R.viviCotti - V.viviCotti}, riletti ${R.viviDisco - V.viviDisco}`);
  for (const g of ['voltiCotti', 'voltiDisco']) V[g].forEach((x, i) => { if (x.imp !== R[g][i].imp || /manca/.test(x.imp)) no(`${g} ${x.n}: impronta diversa ${x.imp} / ${R[g][i].imp}`); });
  if (V.firma !== R.firma) no('firma del disco diversa fra i bracci');
  console.log('firma', V.firma.slice(0, 20));
}
if (errs.length) no('errori di pagina: ' + errs.slice(0, 2).join(' | '));
console.log(ko.length ? 'ROSSO volti-appunti-3083\n - ' + ko.join('\n - ') : 'VERDE volti-appunti-3083'); process.exit(ko.length ? 1 : 0);
