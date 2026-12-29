#!/usr/bin/env node
/* [giro 3693 · PO-3920, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] LA SERATA DI PRESENTAZIONE NON PERDE IL POSTO PER L'INTERVISTA DELLA SETTIMANA.
   Inizio stagione, coi passi d'apertura da fare e un'intervista settimanale sorteggiata (__CPM_SORTE3524): l'intervista, che viene dopo, occupava uno dei due posti e la serata si apriva fredda (5,6 s, robot).
     P · nei passi d'apertura la conferenza e la serata sono pronte tutte e due, l'intervista della settimana non e' montata ne' in fila
     U · finiti i passi l'intervista della settimana si prepara
     E · nessun errore di pagina
   Uso: npm run pronta-3693 · CPM_ROSSO=1 (__CPM_NO_G3693) deve bocciare P */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), S = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1531-inizio-stagione.json', import.meta.url), 'utf8'));
Object.assign(S.player, { campDone: true, estateSeason955: S.player.season, tutorialDone: true, weekLived: false });
const ko = [], err = [], srv = await startServer(), b = await launchBrowser(); let ec = 1; const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
try {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(ctx); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_G2794: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SORTE3524: true }, r ? { __CPM_NO_G3693: 1 } : {}); try { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); } catch (e) {} }, [JSON.stringify(S), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  const tocca = async re => { const L = page.locator('button').filter({ hasText: re }).last(); await L.waitFor({ state: 'visible', timeout: 60000 }); await L.click(); };
  await tocca(/Continua/); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(8000);
  await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: CPU }); await tocca(/Avvia Stagione/i);
  const stato = () => page.evaluate(() => { const st = k => { const P = _PR3441.get(k), W = (window.__CPM_W3441 || {})[k]; return P ? (W && W.pronta ? 'pronta' : 'si monta') : _CODA3559.has(k) ? 'in fila' : 'no'; }; return { stampa: st('stampa'), presentazione: st('presentazione'), zona: st('zona') }; });
  let a = null; const t0 = Date.now(); while (Date.now() - t0 < 40000) { await sleep(700); a = await stato(); if (a.stampa === 'pronta' && a.presentazione === 'pronta') break; }
  ok('P', a.stampa === 'pronta' && a.presentazione === 'pronta' && a.zona === 'no', `dopo ${((Date.now() - t0) / 1000).toFixed(1)} s ${JSON.stringify(a)}`);
  if (!ROSSO) { await page.evaluate(() => { const C = window.__CPM_CAREER, s = C.snapshot().season; C.patch({ presidentModalSeason: s, mercatoSeen: s, seasonPledge: { season: s, id: 'x' }, jerseyNumSeason: s, presentSeason: s }); }); await page.keyboard.press('Escape').catch(() => {});
    const z = await page.waitForFunction(() => _PR3441.has('zona') || _CODA3559.has('zona'), null, { timeout: 30000 }).then(() => true).catch(() => false); ok('U', z, `finiti i passi: ${JSON.stringify(await stato())}`); }
  ok('E', !err.length, `errori ${err.length} ${err[0] || ''}`);
  ec = ROSSO ? (ko.join() === 'P' ? 0 : 1) : ko.length ? 1 : 0; console.log(`${ec ? 'FAIL' : 'PASS'} [${ROSSO ? 'rosso' : 'verde'}] ${ROSSO ? "senza il giro 3693 l'intervista toglie il posto alla serata" : 'conferenza e serata pronte, intervista dopo'} ${ko.join()}`);
} catch (e) { console.log('FAIL errore della sonda: ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close(); process.exit(ec);
