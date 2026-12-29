#!/usr/bin/env node
/* [giro 3504 · PO-3731, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] LA RIUNIONE TECNICA E' PRONTA QUANDO SI APRE.
   Prima di un derby, di una coppa o di un big match la sala con nove persone cominciava a prepararsi su «Gioca»; ora si monta di nascosto nella Home quella settimana.
   Carriera vera (fixtures/save-190-s12-ovr93.json col titolo aperto, come riunione-2789), processore CPU volte piu' lento, dopo almeno CASA secondi nella Home:
     A · da «Gioca» alla sala che si vede (tela senza velo e senza avviso d'attesa) al massimo TETTO secondi, col suo riquadro
     B · mentre si prepara, la Home non si ferma mai piu' di MASSIMO ms, resta davanti e senza puntini d'attesa
     C · nove persone, primo momento, e i momenti vanno avanti: la scena segue gli stessi dati della finestra
     D · «Salta» fino in fondo: della sala non resta niente e si va avanti (conferenza o pre-partita)
   Uso: npm run pronta-3504 · CPM_ROSSO=1 (__CPM_NO_G3504) deve bocciare A.
   [giro 3606 · PO-3833] npm run pronta-3606 = processore a un quarto (CPM_CPU=4 CPM_MASSIMO=900): eroe e staff si vestono a pezzi; CPM_ROSSO=3606 (__CPM_NO_G3606) deve bocciare solo B. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const R3606 = process.env.CPM_ROSSO === '3606', ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), CASA = +(process.env.CPM_CASA || 15), MASSIMO = +(process.env.CPM_MASSIMO || 1700), TETTO = +(process.env.CPM_TETTO || 2), FOTO = process.env.CPM_FOTO || '';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))); { const pl = save.player || save, A = { ars: 66, new: 64 }; for (const t of pl.standings || []) if (A[t.id] != null) { t.pts = A[t.id]; t.gd = Math.max(t.gd, 30); } }
const ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
try {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_R2789: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r === '3606' ? { __CPM_NO_G3606: 1 } : r ? { __CPM_NO_G3504: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {} }, [JSON.stringify(save), R3606 ? '3606' : ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500); await page.evaluate(() => window.__CPM_CAREER.dismiss());
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await sleep(CASA * 1000);
  if (!ROSSO) await page.waitForFunction(() => { const w = window.__CPM_W3441 && window.__CPM_W3441.riunione; return w && w.pronta; }, null, { timeout: 45000, polling: 250 }).catch(() => {});/* si aspetta l'evento; oltre, B e' rosso */
  if (FOTO) await page.screenshot({ path: `${FOTO}/home.png` });
  const W = await page.evaluate(() => ({ w: window.__CPM_W3441 && window.__CPM_W3441.riunione, ora: performance.now(), sopra: !!document.elementFromPoint(190, 380) && !document.elementFromPoint(190, 380).closest('[data-pronta3441]'), punti: [...document.querySelectorAll('[data-att2756],.a1029v')].filter(x => !x.closest('[data-pronta3441]') && getComputedStyle(x).visibility !== 'hidden').length })), mx = W.w ? await page.evaluate(([a, z]) => window.__L41.filter(x => x[0] >= a && x[0] < z).map(x => x[1]).sort((p, q) => q - p).slice(0, 5), [W.w.t0, W.ora]) : [];
  await page.evaluate(() => { window.__C41 = performance.now(); const g = () => { const d = '[data-pronta3441="attesa"]', e = document.querySelector('[data-cpm="riunione2789"]'), c = e && e.querySelector('canvas'), S = window.__CPM_S2576, v = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => !x.closest(d) && getComputedStyle(x).display !== 'none' && getComputedStyle(x).visibility !== 'hidden' && +getComputedStyle(x).opacity > .5); if (c && !v && S && S.pronta && !/brightness\(0\)/.test(c.style.filter || '')) { window.__V41 = performance.now(); return; } requestAnimationFrame(g); }; requestAnimationFrame(g); window.__CPM_CAREER.playMatch(true); });
  await page.waitForFunction(() => window.__V41, null, { timeout: 90000, polling: 100 }); await sleep(300);
  const leggi = () => page.evaluate(() => { const q = x => document.querySelector(`[data-cpm="${x}"]`), c = q('riunione2789') && q('riunione2789').querySelector('canvas'), box = c && c.closest('[data-pronta3441]') ? c.closest('[data-pronta3441]').parentNode.parentNode : c && c.parentNode.parentNode, S = window.__CPM_S2576 || {}, r = c && c.getBoundingClientRect(), k = box && box.getBoundingClientRect(); return { corpi: S.corpi, passo: (window.__CPM_R2789W || {}).passo, passoScena: S.val && S.val.riunione && S.val.riunione.passo, stessi: !!(S.val && S.val.riunione === (window.__CPM_R2789W || {}).dati), tela: r && [Math.round(r.width), Math.round(r.height)], box: k && [Math.round(k.width), Math.round(k.height)], err: S.err || null }; });
  const s = await page.evaluate(() => (window.__V41 - window.__C41) / 1000), R = await leggi(); if (FOTO) await page.screenshot({ path: `${FOTO}/sala.png` });
  console.log('  dati', JSON.stringify({ W, mx, s, R }));
  ok('A', s <= TETTO && R.tela && R.box && Math.abs(R.tela[0] - R.box[0]) <= 2 && Math.abs(R.tela[1] - R.box[1]) <= 2, `da «Gioca» alla sala ${s.toFixed(2)} s (tetto ${TETTO}), tela ${R.tela} nel riquadro ${R.box}`);
  if (!ROSSO) ok('B', !!(W.w && W.w.pronta) && W.sopra && !W.punti && (mx[0] || 0) <= MASSIMO, `pronta dopo ${W.w && W.w.pronta ? ((W.w.pronta - W.w.t0) / 1000).toFixed(1) : '?'} s, Home davanti ${W.sopra}, puntini ${W.punti}, fermo piu' lungo ${mx[0] || 0} ms (tetto ${MASSIMO})`);
  await page.locator('[data-cpm="riunione2789-avanti"]').first().click({ timeout: 20000 }); await sleep(800); const R2 = await leggi(); if (FOTO) await page.screenshot({ path: `${FOTO}/secondo.png` });
  ok('C', R.corpi === 9 && !R.err && R.passo === 0 && R.stessi && R2.stessi && R2.passo >= 1 && R2.passoScena === R2.passo, `corpi ${R.corpi}, momento ${R.passo} poi ${R2.passo}, nella scena ${R2.passoScena}, stessi dati ${R.stessi}/${R2.stessi} ${R.err || ''}`);
  for (let k = 0; k < 6 && await page.$('[data-cpm="riunione2789"]'); k++) { await page.locator('[data-cpm="riunione2789-avanti"]').first().click({ timeout: 8000 }).catch(() => {}); await sleep(500); }
  let f = null; for (let k = 0; k < 120; k++) { f = await page.evaluate(() => (window.__CPM_PHASE && window.__CPM_PHASE()) || (/PRE-PARTITA/i.test(document.body.innerText) && /CONFERENZA STAMPA/i.test(document.body.innerText) ? 'conferenza' : null)).catch(() => null); if (f) break; await sleep(250); }
  if (FOTO) await page.screenshot({ path: `${FOTO}/poi.png` }); const D = await page.evaluate(() => ({ riun: document.querySelectorAll('[data-cpm="riunione2789"]').length, sala: !!(window.__CPM_W3441 && [...document.querySelectorAll('[data-pronta3441]')].some(x => x.getAttribute('data-pronta3441') === 'presa' && !x.closest('[data-cpm="intervista231"]')/* [giro 3505] la conferenza che segue ha la sua sala pronta */)) })); ok('D', !!f && !D.riun && !D.sala, `poi ${f}, resta ${JSON.stringify(D)}`);
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
  if (R3606) { ec = ko.join() === 'B' ? 0 : 1; console.log(ec ? `FAIL [rosso 3606] atteso B, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso 3606] senza il vestito a pezzi la Home si ferma'); }
  else if (ROSSO) { ec = ko.join() === 'A' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso A, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il 3504 la sala si prepara solo su «Gioca»'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] la riunione e\' pronta quando si apre'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
