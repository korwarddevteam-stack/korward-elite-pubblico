#!/usr/bin/env node
/* [giro 1117 · PO-1348, Antonio 21/12 «Ok all'idea dell'aereo»] GUARDIANO NON-gate aereo-1348: LA TRASFERTA EUROPEA ARRIVA IN AEREO.
   1) QUANDO  aereo1348: si' per euro_group/euro_ko fuori casa, no in casa, no in campionato o in coppa nazionale (quelle restano al pullman).
   2) BANCO   la scena (__CPM_APRI1348, 412x915): parte, il jet resta nel quadro (>= 90% dei campioni da 1,5 s), da fermo e' alto almeno
              0,12 del quadro, lampeggiano le luci, luci blu del raccordo accese, finisce DA SOLA (come 'fine') entro 12 s di parete,
              «Salta» chiude subito (come 'salta'); nessun errore di pagina, nessun errore WebGL.
   3) FLUSSO  la partita monta Aereo1348 quando bus1020.aereo e Pullman1020 altrimenti (statico sulla pagina ricomposta).
   Rosso window.__CPM_NO_G1348 = il pullman anche in Europa: QUANDO deve dire «no» sulle trasferte europee.
   Uscita 0 solo con verde VERDE e rosso ROSSO. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage();
  await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { localStorage.setItem('cpm-intro-seen', '1'); if (r) window.__CPM_NO_G1348 = 1; }, rosso);
  const o = {};
  try {
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => typeof window.__CPM_APRI1348 === 'function' && typeof window.__CPM_QUANDO1348 === 'function', null, { timeout: 90000 });
    o.q = await page.evaluate(() => { const f = window.__CPM_QUANDO1348;
      return { girone: f({ context: 'euro_group', isHome: false }), ko: f({ context: 'euro_ko', isHome: false }), casa: f({ context: 'euro_ko', isHome: true }),
        campionato: f({ context: 'career', isHome: false }), coppa: f({ context: 'cup', isHome: false }) }; });
    if (!rosso) {
      const pr = await page.evaluate(() => { const L = CLUBS.filter(x => x && x.lg && x.lg !== 'Nazionale'); const c = L[3], av = L[60];
        window.__CPM_G1348 = null; window.__CPM_FINE1348 = null; window.__CPM_APRI1348({ club: c, opp: av, stadio: 'Stadio ' + av.n }); return performance.now(); });
      await page.waitForFunction(() => window.__CPM_FINE1348 != null || (window.__CPM_G1348 && window.__CPM_G1348.errore), null, { timeout: 120000 }).catch(() => {});
      o.banco = await page.evaluate(t0 => { const G = window.__CPM_G1348 || {}; const Q = (G.quadro || []).filter(q => q[0] >= 1.5), fermo = Q.filter(q => q[0] >= 5.7);
        return { fine: window.__CPM_FINE1348, parete: +((performance.now() - t0) / 1000).toFixed(1), fineS: G.fineS, errore: G.errore, n: Q.length, dentro: Q.length ? Q.filter(q => q[1]).length / Q.length : 0,
          altezza: fermo.length ? Math.min(...fermo.map(q => q[2])) : null, lampi: G.lampi, blu: G.luciBlu, pezzi: G.pezzi }; }, pr);
      await page.evaluate(() => { window.__CPM_FINE1348 = null; const L = CLUBS.filter(x => x && x.lg && x.lg !== 'Nazionale'); window.__CPM_APRI1348({ club: L[5], opp: L[70] }); });
      await page.waitForFunction(() => window.__CPM_G1348 && window.__CPM_G1348.pronta, null, { timeout: 90000 }).catch(() => {});
      await sleep(800); try { await page.locator('[data-cpm="salta1348"]').click({ timeout: 10000 }); } catch (e) {}
      await sleep(400); o.salta = await page.evaluate(() => window.__CPM_FINE1348);
      { const h = fs.readFileSync(new URL('../../src/15-live-match.jsx', import.meta.url), 'utf8');
        o.flusso = h.includes('d.aereo?<Aereo1348 ') && h.includes(':<Pullman1020 ') && h.includes('{bus1020&&(phase==="formations"')/* [giro 3464] la scelta sta in _arrivo1020, usata dalla preparazione e dalla scena */ && h.includes('aereo1348({context,isHome:isMatchHome})'); }
    }
  } catch (e) { o.motivo = String(e.message).slice(0, 200); }
  o.errs = errs; await ctx.close(); return o;
}
const V = await braccio(false), R = await braccio(true);
const m = [];
if (!V.q) m.push('QUANDO non letto' + (V.motivo ? ': ' + V.motivo : ''));
else { if (!V.q.girone || !V.q.ko) m.push('trasferta europea senza aereo'); if (V.q.casa || V.q.campionato || V.q.coppa) m.push('aereo fuori dalle trasferte europee: ' + JSON.stringify(V.q)); }
const B = V.banco || {};
if (!V.banco) m.push('banco non giocato');
else { if (B.errore) m.push('errore ' + B.errore); if (B.fine !== 'fine') m.push(`la scena non finisce da sola (${B.fine})`); if (B.parete > 14) m.push(`finita dopo ${B.parete} s di parete`);
  if (B.n < 8) m.push(`pochi campioni (${B.n})`); if (B.dentro < 0.9) m.push(`aereo nel quadro ${(B.dentro * 100).toFixed(0)}% < 90`); if (!(B.altezza >= 0.12)) m.push(`aereo fermo alto ${B.altezza} < 0,12 del quadro`);
  if (!(B.lampi > 0)) m.push('luci di bordo spente'); if (!(B.blu > 0)) m.push('raccordo senza luci blu'); }
if (V.salta !== 'salta') m.push(`«Salta» non chiude (${V.salta})`);
if (!V.flusso) m.push('flusso: la partita non sceglie fra aereo e pullman');
if (V.errs.length) m.push('errori di pagina: ' + V.errs[0]);
const rossoOk = !!R.q && !R.q.girone && !R.q.ko;
console.log('verde:', JSON.stringify({ q: V.q, banco: V.banco, salta: V.salta, flusso: V.flusso }));
console.log('rosso:', JSON.stringify({ q: R.q, motivo: R.motivo }));
await browser.close(); srv.close();
console.log(`ROSSO (__CPM_NO_G1348): ${rossoOk ? 'ROSSO come atteso (in Europa torna il pullman)' : 'NON rosso'}`);
console.log(`VERDE: ${m.length ? 'ROSSO — ' + m.join(' · ') : 'VERDE'}`);
process.exit(!m.length && rossoOk ? 0 : 1);
