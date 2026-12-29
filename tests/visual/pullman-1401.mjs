#!/usr/bin/env node
/* [giri 1400-1401 · PO-1627/1628, Antonio 22/12 «Nella scena 3d migliora il pullman e lo stadio deve essere diverso in base allo stadio del
   club»] GUARDIANO NON-gate pullman-1401 (scena del pullman in trasferta, __CPM_APRI1020, 412x915, pagina nuova per braccio).
   1) CENSIMENTO facciata1315 su tutti i club professionistici: almeno 7 stili, nessuno sopra il 25%, la facciata «classica» sotto il 5%,
      almeno 4 fondali diversi (la citta' dietro lo stadio, fondo1239 come in partita).
   2) BANCO tre trasferte (ferro di cavallo, collina, storico italiano): lo stile a schermo e' quello della scheda, i pezzi 3D dell'impianto
      ci sono (G.extra1400.pezzi > 0), il fondale disegnato e' quello della scheda (__CPM_PULL1180.fondo1400), il pullman e' quello nuovo
      (G.bus1401 con il muso inclinato), nessuna sagoma nei finestrini, nessun errore.
   Rosso window.__CPM_NO_G1400 + __CPM_NO_G1401 = la scena di prima. Uscita 0 solo con verde VERDE e rosso ROSSO. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const CLUB = { id: 'mon', n: 'FC Monaco', a: 'MON', c: '#dc2626', c2: '#f8fafc' };
const KINDS = ['ferro', 'collina', 'rampe'];
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { localStorage.setItem('cpm-intro-seen', '1'); if (r) { window.__CPM_NO_G1400 = 1; window.__CPM_NO_G1401 = 1; } }, rosso);
  const o = { banco: [] };
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => typeof window.__CPM_APRI1020 === 'function', null, { timeout: 90000 });
    o.cens = await page.evaluate(() => { const L = CLUBS.filter(c => c && c.lg && c.lg !== 'Nazionale'), cnt = {}, fondi = {}, per = {};
      for (const c of L) { const f = facciata1315(c), s = stadiumConfigFor(c); cnt[f.stile] = (cnt[f.stile] || 0) + 1; if (f.fondo) fondi[f.fondo] = (fondi[f.fondo] || 0) + 1;
        const tipo = (s.kind === 'collina' || s.fac3528 === 'collina') ? 'collina' : s.kind === 'ferro' ? 'ferro' : (!s.kind && s.template === 'storico_it') ? 'rampe' : null; if (tipo && !per[tipo]) per[tipo] = c.id; }
      return { n: L.length, cnt, fondi, per }; });
    for (const tipo of KINDS) { const id = o.cens.per[tipo]; if (!id) { o.banco.push({ tipo, manca: 1 }); continue; }
      await page.evaluate(([id, club]) => { const opp = CLUBS.find(c => c.id === id); window.__CPM_G1020 = null; window.__CPM_PULL1180 = null; window.__CPM_FERMA1020 = 3;
        window.__CPM_APRI1020({ club, opp, stadio: stadiumConfigFor(opp).name }); }, [id, CLUB]);
      await page.waitForFunction(() => window.__CPM_G1020 && (window.__CPM_G1020.tScena >= 2.99 || window.__CPM_G1020.errore), null, { timeout: 120000 }).catch(() => {});
      await sleep(400);
      o.banco.push(await page.evaluate(([tipo, id]) => { const G = window.__CPM_G1020 || {}, P = window.__CPM_PULL1180 || {}, f = G.facciata1315 || {};
        return { tipo, id, stile: f.stile, fondo: (typeof citta2508 === 'function' && (citta2508(CLUBS.find(c => c.id === id)) || {}).nome) || f.fondo || null,/* [giro 2508] la citta' vera del club al posto del fondale generico */ fondoDisegnato: P.fondo1400 || null, extra: G.extra1400 ? G.extra1400.pezzi : 0, bus: G.bus1401 ? G.bus1401.rake : null,
          figure: G.figure1315 || 0, tifosi: G.tifosi, errore: G.errore }; }, [tipo, id]));
    }
  } catch (e) { o.motivo = String(e.message).slice(0, 200); }
  o.errs = errs; await ctx.close(); return o;
}
const giudica = o => { const m = [];
  if (!o.cens) return ['censimento non letto' + (o.motivo ? ': ' + o.motivo : '')];
  const st = Object.keys(o.cens.cnt), max = Math.max(...Object.values(o.cens.cnt)) / o.cens.n, cl = (o.cens.cnt.classico || 0) / o.cens.n;
  if (st.length < 7) m.push(`stili ${st.length} < 7`); if (max > 0.25) m.push(`uno stile al ${(max * 100).toFixed(0)}%`); if (cl >= 0.05) m.push(`facciata classica al ${(cl * 100).toFixed(0)}%`);
  if (Object.keys(o.cens.fondi).length < 4) m.push(`fondali ${Object.keys(o.cens.fondi).length} < 4`);
  for (const b of o.banco) { if (b.manca) { m.push(`${b.tipo}: nessun club`); continue; }
    if (b.stile !== b.tipo) m.push(`${b.id}: facciata ${b.stile}, attesa ${b.tipo}`); if (!(b.extra > 0)) m.push(`${b.id}: niente pezzi 3D dell'impianto`);
    if (!b.fondo || b.fondoDisegnato !== b.fondo) m.push(`${b.id}: fondale ${b.fondoDisegnato} invece di ${b.fondo}`);
    if (!(b.bus > 0.5)) m.push(`${b.id}: pullman di prima`); if (b.figure > 0) m.push(`${b.id}: ${b.figure} sagome`); if (!(b.tifosi > 0)) m.push(`${b.id}: tifosi ${b.tifosi}`); if (b.errore) m.push(`${b.id}: errore ${b.errore}`); }
  if (o.errs.length) m.push('errori di pagina: ' + o.errs[0]);
  return m; };
const V = await braccio(false), Rr = await braccio(true);
const mV = giudica(V), mR = giudica(Rr);
console.log('censimento verde:', JSON.stringify(V.cens && { n: V.cens.n, cnt: V.cens.cnt, fondi: V.cens.fondi }));
console.log('banco verde:', JSON.stringify(V.banco)); console.log('banco rosso:', JSON.stringify(Rr.banco));
await browser.close(); srv.close();
const verde = mV.length === 0, rossoOk = mR.length > 0;
console.log(`ROSSO (__CPM_NO_G1400 + __CPM_NO_G1401): ${rossoOk ? 'ROSSO come atteso' : 'NON rosso'} — ${mR.join(' · ') || 'nessun difetto'}`);
console.log(`VERDE: ${verde ? 'VERDE' : 'ROSSO'}${mV.length ? ' — ' + mV.join(' · ') : ''}`);
process.exit(verde && rossoOk ? 0 : 1);
