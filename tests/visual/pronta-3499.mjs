#!/usr/bin/env node
/* [giro 3499 · PO-3726, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] «AVVIA STAGIONE» NON FERMA LA PAGINA.
   Percorso vero (Continua · WH ms di Home · Avvia Stagione), 384x758, processore CPU volte piu' lento. Dal tocco a un secondo dopo che il pullman si vede:
     A · la pagina non si ferma piu' di MASSIMO ms di fila
     B · il pullman si vede entro TETTO secondi, senza errori, con le cinque persone che salgono
   Uso: npm run pronta-3499 · CPM_ROSSO=1 (__CPM_NO_G3499) deve fallire A · CPM_WH = ms di Home prima del tocco (1500 = in fretta: si apre come prima del giro). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs'); const { SAVE489, clicca } = await import('./misura-489.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 3), MASSIMO = +(process.env.CPM_MASSIMO || 800), WH = +(process.env.CPM_WH || 15000), FOTO = process.env.CPM_FOTO || '';
const srv = await startServer(), b = await launchBrowser(), ko = new Set(), err = []; const ok = (l, c, m) => { if (!c) ko.add(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'day', __CPM_G2794: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3499: 1 } : {}); try { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); } catch (e) {}
  window.__L = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
}, [JSON.stringify(SAVE489), ROSSO]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await sleep(1500); await clicca(page, '^Non ora$');
const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); const t0 = await page.evaluate(() => performance.now()); await sleep(WH);
const ta = await page.evaluate(() => performance.now()); await page.locator('button', { hasText: /Avvia Stagione/i }).last().click({ timeout: 20000 });
const pronto = await page.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.pronta && window.__CPM_G1020.fot > 2 && performance.now(), null, { timeout: 60000, polling: 100 }).then(h => h.jsonValue()).catch(() => null); await sleep(1000);
if (FOTO) await page.screenshot({ path: `${FOTO}/avvia-${ROSSO ? 'rosso' : 'verde'}.png` });
const R = await page.evaluate(ta => { const g = window.__CPM_G1020 || {}, i = g.imbarco3342 || {}; return { L: window.__L.filter(x => x[0] >= ta - 50), n: i.n || 0, p: g.passi3499 || null, e: g.errore || i.errore || null }; }, ta), lungo = Math.max(0, ...R.L.map(x => x[1]));
console.log(`  pullman visibile dopo ${pronto ? ((pronto - ta) / 1000).toFixed(1) : '?'} s · fermi oltre 200 ms ${JSON.stringify(R.L.filter(x => x[1] > 200).map(x => [Math.round(x[0] - ta), x[1]]))}`);
ok('A', R.L.length > 0 && lungo <= MASSIMO, `fermo piu' lungo dal tocco ${lungo} ms (tetto ${MASSIMO})`);
ok('B', !!pronto && (pronto - ta) / 1000 <= TETTO && R.n === 5 && !R.e, `pullman ${pronto ? 'arrivato' : 'mai arrivato'}, persone ${R.n}, errore ${R.e}`);
ok('E', !err.length, `errori ${err.length ? err[0] : 0}`);
if (R.p) console.log('  passi (ms dal montaggio) ' + JSON.stringify(R.p));
await b.close(); srv.close(); const atteso = ROSSO ? ko.has('A') && !ko.has('E')/* dal 3627 i corpi arrivano gia' dal menu: anche senza il 3499 il pullman si vede in tempo, resta la pagina ferma */ : !ko.size; console.log(`${atteso ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] Avvia Stagione non ferma la pagina`); process.exit(atteso ? 0 : 1);
