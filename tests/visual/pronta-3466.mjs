#!/usr/bin/env node
/* [giro 3466 · PO-3693, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] LA SERATA DEI PREMI E' PRONTA QUANDO SI APRE.
   La sala e i due presentatori cominciavano a prepararsi al tocco su «Chiudi la stagione»; ora si montano di nascosto nella Home a campionato finito.
   COME MISURA: carriera vera a fine stagione (fixtures/save-1533-fine-st3.json, coi gol che portano sul podio), processore CPU volte piu' lento, tocco vero:
     A · dal tocco alla sala disegnata coi due presentatori in luce al massimo TETTO secondi, dopo PRE secondi sulla Home
     B · mentre si prepara la Home non si ferma mai piu' di MASSIMO ms
     C · «Salta» porta oltre la serata e della sala non resta niente
   Uso: npm run pronta-3466 · CPM_ROSSO=1 (__CPM_NO_G3466) deve bocciare A. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), PRE = +(process.env.CPM_PRE || 25), TETTO = +(process.env.CPM_TETTO || 1.5), MASSIMO = +(process.env.CPM_MASSIMO || 2500), FOTO = process.env.CPM_FOTO;
const st = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1533-fine-st3.json', import.meta.url), 'utf8')), P = st.player || st; P.goals = 70; P.lgGoals = 60; P.assists = 30; P.ovr = 95;
const srv = await startServer(), b = await launchBrowser(), ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + `${l} · ${m}`); };
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
try {
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3466: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    window.__L66 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L66.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {} }, [JSON.stringify(st), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await sleep(PRE * 1000); if (FOTO) await page.screenshot({ path: `${FOTO}/gala-pre.png` });
  const W = await page.evaluate(() => window.__CPM_W3441 && window.__CPM_W3441.gala), mx = W ? await page.evaluate(([a, z]) => window.__L66.filter(x => x[0] >= a - 50 && x[0] < z).map(x => x[1]).sort((p, q) => q - p).slice(0, 5), [W.t0, W.pronta || 1e12]) : [];
  await page.evaluate(() => { addEventListener('click', () => { if (!window.__C66) window.__C66 = performance.now(); }, true); const g = () => { const e = document.querySelector('[data-cpm="gala51"]'), G = window.__CPM_W3466;
    if (e && !window.__S66) window.__S66 = performance.now(); const T = e && e.querySelector('canvas'); if (T && G && G.pronti && G.fot > 0 && !e.querySelector('[data-att2756]') && !document.querySelector('[data-attesa1029]') && !(T.style.filter || '').includes('brightness(0)')) { window.__V66 = performance.now(); return; } requestAnimationFrame(g); }; g(); });
  await page.locator('button').filter({ hasText: /chiudi la stagione/i }).last().click({ timeout: 20000 });
  await page.waitForFunction(() => window.__V66, null, { timeout: 90000, polling: 100 }).catch(async () => { await page.screenshot({ path: '/tmp/pronta-3466-fermo.png' }); throw new Error('serata mai pronta'); });
  if (FOTO) await page.screenshot({ path: `${FOTO}/gala-${ROSSO ? 'rosso' : 'verde'}.png` });
  const R = await page.evaluate(() => ({ s: (window.__V66 - window.__C66) / 1000, schermata: (window.__S66 - window.__C66) / 1000 })); console.log('  dati', JSON.stringify({ W, mx, R }));
  ok('A', R.s <= TETTO, `dal tocco ai presentatori in luce ${R.s.toFixed(2)} s (tetto ${TETTO})`);
  if (!ROSSO) ok('B', !!(W && W.pronta) && (mx[0] || 0) <= MASSIMO, `pronta dopo ${W && W.pronta ? ((W.pronta - W.t0) / 1000).toFixed(1) : '?'} s, Home ferma al massimo ${mx[0] || 0} ms (tetto ${MASSIMO})`);
  await page.locator('button').filter({ hasText: /salta/i }).first().click({ timeout: 20000 }); await sleep(3000);
  const D = await page.evaluate(() => [document.querySelectorAll('[data-cpm="gala51"]').length, document.querySelectorAll('[data-pronta3441="presa"]').length]); ok('C', !D[0] && !D[1], `dopo «Salta» sale rimaste ${D}`);
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); const bene = ROSSO ? ko.join() === 'A' : !ko.length; console.log(`${bene ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}]${ko.length ? ' · caduti ' + ko.join() : ''}`); process.exit(bene ? 0 : 1);
