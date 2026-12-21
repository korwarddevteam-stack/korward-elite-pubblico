#!/usr/bin/env node
/* [giro 1085 · PO-1315, Antonio 18/12: stadio del pullman «sempre uguale» e «omini neri disegnati nel pullman»] GUARDIANO NON-gate pullman-1315.
   1) CENSIMENTO  facciata1315 su TUTTI i club professionistici (CLUBS): almeno 4 stili diversi, nessuno sopra il 60%, altezze diverse.
   2) BANCO       la scena del pullman (__CPM_APRI1020, 412x915) per tre avversari di impianto diverso: stile del testimone = stile della scheda,
                  almeno 2 stili diversi fra i tre, nessuna sagoma disegnata nei finestrini (G.figure1315 0), tifosi > 0, nessun errore.
   Rosso window.__CPM_NO_G1315 = la facciata di prima: un solo stile («classico»), sagome nei finestrini.
   Uscita 0 solo con verde VERDE e rosso ROSSO. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const CLUB = { id: 'parm', n: 'FC Parmense', a: 'PAR', c: '#1d4ed8', c2: '#f8fafc' };
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { localStorage.setItem('cpm-intro-seen', '1'); if (r) window.__CPM_NO_G1315 = 1; }, rosso);
  const o = {};
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => typeof window.__CPM_APRI1020 === 'function', null, { timeout: 90000 });
    o.cens = await page.evaluate(() => { if (typeof facciata1315 !== 'function' || typeof CLUBS === 'undefined') return null;
      const L = CLUBS.filter(c => c && c.lg && c.lg !== 'Nazionale'), cnt = {}, hs = new Set(); const scelti = {};
      for (const c of L) { const f = (typeof _g1315 === 'function' && _g1315()) ? facciata1315(c) : { stile: 'classico', h: 20 }; cnt[f.stile] = (cnt[f.stile] || 0) + 1; hs.add(f.h); if (!scelti[f.stile]) scelti[f.stile] = c; }
      return { n: L.length, cnt, altezze: hs.size, scelti: Object.fromEntries(Object.entries(scelti).map(([k, c]) => [k, { id: c.id, n: c.n, a: c.a, c: c.c, c2: c.c2, lg: c.lg, p: c.p }])) }; });
    /* tre avversari di stile diverso (dal censimento del braccio verde, passato dal chiamante) */
    o.banco = [];
    for (const opp of (braccio.avv || [])) {
      await page.evaluate(p => { window.__CPM_G1020 = null; window.__CPM_FERMA1020 = 3; window.__CPM_APRI1020(p); }, { club: CLUB, opp, stadio: 'Stadio ' + opp.n });
      await page.waitForFunction(() => window.__CPM_G1020 && (window.__CPM_G1020.tScena >= 2.99 || window.__CPM_G1020.errore), null, { timeout: 90000 }).catch(() => {});
      await sleep(400);
      o.banco.push(await page.evaluate(id => { const G = window.__CPM_G1020 || {}; return { id, stile: G.facciata1315 && G.facciata1315.stile, atteso: (typeof facciata1315 === 'function' && typeof _g1315 === 'function' && _g1315()) ? facciata1315(CLUBS.find(c => c.id === id)).stile : 'classico', figure: G.figure1315 || 0, tifosi: G.tifosi, errore: G.errore }; }, opp.id));
    }
  } catch (e) { o.motivo = String(e.message).slice(0, 200); }
  o.errs = errs; await ctx.close(); return o;
}
const giudica = (o, rosso) => { const m = [];
  if (!o.cens) return ['censimento non letto' + (o.motivo ? ': ' + o.motivo : '')];
  const st = Object.keys(o.cens.cnt), max = Math.max(...Object.values(o.cens.cnt)) / o.cens.n;
  if (st.length < 4) m.push(`stili ${st.length} < 4`); if (max > 0.6) m.push(`uno stile al ${(max * 100).toFixed(0)}%`); if (o.cens.altezze < 3) m.push(`altezze diverse ${o.cens.altezze} < 3`);
  if (o.banco.length < 3) m.push('banco: meno di 3 scene');
  if (new Set(o.banco.map(b => b.stile)).size < 2) m.push('banco: un solo stile a schermo');
  for (const b of o.banco) { if (b.stile !== b.atteso) m.push(`${b.id}: a schermo ${b.stile}, scheda ${b.atteso}`); if (b.figure > 0) m.push(`${b.id}: ${b.figure} sagome nei finestrini`); if (!(b.tifosi > 0)) m.push(`${b.id}: tifosi ${b.tifosi}`); if (b.errore) m.push(`${b.id}: errore ${b.errore}`); }
  if (o.errs.length) m.push('errori di pagina: ' + o.errs[0]);
  return m; };
/* il verde sceglie gli avversari: il primo club di tre stili diversi (classico compreso se c'e') */
braccio.avv = [];
const V0 = await braccio(false);
if (V0.cens) braccio.avv = Object.values(V0.cens.scelti).slice(0, 3);
const V = braccio.avv.length ? await braccio(false) : V0, Rr = await braccio(true);
const mV = giudica(V, false), mR = giudica(Rr, true);
console.log('censimento verde:', JSON.stringify(V.cens && { n: V.cens.n, cnt: V.cens.cnt, altezze: V.cens.altezze }));
console.log('banco verde:', JSON.stringify(V.banco)); console.log('banco rosso:', JSON.stringify(Rr.banco));
await browser.close(); srv.close();
const verde = mV.length === 0, rossoOk = mR.length > 0 && Rr.banco.some(b => b.figure > 0);
console.log(`ROSSO (__CPM_NO_G1315): ${rossoOk ? 'ROSSO come atteso' : 'NON rosso'} — ${mR.join(' · ') || 'nessun difetto'}`);
console.log(`VERDE: ${verde ? 'VERDE' : 'ROSSO'}${mV.length ? ' — ' + mV.join(' · ') : ''}`);
process.exit(verde && rossoOk ? 0 : 1);
