#!/usr/bin/env node
/* [giri 2521-2522 · PO-2748/2749] GUARDIANO «il bilancio di fine stagione non si blocca». Salvataggio pro nato sulla 7.999.690 (S1, settimana 40):
   la stagione si chiude con l'intervista della settimana ancora aperta, che sul bilancio non e' disegnata.
   A  via normale: «Inizia Stagione» si accende entro 7 s e gli avvisi in coda stanno nel riquadro
   B  via di sicurezza da sola (__CPM_NO_G2521): si accende comunque entro 12 s, stessi avvisi nel riquadro
   S  in A e B la carriera prosegue: stagione 2, settimana 1, premi e storico della stagione 1 uguali a prima, l'intervista rimasta aperta
      aspetta la risposta e si chiude, l'apertura risponde, nessun errore
   Rosso (--rosso: __CPM_NO_G2521/2522): dopo 20 s il tasto e' ancora spento. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso'), S = fs.readFileSync(new URL('./fixtures/save-2521-690-pro-sett40.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser();
async function giro(flags, max) {
  const err = [], page = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page); page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await page.addInitScript(([s, f]) => { window.__CPM_GLB = false; for (const x of f) window[x] = 1; if (!sessionStorage.getItem('__i')) { localStorage.setItem('cpm-v3', s); sessionStorage.setItem('__i', '1'); } }, [S, flags]);
  const tocca = (src, ms = 15000) => page.waitForFunction(s => { const x = [...document.querySelectorAll('button')].reverse().find(x => x.offsetParent && !x.disabled && new RegExp(s, 'i').test(x.innerText.replace(/\s+/g, ' '))); if (x) x.click(); return !!x; }, src, { timeout: ms, polling: 100 }).then(() => true, () => false);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await tocca('continua', 90000); await page.waitForSelector('[data-cpm="intervista231"]', { timeout: 30000 });
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); C.step(); });
  await page.waitForSelector('[data-cpm="gala51"]', { timeout: 30000 }); await tocca('salta il gal'); await sleep(400);
  const premi = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return JSON.stringify([p.trophies, p.playerAwards, (p.history || []).slice(0, 1), p.totalGoals, p.totalMatches]); });
  const coda = await page.evaluate(() => (window.__CPM_NOTIFQ223 || []).filter(m => !(window.__CPM_TOAST223 || []).includes(m)));
  await tocca('vai al bilancio'); await page.waitForFunction(() => /Riepilogo in corso|Inizia Stagione/i.test(document.body.innerText), null, { timeout: 20000 });
  const t0 = Date.now(), R = { p0: await premi(), coda };
  R.acceso = await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Inizia Stagione/i.test(x.innerText) && !x.disabled), null, { timeout: max, polling: 100 }).then(() => true, () => false); R.s = (Date.now() - t0) / 1000;
  R.riq = await page.evaluate(() => (document.querySelector('[data-cpm="avvisi1548"]') || {}).innerText || ''); R.rete = await page.evaluate(() => window.__CPM_G2522 || 0);
  if (R.acceso) { await tocca('inizia stagione'); await page.waitForFunction(() => { const p = window.__CPM_CAREER.snapshot(); return p.season === 2 && p.week === 1; }, null, { timeout: 30000 }).catch(() => {}); await sleep(2500);
    R.dopo = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { s: p.season, w: p.week, iv: !!document.querySelector('[data-cpm="intervista231"]') }; }); R.p1 = await premi();
    for (let i = 0; i < 8 && await page.$('[data-cpm="intervista231"]'); i++) { await page.evaluate(() => { const q = [...document.querySelectorAll('[data-cpm="intervista231"] button')].filter(x => !x.disabled && x.offsetParent); if (q.length) q[q.length - 1].click(); }); await sleep(900); } R.ivChiusa = !await page.$('[data-cpm="intervista231"]');
    if (process.env.OUT) await page.screenshot({ path: `${process.env.OUT}/${flags.length}.png` }); R.apre = await tocca('avvia stagione', 5000); }
  await page.close(); return { ...R, err };
}
const giri = ROSSO ? [['rosso', ['__CPM_NO_G2521', '__CPM_NO_G2522'], 20000]] : [['A normale', [], 7000], ['B sicurezza', ['__CPM_NO_G2521'], 12000]];
const R = await Promise.all(giri.map(([, f, m]) => giro(f, m))); await b.close(); srv.close();
const norm = s => s.replace(/[^\p{L}\p{N}]+/gu, ' ').toLowerCase().trim();
const buono = r => r.acceso && r.coda.length > 0 && r.coda.every(m => norm(r.riq).includes(norm(m))) && r.dopo && r.dopo.s === 2 && r.dopo.w === 1 && r.p0 === r.p1 && r.dopo.iv && r.ivChiusa && r.apre && !r.err.length;
R.forEach((r, i) => console.log(`${giri[i][0]}: acceso ${r.acceso} in ${r.s}s · coda ${JSON.stringify(r.coda)} · riquadro ${JSON.stringify(r.riq)} · rete ${r.rete} · dopo ${JSON.stringify(r.dopo)} · premi uguali ${r.p0 === r.p1} · intervista chiusa ${r.ivChiusa} · apertura ${r.apre} · errori ${r.err.join('|') || 0}`));
if (ROSSO) { const cade = !R[0].acceso && !R[0].err.length; console.log(cade ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede la differenza'); process.exit(cade ? 0 : 1); }
const ok = buono(R[0]) && R[0].rete === 0 && buono(R[1]) && R[1].rete === 1; console.log(ok ? 'VERDE: PASSA' : 'VERDE: CADE'); process.exit(ok ? 0 : 1);
