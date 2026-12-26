#!/usr/bin/env node
/* [giro 2832 · PO-3059] GUARDIANO: NELLA PREMIAZIONE NESSUNO STA A GAMBE LARGHE. Cerimonia forzata (corpi accesi), tempo portato sul capitano che ha
   alzato la coppa e poi sull'eroe che la alza. Testimone __CPM_G2832: per ogni corpo fermo [caviglie prima, dopo] in metri per un'altezza di 1,80.
   VERDE: a posa piena (k 1) almeno 8 corpi, eroe compreso, tutti sotto 0,38 m. ROSSO (__CPM_NO_G2832): eroe oltre 0,42 m. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const MAX = 0.38, srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }), pe = []; await installCdnRoutes(page); page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CER_HOLD = true; if (r) window.__CPM_NO_G2832 = true; }, rosso);
  await openMatch(page, srv.address().port); await sleep(2500);
  await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ name: 'COPPA NAZIONALE', kind: 'cup' }));
  await page.waitForFunction(() => window.__CPM_CER425 && window.__CPM_CER425.beatsD, null, { timeout: 30000 }).catch(() => {});
  const sc = await page.evaluate(() => window.__CPM_CER425 || null), R = []; if (!sc) return { R, pe, err: 'cerimonia assente' };
  let acc = 0; for (let i = 0; i < sc.beats.length; i++) {
    if (/captain|lift/.test(sc.beats[i])) { const t = acc + sc.beatsD[i] * 0.6; await page.evaluate(t => { window.__CPM_CERT_SET = t; }, t);
      await page.waitForFunction(() => { const W = window.__CPM_G2832; const e = W && W.find(x => x.n === 'eroe'); return e && e.k >= 1; }, null, { timeout: 25000 }).catch(() => {}); await sleep(600);
      R.push({ beat: sc.beats[i], v: await page.evaluate(() => (window.__CPM_G2832 || []).filter(x => x.k >= 1)) }); }
    acc += sc.beatsD[i]; }
  const err = await page.evaluate(() => window.__CPM_E2832 || ''); await page.close(); return { R, pe, err };
}
const [V, X] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
const e = [], er = r => r.v.find(x => x.n === 'eroe'); if (V.err || V.pe.length) e.push('errore: ' + (V.err || V.pe[0]).slice(0, 200)); if (V.R.length < 2) e.push('non giudicato: momenti non visti');
for (const r of V.R) { const m = r.v.length ? Math.max(...r.v.map(x => x.a)) : 9; console.log(`verde ${r.beat}: ${r.v.length} corpi fermi, caviglie al massimo a ${m} m (eroe ${er(r) ? er(r).da + ' -> ' + er(r).a : 'assente'})`); if (r.v.length < 8 || !er(r)) e.push(`${r.beat}: solo ${r.v.length} corpi o eroe assente`); else if (m > MAX) e.push(`${r.beat}: caviglie a ${m} m`); }
const ros = X.R.length && X.R.every(r => er(r) && er(r).a > 0.42); console.log('rosso eroe: ' + X.R.map(r => r.beat + ' ' + (er(r) ? er(r).a : '-')).join(' · ')); if (!ros) e.push('il braccio rosso non e\' rosso');
console.log(e.length ? '❌ gambe-premio-2832 ROSSO: ' + e.join(' · ') : '✅ gambe-premio-2832 VERDE'); process.exit(e.length ? 1 : 0);
