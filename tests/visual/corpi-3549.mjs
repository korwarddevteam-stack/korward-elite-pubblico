#!/usr/bin/env node
/* [giro 3549 · PO-3776, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] MENTRE UNA SCENA SI PREPARA DIETRO, LA HOME NON SI FERMA PER VESTIRE I CORPI.
   Ospedale, fisioterapia e festa vestivano piu' corpi (o il mister intero) in un colpo solo. COME MISURA, carriera vera, processore CPU volte piu' lento, i due bracci uno dopo l'altro:
     O, I · ospedale e fisioterapia: il pezzo di conto piu' lungo mentre si vestono i corpi (dal giro 3575: prima si giudicava il fermo della pagina intera, che nella fisioterapia senza il giro andava da 538 a 1508 ms), al massimo QUOTA del braccio rosso, con gli stessi corpi e la scena che si apre
     F · festa: il pezzo di conto piu' lungo della vestizione (__CPM_W1521.spogliatoio.mx) al massimo QUOTA del braccio rosso, con gli stessi corpi
   Il confronto e' fra bracci, non con un tetto in ms: una macchina carica rallenta tutti e due. Ogni braccio si misura una volta; una scena che non arriva e' rossa.
   Uso: npm run corpi-3549 [-- O|I|F] · il braccio rosso e' __CPM_NO_G3549, dentro la stessa corsa. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 2), QUOTA = 0.7, FOTO = process.env.CPM_FOTO || '', SOLO = process.argv.slice(2).filter(x => /^[OIF]$/.test(x));
const srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function apri(rosso, festa) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, f]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_IMPEGNI863: 1, __CPM_INFERMERIA1018: 1, __CPM_SCENE2569: 1 }, f ? { __CPM_FESTA387: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 } : {}, r ? { __CPM_NO_G3549: 1 } : {});
    try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} window.__L49 = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__L49.push([e.startTime, e.duration]))).observe({ entryTypes: ['longtask'] }); }, [testo, rosso, festa]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apri3438, null, { timeout: 60000 }); await sleep(3000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(12000); return { ctx, page, err };
}
async function scena(rosso, fam, dati, sel, nome) {
  const { ctx, page, err } = await apri(rosso, false), t0 = await page.evaluate(([f, d]) => { const t = performance.now(); window.__CPM_CAREER.apri3438(f, d); return t; }, [fam, dati]);
  await page.waitForFunction(s => document.querySelector(s), sel, { timeout: 60000, polling: 100 });
  const r = await page.evaluate(t => { const s = [window.__CPM_IMP863, window.__CPM_INF1018].filter(Boolean).pop() || {}; const W = (window.__CPM_W1521 || {}).impegno || (window.__CPM_W1521 || {}).infermeria; return { ms: s.fiato3549 || (W && W.mx) || 0, fermo: Math.round(Math.max(0, ...window.__L49.filter(x => x[0] >= t - 5).map(x => x[1]))), corpi: s.corpi | 0, pronta: !!s.pronta, s: +((performance.now() - t) / 1000).toFixed(1) }; }, t0);
  if (FOTO) { await sleep(3000); await page.screenshot({ path: `${FOTO}/3549-${nome}-${rosso ? 'rosso' : 'verde'}.png` }); } await ctx.close(); return { ...r, err };
}
async function festa(rosso) {
  const { ctx, page, err } = await apri(rosso, true);
  await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(), lega = m => m && (!m.type || m.type === 'league'), cal = (P.calendar || []).map(m => lega(m) ? { ...m, played: true, result: '2-0' } : m), n = cal.filter(lega).length;
    C.patch({ titleCelebSeason: 0, calendar: cal, standings: (P.standings || []).map(c => c.id === P.club.id ? { ...c, played: n, wins: n, gf: 2 * n, gd: 2 * n, pts: 3 * n } : { ...c, played: n, losses: n, ga: 2, gd: -2, pts: 0 }) }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); });
  const arriva = await page.waitForFunction(() => { const W = window.__CPM_W1521 && window.__CPM_W1521.spogliatoio, P = window.__CPM_W3441 && window.__CPM_W3441.festa; return W && P && P.pronta; }, null, { timeout: 60000, polling: 200 }).then(() => true).catch(() => false);
  const r = await page.evaluate(() => ({ ms: ((window.__CPM_W1521 || {}).spogliatoio || {}).mx || 0, pezzi: ((window.__CPM_W1521 || {}).spogliatoio || {}).pezzi || 0, corpi: (window.__CPM_G854 || {}).corpi | 0 })); await ctx.close(); return { ...r, pronta: arriva, err };
}
const CASI = { O: ['ospedale', r => scena(r, 'impegno', { tipo: 'ospedale' }, '[data-cpm="impegno863"]', 'ospedale')], I: ['fisioterapia', r => scena(r, 'infermeria', { tipo: 'fisio', label: 'Stiramento' }, '[data-cpm="infermeria1018"]', 'fisio')], F: ['festa', festa] };
try { for (const [l, [nome, f]] of Object.entries(CASI)) { if (SOLO.length && !SOLO.includes(l)) continue; const v = await f(false), r = await f(true);
  ok(l, v.pronta && r.pronta && v.ms > 0 && v.corpi > 0 && v.corpi === r.corpi && !v.err.length && v.ms <= QUOTA * r.ms, `${nome}: vestire i corpi, pezzo piu' lungo ${v.ms} ms, senza il giro ${r.ms} ms (quota ${(v.ms / r.ms).toFixed(2)}, massimo ${QUOTA}) ${v.fermo ? `· fermo piu' lungo della pagina ${v.fermo}/${r.fermo} ms ` : ''}· corpi ${v.corpi}/${r.corpi} · pronte ${v.pronta}/${r.pronta}${v.s ? ` · aperta dopo ${v.s}/${r.s} s` : ''}${v.err.length ? ' · ' + v.err[0] : ''}`); }
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS i corpi si vestono a pezzi dietro la Home'); process.exit(ko.length ? 1 : 0);
