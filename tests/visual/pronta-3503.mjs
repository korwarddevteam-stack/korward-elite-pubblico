#!/usr/bin/env node
/* [giro 3503 · PO-3730, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] IL RITORNO DALL'INFORTUNIO E L'ULTIMA IN CASA SONO PRONTI QUANDO SI APRONO.
   Le due scene prendono il posto dello spogliatoio prima dell'ingresso in campo e cominciavano a prepararsi al tocco; ora si montano di nascosto mentre si leggono pre-partita e formazioni.
   Partita vera dal salvataggio di prova di ritorno-addio-2812, preparazione della partita accesa come sul telefono, processore CPU volte piu' lento. Per ognuna:
     A · dal tocco su «Ingresso in campo» alla scena che si vede (tela senza velo e senza avviso d'attesa) al massimo TETTO secondi, dopo almeno LEGGE secondi sulle formazioni
     B · mentre si prepara, le formazioni non si fermano mai piu' di MASSIMO ms, e nessuno vede la copia dietro
     C · comincia dall'inizio (orologio sotto 2 s), coi suoi corpi, e dopo 4 s e' ancora aperta (il tempo passato dietro non conta)
     D · «Salta» porta all'ingresso e della scena non resta niente
   Uso: npm run pronta-3503 · CPM_CASO=ritorno|addio · CPM_ROSSO=1 (__CPM_NO_G3503) deve bocciare A in tutte e due. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), LEGGE = +(process.env.CPM_LEGGE || 20), MASSIMO = +(process.env.CPM_MASSIMO || 2500), TETTO = +(process.env.CPM_TETTO || 2), FOTO = process.env.CPM_FOTO || '', SOLO = process.env.CPM_CASO || '';
const PL = JSON.parse(fs.readFileSync(new URL('./fixtures/ritiro-1852.json', import.meta.url)));
const CASI = [{ n: 'ritorno', corpi: 4, p: { retireAnnounced: null, injured: false, justRecovered: true, returnPenaltyWeeks: 3, originalInjuryWeeks: 11 } }, { n: 'addio', corpi: 2, p: { retireAnnounced: PL.season, life: { stage: 'genitore', name: 'Giulia', since: { s: 1, w: 1 } } } }].filter(c => !SOLO || c.n === SOLO);
const ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function caso(C) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, n38]) => { Object.assign(window, { __CPM_GLB: true, __CPM_PRESENT: 1, __CPM_SCENE2569: 1, __CPM_COMEVERO703: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3503: 1 } : {}, n38 ? { __CPM_NO_G3538: 1 } : {}); try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {} }, [JSON.stringify({ phase: 'career', player: { ...PL, ...C.p } }), ROSSO, !!process.env.CPM_NO3538]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(3000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
  const fase = () => page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => null), tocca = re => page.evaluate(r => { const x = [...document.querySelectorAll('button')].find(q => q.offsetParent !== null && !q.closest('[data-pronta3441]') && new RegExp(r, 'i').test(q.textContent || '')); if (x) x.click(); return !!x; }, re);
  for (let k = 0; k < 90 && (await fase()) !== 'formations'; k++) { await tocca('^\\s*gioca la partita|Vedi le formazioni|Diplomatico|Siamo pronti|Continua'); await sleep(700); }
  if ((await fase()) !== 'formations') throw new Error(C.n + ': formazioni non raggiunte, fase ' + await fase()); await sleep(LEGGE * 1000);
  if (!ROSSO) await page.waitForFunction(() => { const w = window.__CPM_W3441 && window.__CPM_W3441.spogliatoio; return w && w.pronta; }, null, { timeout: 30000, polling: 250 }).catch(() => {});/* si aspetta l'evento: sul banco carico la preparazione dura di piu' (al massimo LEGGE + 30 s, poi B e' rosso) */
  if (FOTO) await page.screenshot({ path: `${FOTO}/${C.n}-form.png` });
  const W = await page.evaluate(() => ({ w: window.__CPM_W3441 && window.__CPM_W3441.spogliatoio, ora: performance.now(), vista: [...document.querySelectorAll('[data-cpm="scelta2569"]')].length })), mx = W.w ? await page.evaluate(([a, z]) => window.__L41.filter(x => x[0] >= a && x[0] < z).map(x => x[1]).sort((p, q) => q - p).slice(0, 5), [W.w.t0, W.ora]) : [];
  await page.evaluate(() => { addEventListener('click', () => { if (window.__C41) return; window.__C41 = performance.now(); const g = () => { const d = '[data-pronta3441="attesa"]', e = [...document.querySelectorAll('[data-cpm="scelta2569"]')].find(x => !x.closest(d)), c = e && e.querySelector('canvas'), v = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => !x.closest(d) && getComputedStyle(x).display !== 'none' && getComputedStyle(x).visibility !== 'hidden' && +getComputedStyle(x).opacity > .5); if (c && !v && window.__CPM_VITA2570 && window.__CPM_VITA2570.pronta && !/brightness\(0\)/.test(c.style.filter || '')) { window.__V41 = performance.now(); window.__T41 = window.__CPM_VITA2570.t; return; } requestAnimationFrame(g); }; requestAnimationFrame(g); }, true); });
  await page.locator('button').filter({ hasText: /Ingresso in campo/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__V41, null, { timeout: 90000, polling: 100 });
  const R = await page.evaluate(() => ({ s: (window.__V41 - window.__C41) / 1000, corpi: window.__CPM_VITA2570.corpi, t: window.__T41, errore: window.__CPM_VITA2570.errore })); if (FOTO) await page.screenshot({ path: `${FOTO}/${C.n}-scena.png` });
  console.log('  dati', C.n, JSON.stringify({ W, mx, R }));
  ok('A-' + C.n, R.s <= TETTO, `dal tocco alla scena ${R.s.toFixed(2)} s (tetto ${TETTO})`);
  if (!ROSSO) ok('B-' + C.n, !!(W.w && W.w.pronta) && !W.vista && (mx[0] || 0) <= MASSIMO, `pronta dopo ${W.w && W.w.pronta ? ((W.w.pronta - W.w.t0) / 1000).toFixed(1) : '?'} s; fermo piu' lungo ${mx[0] || 0} ms (tetto ${MASSIMO})`);
  await sleep(4000); const viva = await page.evaluate(() => !!document.querySelector('[data-cpm="scelta2569"]')); if (FOTO) await page.screenshot({ path: `${FOTO}/${C.n}-dopo.png` });
  ok('C-' + C.n, !R.errore && (R.t || 0) < 2 && R.corpi === C.corpi && viva, `orologio ${R.t} s, corpi ${R.corpi}, dopo 4 s ${viva ? 'aperta' : 'chiusa'} ${R.errore || ''}`);
  if (C.n === 'addio') await page.locator('[data-cpm="salta2569"]').first().click({ timeout: 20000 });/* [giro 3538] il ritorno invece finisce DA SOLO: preparato, non si chiudeva piu' e la partita non partiva */ let f = null; for (let k = 0; k < 240; k++) { f = await fase(); if (f === 'walkout' || f === 'playing') break; await sleep(250); } await sleep(1500);
  const D = await page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]').length, sc: document.querySelectorAll('[data-cpm="scelta2569"]').length, chiusa: !!window.__CPM_VITA2570.chiusa })); ok('D-' + C.n, (f === 'walkout' || f === 'playing') && !D.el && !D.sc && D.chiusa, `${C.n === 'addio' ? 'dopo «Salta»' : 'finita da sola'} ${f}, resta ${JSON.stringify(D)}`);
  if (err.length) ok('errori-' + C.n, false, err.slice(0, 3).join(' | ')); await ctx.close();
}
try {
  for (const C of CASI) await caso(C);
  if (ROSSO) { ec = ko.join() === CASI.map(c => 'A-' + c.n).join() ? 0 : 1; console.log(ec ? `FAIL [rosso] attesi solo gli A, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il 3503 le due scene si preparano solo al tocco'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] il ritorno e l\'ultima in casa sono pronti quando si aprono'); }
} catch (e) { ec = 1; console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
