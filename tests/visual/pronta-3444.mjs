#!/usr/bin/env node
/* [giro 3444 · PO-3671, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] LO SPOGLIATOIO E' PRONTO QUANDO SI APRE.
   Prima di un derby, una finale o una gara della Nazionale lo spogliatoio cominciava a prepararsi al tocco su «Ingresso in campo»; ora si monta di nascosto mentre si leggono pre-partita e formazioni.
   COME MISURA, partita vera di un derby (fixtures/save-190-s12-ovr93.json), preparazione della partita accesa come sul telefono, processore CPU volte piu' lento, tocchi veri:
     A · dal tocco allo spogliatoio che si vede (tela senza velo) al massimo TETTO secondi, dopo LEGGE secondi sulle formazioni
     B · mentre si prepara, le formazioni non si fermano mai piu' di MASSIMO ms
     C · comincia dall'inizio (orologio della scena sotto 3 s), coi suoi corpi, e «Salta» porta all'ingresso in campo
     D · all'ingresso in campo dello spogliatoio non resta niente
   Stampa anche quanto dura l'attesa «Si entra in campo» dopo «Salta»: la preparazione non deve spostarla li'.
   CPM_CASA=secondi nella Home prima (predefinito nessuno). Uso: npm run pronta-3444 · CPM_ROSSO=1 (__CPM_NO_G3444) deve bocciare A. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), PRE = +(process.env.CPM_PRE || 8), LEGGE = +(process.env.CPM_LEGGE || 20), MASSIMO = +(process.env.CPM_MASSIMO || 2500), TETTO = +(process.env.CPM_TETTO || 2.5), FOTO = process.env.CPM_FOTO || '';
const ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
try {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_PRESENT: 1, __CPM_SPOG854: 1, __CPM_TIPO206: 'derby', __CPM_COMEVERO703: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3444: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {} }, [fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8'), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(3000);
  if (process.env.CPM_CASA) { await sleep(+process.env.CPM_CASA * 1000); console.log('  Home', await page.evaluate(() => JSON.stringify([window.__CPM_W2356, window.__CPM_PRE502]))); }/* tempo passato nella Home: i volti della prossima partita vanno sul disco */
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
  const fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null), tocca = re => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent !== null && !q.closest('[data-pronta3441]') && new RegExp(r, 'i').test(q.textContent || '')); if (x) x.click(); return !!x; }, re);
  for (let k = 0; k < 30 && (await fase()) !== 'matchday'; k++) await sleep(500); await sleep(PRE * 1000);
  for (let k = 0; k < 60 && (await fase()) !== 'formations'; k++) { await tocca('Gioca la partita|Vedi le formazioni|Diplomatico|Siamo pronti|Continua'); await sleep(700); }
  if ((await fase()) !== 'formations') { await page.screenshot({ path: '/tmp/pronta-3444-fermo.png' }); throw new Error('formazioni non raggiunte, fase ' + await fase()); }; await sleep(LEGGE * 1000);
  if (FOTO) await page.screenshot({ path: `${FOTO}/form-${ROSSO ? 'rosso' : 'verde'}.png` });
  const W = await page.evaluate(() => ({ w: window.__CPM_W3441 && window.__CPM_W3441.spogliatoio, ora: performance.now() })), mx = W.w ? await page.evaluate(([a, z]) => window.__L41.filter(x => x[0] >= a && x[0] < z).map(x => x[1]).sort((p, q) => q - p).slice(0, 5), [W.w.t0, W.ora]) : [];
  await page.evaluate(() => { addEventListener('click', () => { if (window.__C41) return; window.__C41 = performance.now(); const g = () => { const e = [...document.querySelectorAll('[data-cpm="spogliatoio854"]')].find(x => !x.closest('[data-pronta3441="attesa"]')), c = e && e.querySelector('canvas'), v = e && [...e.querySelectorAll('[data-att2756],.a1029v')]/* [giro 3703] solo l'attesa dello spogliatoio: quella della partita sta sotto, coperta, e a volte faceva aspettare la prova 90 s */.filter(x => getComputedStyle(x).display !== 'none' && +getComputedStyle(x).opacity > .5 && !x.closest('[data-pronta3441="attesa"]')).length; if (c && !v && !/brightness\(0\)/.test(c.style.filter || '')) { window.__V41 = performance.now(); window.__T41 = window.__CPM_G854 && window.__CPM_G854.tScena; return; } requestAnimationFrame(g); }; requestAnimationFrame(g); }, true); });
  await page.locator('button').filter({ hasText: /Ingresso in campo/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__V41, null, { timeout: 90000, polling: 100 });
  const R = await page.evaluate(() => ({ s: (window.__V41 - window.__C41) / 1000, corpi: window.__CPM_G854 && window.__CPM_G854.corpi, tipo: window.__CPM_G854 && window.__CPM_G854.tipo, t: window.__T41, mancano: window.__CPM_G3035 && window.__CPM_G3035.mancano })); if (FOTO) await page.screenshot({ path: `${FOTO}/spog-${ROSSO ? 'rosso' : 'verde'}.png` });
  console.log('  dati', JSON.stringify({ W, mx, R }));
  ok('A', R.s <= TETTO, `dal tocco allo spogliatoio ${R.s.toFixed(2)} s (tetto ${TETTO})`);
  if (!ROSSO) ok('B', !!W.w && (mx[0] || 0) <= MASSIMO, `mentre si prepara, fermo piu' lungo ${mx[0] || 0} ms (tetto ${MASSIMO})`);
  await sleep(+(process.env.CPM_GUARDA || 1.5) * 1000); await page.locator('[data-cpm="salta854"]').first().click({ timeout: 20000 }); let f = null; for (let k = 0; k < 240; k++) { f = await fase(); if (f === 'walkout' || f === 'playing') break; await sleep(250); }
  await page.waitForFunction(() => window.__CPM_ATT703V && window.__CPM_ATT703V.tolta, null, { timeout: 120000, polling: 200 }).catch(() => {}); const at = await page.evaluate(() => { const v = window.__CPM_ATT703V; return v && v.tolta ? (v.tolta - v.clic) / 1000 : null; });
  ok('C', R.t != null && R.t < 3 && R.corpi >= 5 && R.tipo === 'derby' && (f === 'walkout' || f === 'playing'), `orologio ${R.t} s, corpi ${R.corpi}, ${R.tipo}, volti in arrivo ${R.mancano}, dopo «Salta» ${f}`);
  console.log(`  attesa «Si entra in campo» dopo «Salta»: ${at == null ? '?' : at.toFixed(1)} s`);
  const D = await page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]').length, sp: document.querySelectorAll('[data-cpm="spogliatoio854"]').length })); ok('D', !D.el && !D.sp, `in campo ${JSON.stringify(D)}`);
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
  if (ROSSO) { ec = ko.join() === 'A' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso A, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza 3444 lo spogliatoio si prepara solo al tocco'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] lo spogliatoio e\' pronto quando si apre'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
