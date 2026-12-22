#!/usr/bin/env node
/* [giro hl2112 M — coordinatore 21/12 per il PO «niente blocco grigio, angoli rifiniti e realistici ... controlla tutti gli stili
   ... resta sotto un costo del 15% dei fotogrammi»] GUARDIANO DEGLI ANGOLI DEGLI STADI.
   Per ogni stile forzato (template + capienza) legge il testimone __CPM_ANGOLI2112 della costruzione e pretende:
   (1) quattro angoli trattati (pieni + aperti = 4), nessun errore di costruzione (__CPM_ANGOLI2112_ERR, pageerror);
   (2) angolo pieno: parapetto, due scale, un vomitorio per angolo; stadi grandi coperti con le luci sul tetto: due maxischermi;
       angolo aperto: muro di cinta e cancello per angolo; comunale/mattoni: tribunette; inglese/francese: due maxischermi su
       traliccio + due tribunette; borgo: niente tribunette (campo di paese);
   (3) COSTO: dalla vista «angolo» (quella che lo mostra) e dalla vista TV, mediana del tempo fra due fotogrammi e delle draw call
       sullo stesso stile col rosso __CPM_NO_G2112M (gli angoli di prima): tempo verde <= 1,15 x rosso (somma sugli stili, per
       non giudicare il rumore di un solo stile).
   (4) TESTATE (pezzo N): ogni tribuna in cemento ha i due muri di fianco (8 su 4 tribune; borgo 2, i terrapieni no).
   (5) ANGOLI CHIUSI (pezzo O): moderno/tedesco/spagnolo/olandese salgono al colmo delle tribune; con copertura completa hanno la falda.
   Rosso: __CPM_NO_G2112M + __CPM_NO_G2112N + __CPM_NO_G2112O -> testimone vuoto, il guardiano deve uscire 1. Uso: node angoli-2112.mjs [CPM_ROSSO=1] */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const CASI = (process.env.CPM_CASI || 'tedesco:50000,provino,comunale:18000,inglese:30000,francese:30000,spagnolo:50000,moderno_it:30000,borgo:3000,catino:24000,mattoni:22000').split(',');
