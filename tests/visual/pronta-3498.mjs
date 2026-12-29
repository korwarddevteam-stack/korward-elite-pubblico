#!/usr/bin/env node
/* [giro 3498 · PO-3725, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] IL RITIRO SI APRE GIA' PRONTO.
   Percorso vero (Continua · Avvia Stagione · Parti per il ritiro), 384x758, processore CPU volte piu' lento, WH ms di Home prima di partire:
     A · da quando la pagina del ritiro copre lo schermo a quando il campo si vede: al massimo TETTO secondi
     B · la scena dei due bracci e' la stessa: stessi corpi, stessa scena della prima pagina
     C · mentre si prepara la Home non si ferma piu' di MASSIMO ms di fila (fino al tocco su «Avvia Stagione»: dopo si monta il pullman, che si ferma anche senza il ritiro)
     D · finito il racconto non resta nessuna scena in attesa
   Uso: npm run pronta-3498 · CPM_ROSSO=1 (__CPM_NO_G3498) deve fallire A · CPM_ROSSO=3656 (__CPM_NO_G3656: il campo torna in fila quando si apre il pullman) deve fallire A. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs'); const { SAVE489, clicca, statoR } = await import('./misura-489.mjs');
const R56 = process.env.CPM_ROSSO === '3656', ROSSO = process.env.CPM_ROSSO === '1' || R56, CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 1.5), MASSIMO = +(process.env.CPM_MASSIMO || 1500), WH = +(process.env.CPM_WH || 15000), FOTO = process.env.CPM_FOTO || '';
const srv = await startServer(), b = await launchBrowser(), ko = new Set(), err = []; const ok = (l, c, m) => { if (!c) ko.add(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_G2794: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r === 2 ? { __CPM_NO_G3656: 1 } : r ? { __CPM_NO_G3498: 1 } : {}); try { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); } catch (e) {}
  window.__L = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
  const R = window.__R98 = { a: null, v: null }; const g = () => { const C = document.querySelector('[data-cpm="ritiro489"]'); if (C && R.a == null) R.a = performance.now();
    if (C) { const cv = [...C.querySelectorAll('canvas')].filter(c => c.width > 50 && c.getBoundingClientRect().height > 90), veli = [...C.querySelectorAll('[data-att2756],[data-att1175a],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5);
      if (cv.length && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')) && (window.__CPM_R481 || {}).pronta) { R.v = performance.now(); return; } } requestAnimationFrame(g); }; requestAnimationFrame(g); }, [JSON.stringify(SAVE489), R56 ? 2 : +ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await sleep(1500); await clicca(page, '^Non ora$');
const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); const t0 = await page.evaluate(() => performance.now()); await sleep(WH);
const [W, t1] = await page.evaluate(() => [(window.__CPM_W3441 || {}).ritiro || null, performance.now()]);
for (let k = 0; k < 8 && !(await page.locator('button', { hasText: /Parti per il ritiro/i }).count()); k++) { try { await page.locator('button', { hasText: /Avvia Stagione/i }).last().click({ timeout: 5000 }); } catch (e) {} await sleep(1200); }
if (FOTO) await page.screenshot({ path: `${FOTO}/ritiro-0-${ROSSO ? 'rosso' : 'verde'}.png` });
const tc = await page.evaluate(() => performance.now()); await page.locator('button', { hasText: /Parti per il ritiro/i }).last().click({ timeout: 10000 });
await page.waitForFunction(() => window.__R98.v, null, { timeout: 90000, polling: 200 }); if (FOTO) await page.screenshot({ path: `${FOTO}/ritiro-1-${ROSSO ? 'rosso' : 'verde'}.png` });
const R = await page.evaluate(() => ({ ...window.__R98, L: window.__L, modo: document.querySelector('[data-cpm="ritiro489"]').dataset.scena518 })), S = await statoR(page);
const lungo = Math.max(0, ...R.L.filter(x => x[0] > t0 && x[0] < t1).map(x => x[1]));
console.log(`  preparata in Home: ${W ? JSON.stringify({ s: W.pronta ? +((W.pronta - W.t0) / 1000).toFixed(1) : null }) : 'no'} · tocco → pagina del ritiro ${((R.a - tc) / 1000).toFixed(2)} s · tocco → campo visibile ${((R.v - tc) / 1000).toFixed(2)} s`);
ok('A', (R.v - R.a) / 1000 <= TETTO, `pagina aperta senza campo per ${((R.v - R.a) / 1000).toFixed(2)} s (tetto ${TETTO})`);
ok('B', S && S.pronta && (S.corpi == null || S.corpi >= 8), `prima pagina «${R.modo}», corpi ${S && S.corpi}`);
ok('C', lungo <= MASSIMO, `fermo piu' lungo in Home ${lungo} ms (tetto ${MASSIMO})`); { const v = R.L.filter(x => x[0] > t1 && x[0] < R.a).map(x => x[1]); console.log(`  (durante il pullman: fermo più lungo ${Math.max(0, ...v)} ms, in tutto ${v.reduce((a, x) => a + x, 0)} ms)`); }
for (let k = 0; k < 14 && await clicca(page, '^(Vai al finale|Avanti)'); k++) await sleep(500); await page.evaluate(() => { const D = [...document.querySelectorAll('button')].filter(x => x.offsetParent && !/Salta|Vai|Avanti/.test(x.textContent)); D.length && D[D.length > 1 ? 0 : 0].click(); }); await sleep(2500);
const D = await page.evaluate(() => ({ el: document.querySelectorAll('[data-k3441="ritiro"],[data-k3441="partenza"]').length, altre: [...document.querySelectorAll('[data-pronta3441]')].map(e => e.dataset.k3441 + ' ' + e.dataset.pronta3441).join()/* [giro 3559] a ritiro chiuso un'altra scena in fila puo' ripartire */, rit: !!document.querySelector('[data-cpm="ritiro489"]') })); ok('D', !D.el && !D.rit, `alla fine ${JSON.stringify(D)}`);
ok('E', !err.length, `errori ${err.length ? err[0] : 0}`);
await b.close(); srv.close(); const atteso = ROSSO ? ko.has('A') && !['B', 'E'].some(x => ko.has(x)) : !ko.size; console.log(`${atteso ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] il ritiro si apre gia' pronto`); process.exit(atteso ? 0 : 1);
