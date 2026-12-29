#!/usr/bin/env node
/* [giro 3501 · PO-3728, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] CHI TOCCA «AVVIA STAGIONE» DOPO POCHI SECONDI.
   Percorso vero, telefono 384x758, processore CPU volte piu' lento, secondo avvio del gioco (dischi gia' pieni): Continua · 6 s di Home · Avvia Stagione.
     A · la preparazione della piazza parte entro PARTE secondi da «Continua» (prima 4,2 s: la Home aspettava 3,6 s di quiete)
     B · il pullman si vede entro TETTO secondi dal tocco
     D · [giro 3502 · PO-3729] prima del tocco l'intervista della settimana non si prepara: col ritiro da fare il posto e' della piazza
     C · la Home, prima del tocco, non si ferma piu' di MASSIMO ms di fila (nei due bracci)
   Uso: npm run pronta-3501 · CPM_ROSSO=1 (__CPM_NO_G3501) deve fallire A (di solito anche B), mai C · CPM_ROSSO=3502 (__CPM_NO_G3502) deve fallire D. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs'); const { SAVE489, clicca } = await import('./misura-489.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', R02 = process.env.CPM_ROSSO === '3502', CPU = +(process.env.CPM_CPU || 2), PARTE = 3, TETTO = +(process.env.CPM_TETTO || 3), MASSIMO = 600, WH = 6000;
const srv = await startServer(), b = await launchBrowser(), ko = new Set(), err = []; const ok = (l, c, m) => { if (!c) ko.add(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await page.addInitScript(([s, r, r2]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_G2794: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3501: 1 } : {}, r2 ? { __CPM_NO_G3502: 1 } : {}); try { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); } catch (e) {}
  window.__CPM_SORTE3524 = true;/* l'intervista della settimana esce a caso: qui c'e' sempre */ window.__L = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
}, [JSON.stringify(SAVE489), ROSSO, R02]);
const su = () => page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
const continua = async () => { await sleep(1500); const t = await page.evaluate(() => performance.now()); await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await sleep(1200); await clicca(page, '^Non ora$'); return t; };
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await su(); await continua(); await sleep(16000);
await page.reload({ waitUntil: 'load', timeout: 120000 }); await su(); const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
const tc = await continua(); await sleep(WH);
const ta = await page.evaluate(() => performance.now()), zona = await page.evaluate(() => { const z = (window.__CPM_W3441 || {}).zona; return z && z.t0 || null; }); await page.locator('button', { hasText: /Avvia Stagione/i }).last().click({ timeout: 20000 });
const pronto = await page.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.pronta && window.__CPM_G1020.fot > 2 && performance.now(), null, { timeout: 60000, polling: 100 }).then(h => h.jsonValue()).catch(() => null);
const R = await page.evaluate(() => ({ L: window.__L, t0: ((window.__CPM_W3441 || {}).partenza || {}).t0 || null })), parte = R.t0 ? (R.t0 - tc) / 1000 : null, F = R.L.filter(x => x[0] >= tc + 300 && x[0] < ta).map(x => x[1]), lungo = Math.max(0, ...F);
ok('A', parte !== null && parte <= PARTE, `la preparazione parte ${parte === null ? 'mai' : parte.toFixed(1) + ' s'} dopo «Continua» (tetto ${PARTE})`);
ok('B', !!pronto && (pronto - ta) / 1000 <= TETTO, `pullman visibile ${pronto ? ((pronto - ta) / 1000).toFixed(2) + ' s' : 'mai'} dopo il tocco (tetto ${TETTO})`);
ok('D', !zona, zona ? `l'intervista si prepara ${((zona - tc) / 1000).toFixed(1)} s dopo «Continua», davanti alla piazza` : 'l\'intervista aspetta');
ok('C', F.length > 0 && lungo <= MASSIMO, `fermo piu' lungo della Home ${lungo} ms, somma ${F.reduce((a, x) => a + x, 0)} ms (tetto ${MASSIMO})`);
ok('E', !err.length, `errori ${err.length ? err[0] : 0}`);
await b.close(); srv.close(); const atteso = R02 ? ko.has('D') && !ko.has('E') : ROSSO ? ko.has('A') && !ko.has('C') && !ko.has('E') : !ko.size; console.log(`${atteso ? 'PASS' : 'FAIL'} [${R02 ? 'rosso 3502' : ROSSO ? 'rosso' : 'verde'}] toccare presto Avvia Stagione`); process.exit(atteso ? 0 : 1);