const N = +(process.env.CPM_CAMPIONI || 40);
const VISTE = { angolo: { x: 20, y: 5, z: 10, lx: 75, ly: 9, lz: 58 }, tv: { x: 0, y: 16, z: 34, lx: 0, ly: 4, lz: -30 } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function misura(tpl, cap, no) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TOD = 'night'; if (o.tpl) window.__CPM_STADIUM_TPL_FORCE = o.tpl; if (o.cap) window.__CPM_STADIUM_CAP_FORCE = o.cap; if (o.no) { window.__CPM_NO_G2112M = 1; window.__CPM_NO_G2112N = 1; window.__CPM_NO_G2112O = 1; } }, { tpl: tpl === 'provino' ? null : tpl, cap, no });
  await openMatch(page, port, { skipLoadAll: true, name: 'Angoli2112' }); await sleep(800);
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 30000 }).catch(() => {});
  const w = await page.evaluate(() => ({ a: window.__CPM_ANGOLI2112 || null, err: window.__CPM_ANGOLI2112_ERR || null, tpl: (window.__CPM_STADI246 || {}).tpl || null, meshes: (window.__CPM_STADI246 || {}).meshes }));
  const costo = {};
  for (const [v, c] of Object.entries(VISTE)) {
    await page.evaluate(c => { window.__CPM_CAM904 = c; }, c); await sleep(1500);
    costo[v] = await page.evaluate(async n => {
      const dt = [], cl = []; let t = performance.now(); const t0 = t;
      while (dt.length < n && performance.now() - t0 < 30000) { await new Promise(r => requestAnimationFrame(r)); const t1 = performance.now(); dt.push(t1 - t); t = t1; const x = window.__CPM_RINFO769 && window.__CPM_RINFO769(); if (x) cl.push(x.calls); }
      const med = a => { const s = [...a].sort((p, q) => p - q); return s.length ? s[s.length >> 1] : null; };
      return { ms: med(dt.slice(3)), calls: med(cl), n: dt.length };
    }, N);
  }
  await page.close(); return { ...w, costo, errs };
}
const guai = []; let sV = 0, sR = 0;
for (const caso of CASI) {
  const [tpl, capS] = caso.split(':'); const cap = capS ? +capS : 0;
  const v = await misura(tpl, cap, ROSSO); const a = v.a || {};
  const msV = (v.costo.angolo.ms || 0) + (v.costo.tv.ms || 0);
  let riga = `${caso} ${ROSSO ? 'rosso' : 'verde'} — pieni ${a.pieni | 0} · aperti ${a.aperti | 0} · scale ${a.scale | 0} · vomitori ${a.vomitori | 0} · parapetti ${a.parapetti | 0} · schermi ${a.schermi | 0} · tribunette ${a.tribunette | 0} · muri ${a.muri | 0} · cancelli ${a.cancelli | 0} · testate ${a.testate | 0} · alti ${a.alti | 0} · tetti ${a.tetti | 0} · fronte ${JSON.stringify(a.front || [])} · mesh impianto ${v.meshes} · draw call angolo/tv ${v.costo.angolo.calls}/${v.costo.tv.calls} · ms angolo/tv ${v.costo.angolo.ms?.toFixed(1)}/${v.costo.tv.ms?.toFixed(1)}`;
  if (v.errs.length) guai.push(`${caso}: pageerror ${v.errs[0]}`);
  if (v.err) guai.push(`${caso}: errore costruzione angoli ${v.err}`);
  if ((a.pieni | 0) + (a.aperti | 0) !== 4) guai.push(`${caso}: angoli trattati ${(a.pieni | 0) + (a.aperti | 0)} su 4`);
  if (a.pieni === 4) { if (a.scale < 8 || a.vomitori < 4 || a.parapetti < 4) guai.push(`${caso}: angolo pieno senza scale/vomitori/parapetti`); }
  if (a.aperti === 4) { if (a.muri < 4 || a.cancelli < 4) guai.push(`${caso}: angolo aperto senza muro o cancello`); }
  if (/^(spagnolo|moderno_it)/.test(caso) && a.schermi !== 2) guai.push(`${caso}: maxischermi d'angolo ${a.schermi | 0} invece di 2`);
  if (/^(inglese|francese)/.test(caso) && (a.schermi !== 2 || a.tribunette !== 2)) guai.push(`${caso}: schermi ${a.schermi | 0}/tribunette ${a.tribunette | 0} invece di 2/2`);
  if (/^(comunale|mattoni)/.test(caso) && a.tribunette !== 4) guai.push(`${caso}: tribunette ${a.tribunette | 0} invece di 4`);
  if (/^borgo/.test(caso) && a.tribunette) guai.push(`${caso}: tribunette nel campo di paese`);
  if (/^(moderno_it|tedesco|olandese)/.test(caso) && (a.alti !== 4 || a.tetti !== 4)) guai.push(`${caso}: angoli chiusi alti ${a.alti | 0} / coperti ${a.tetti | 0} invece di 4/4`);
  if (/^spagnolo/.test(caso) && a.alti !== 4) guai.push(`${caso}: angoli chiusi alti ${a.alti | 0} invece di 4`);
  if (/^(catino|provino|comunale|inglese)/.test(caso) && (a.alti | 0)) guai.push(`${caso}: angolo alzato dove non e' chiuso`);
  if ((a.testate | 0) < (/^borgo/.test(caso) ? 2 : 8)) guai.push(`${caso}: testate delle tribune ${a.testate | 0}`);
  if (!ROSSO) { const r = await misura(tpl, cap, true); const msR = (r.costo.angolo.ms || 0) + (r.costo.tv.ms || 0); sV += msV; sR += msR;
    riga += ` | prima: mesh ${r.meshes} · draw call ${r.costo.angolo.calls}/${r.costo.tv.calls} · ms ${r.costo.angolo.ms?.toFixed(1)}/${r.costo.tv.ms?.toFixed(1)} · costo ${(100 * (msV / msR - 1)).toFixed(1)}%`;
    if (!(msR > 0 && msV > 0)) guai.push(`${caso}: costo non misurato (cieco)`); }
  console.log(riga);
}
if (!ROSSO) { const c = 100 * (sV / sR - 1); console.log(`costo complessivo dei fotogrammi: ${c.toFixed(1)}% (tetto 15%)`); if (!(c <= 15)) guai.push(`costo ${c.toFixed(1)}% oltre il 15%`); }
await b.close(); srv.close();
console.log(guai.length ? '❌ angoli-2112: ' + guai.join(' · ') : '✅ angoli-2112: angoli rifiniti in ogni stile, costo entro il tetto');
process.exit(guai.length ? 1 : 0);
