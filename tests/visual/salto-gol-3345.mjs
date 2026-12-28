#!/usr/bin/env node
/* [giro 3345 · PO-3572] IL SALTO DOPO IL GOL. Banco, corpi accesi, una pagina per braccio: un gol dell'eroe (gi66 az.0) con l'esultanza imposta, due volte (salto con le braccia al cielo,
   saltello dell'applauso). Prima l'eroe saliva dritto coi piedi oltre 1 u da terra. Testimone __CPM_S3345: tempo dell'esultanza, quota della radice, caviglia piu' bassa, piega del ginocchio.
   Verde: prima dello stacco il ginocchio si piega di almeno 45 gradi in piu' (30 nel saltello) coi piedi a terra (caviglia entro 0,08 u da dov'era), la radice non sale oltre 0,5 u, all'atterraggio
   il ginocchio si piega di nuovo di almeno 25 gradi (15), e alla fine la gamba torna com'era (entro 12 gradi). Rosso (__CPM_NO_G3345): il salto supera 1 u e prima dello stacco non si piega. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch } = await import('./lib/harness.mjs');
const VOCI = ['jump_arms_up', 'applause'], srv = await startServer(), port = srv.address().port, b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page); await page.addInitScript(r => { window.__CPM_S3345 = []; if (r) window.__CPM_NO_G3345 = 1; }, rosso);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 120)));
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 60000 }).catch(() => {});
  await page.evaluate(() => { const o = window.pickCelebration; window.pickCelebration = (c, x) => (window.CELEBRATIONS || []).find(y => y.id === window.__P3345) || o(c, x); });
  const out = {};
  for (const v of VOCI) {
    await page.evaluate(v => { window.__P3345 = v; delete window.__CPM_FORCE_OUTCOME; window.__CPM_FORCE_SIT(66, true); }, v);
    const s0 = await page.evaluate(() => window.__CPM_SCENET || 0); await page.waitForFunction(x => (window.__CPM_SCENET || 0) >= x, s0 + 0.8, { timeout: 15000, polling: 60 }).catch(() => {});
    await page.evaluate(() => { window.__CPM_S3345 = []; window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); });
    await page.waitForFunction(() => window.__CPM_S3345.some(x => x[0] > 1.9), null, { timeout: 90000, polling: 80 }).catch(() => {}); /* l'esultanza e' passata: si aspetta il suo tempo, non un orologio */
    const S = await page.evaluate(() => window.__CPM_S3345); const q = S.map(x => x[1]), top = Math.max(0, ...q), i = q.findIndex(y => y > 0.02), im = q.indexOf(top), base = S.find(x => x[0] > 0) || [0, 0, 0, 0];
    const pre = S.filter((x, n) => i > 0 && n < i && x[0] > 0.38), dopo = S.filter((x, n) => n > im && x[1] < 0.02), fine = S[S.length - 1] || base, g = L => Math.max(0, ...L.map(x => x[3] - base[3]));
    out[v] = { n: S.length, top: +top.toFixed(2), carico: Math.round(g(pre)), scarto: +Math.max(0, ...pre.map(x => Math.abs(x[2] - base[2]))).toFixed(3), atterra: Math.round(g(dopo)), fine: Math.round(fine[3] - base[3]) }; }
  await page.close(); return { out, err }; }
const [v, r] = await Promise.all([braccio(0), braccio(1)]); await b.close(); srv.close(); const g = [];
for (const k of VOCI) { const V = v.out[k], R = r.out[k], A = k === 'jump_arms_up'; console.log(k + ' · verde ' + JSON.stringify(V) + ' · rosso ' + JSON.stringify(R));
  if (V.n < 15 || R.n < 15) { g.push(k + ' non giudicato'); continue; }
  if (V.top < 0.12 || V.top > 0.5) g.push(k + ' verde: salto di ' + V.top + ' u'); if (V.carico < (A ? 45 : 30)) g.push(k + ' verde: carico ' + V.carico + ' gradi'); if (V.scarto > 0.08) g.push(k + ' verde: piedi staccati nel carico, ' + V.scarto + ' u');
  if (V.atterra < (A ? 25 : 15)) g.push(k + ' verde: atterra rigido, ' + V.atterra + ' gradi'); if (Math.abs(V.fine) > 12) g.push(k + ' verde: la gamba non torna, ' + V.fine + ' gradi');
  if (A && R.top < 1) g.push('il rosso non separa: salto ' + R.top + ' u'); if (R.carico > 20) g.push(k + ' il rosso non separa: carico ' + R.carico); }
if (v.err.length) g.push('errori di pagina: ' + v.err[0]);
console.log(g.length ? '❌ salto-gol-3345 ROSSO: ' + g.join(' · ') : '✅ salto-gol-3345: si piega, stacca e atterra piegandosi'); process.exit(g.length ? 1 : 0);
