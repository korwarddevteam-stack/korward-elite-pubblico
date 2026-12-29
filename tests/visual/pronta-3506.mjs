#!/usr/bin/env node
/* [giro 3506 · PO-3733, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] L'INTERVISTA DOPO LA PARTITA E' PRONTA QUANDO SI APRE.
   La sala stampa cominciava a prepararsi a riepilogo chiuso; ora si monta di nascosto mentre si legge il riepilogo, solo se l'intervista ci sara' (stessa regola: intervista183).
   Carriera vera (fixtures/save-190-s12-ovr93.json), partita vera portata al fischio, processore CPU volte piu' lento, riepilogo letto per LEGGE secondi:
     A · da quando compare la domanda alla sala che si vede (tela senza velo e senza avviso) al massimo TETTO secondi, con l'eroe seduto
     B · la sala era pronta prima del tocco, e il riepilogo e' rimasto davanti
     C · mai un fotogramma con la tela al buio dopo che si e' vista
     D · una sola sala, e l'intervista e' del dopo partita
   Uso: npm run pronta-3506 · CPM_ROSSO=1 (__CPM_NO_G3506) deve bocciare A.
   [giro 3596 · PO-3823] npm run pronta-3596 = riepilogo letto solo 7 s: la sala comincia 0,9 s dopo il fischio, non 3,6. CPM_ROSSO96=1 (__CPM_NO_G3596) deve bocciare B. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs'), { aspettaFischio270 } = await import('./lib/fischio-270.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', R96 = process.env.CPM_ROSSO96 === '1', CPU = +(process.env.CPM_CPU || 2), LEGGE = +(process.env.CPM_LEGGE || 14), TETTO = +(process.env.CPM_TETTO || 1.5), FOTO = process.env.CPM_FOTO || '';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));{ const pl = save.player || save, A = { ars: 66, new: 64 }; for (const t of pl.standings || []) if (A[t.id] != null) { t.pts = A[t.id]; t.gd = Math.max(t.gd, 30); } }/* titolo aperto: la partita ha una posta, l'intervista c'e' */
const ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
try {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, r96]) => { if (r96) window.__CPM_NO_G3596 = 1; Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3506: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [JSON.stringify(save), ROSSO, R96]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
  for (let i = 0; i < 20 && !await page.evaluate(() => typeof window.__CPM_SALTA297 === 'function' && typeof window.__CPM_AUTOPLAY === 'function'); i++) { await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} try { window.__CPM_CAREER.playMatch(); } catch (e) {} }); await sleep(1500); }
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 7304, policy: 'seeded', tickMs: 300 }));
  const F = await aspettaFischio270(page, { daMin: 1, primaMs: 20000, aMin: 88 }); if (!F.fine) throw new Error('niente fischio ' + JSON.stringify(F));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'ended', null, { timeout: 60000 }); await page.evaluate(() => { window.__CPM_AUTOPLAY(false); window.__T0 = performance.now(); });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await sleep(LEGGE * 1000);
  const W = await page.evaluate(() => { const w = (window.__CPM_W3441 || {}).stampa, e = document.elementFromPoint(190, 380); return { pronta: w && w.pronta > window.__T0 ? (w.pronta - window.__T0) / 1000 : null, sopra: !!e && !e.closest('[data-pronta3441]'), fase: window.__CPM_PHASE() }; }); if (FOTO) await page.screenshot({ path: `${FOTO}/riepilogo.png` });
  await page.evaluate(() => { window.__V41 = window.__F41 = 0; window.__BUI = 0; const g = () => { const d = '[data-pronta3441="attesa"]', e = document.querySelector('[data-cpm="intervista231"]'), c = e && [...e.querySelectorAll('canvas')].find(x => x.offsetWidth > 200), S = window.__CPM_SALA1187, att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => !x.closest(d) && getComputedStyle(x).display !== 'none' && getComputedStyle(x).visibility !== 'hidden' && +getComputedStyle(x).opacity > .5), chiaro = c && !att && S && S.pronta && S.corpi === 1 && !/brightness\(0\)/.test(c.style.filter || ''); if (e && !window.__F41) window.__F41 = performance.now(); if (chiaro && !window.__V41) window.__V41 = performance.now(); else if (window.__V41 && e && !chiaro) window.__BUI++; requestAnimationFrame(g); }; g(); });
  for (let k = 0; k < 12 && !await page.evaluate(() => window.__F41); k++) { await page.evaluate(() => { const L = [...document.querySelectorAll('button')].filter(x => x.offsetHeight > 20 && !x.closest('[data-pronta3441="attesa"]')), t = L.find(x => /continua|home|avanti|salta|chiudi|esci/i.test(x.textContent || '')); (window.__TAP = window.__TAP || []).push(t ? t.textContent.slice(0, 40) : '-'); if (t) t.click(); }); await sleep(1500); }
  await page.waitForFunction(() => window.__V41, null, { timeout: 60000, polling: 100 }).catch(async e => { if (FOTO) await page.screenshot({ path: `${FOTO}/ko.png` }); console.log('  tocchi', JSON.stringify(await page.evaluate(() => [window.__TAP, window.__CPM_IV183]))); throw e; }); await sleep(3000); if (FOTO) await page.screenshot({ path: `${FOTO}/intervista.png` });
  const R = await page.evaluate(() => { const e = document.querySelector('[data-cpm="intervista231"]'); return { s: (window.__V41 - window.__F41) / 1000, bui: window.__BUI, tele: [...e.querySelectorAll('canvas')].filter(x => x.offsetWidth > 200).length, ctx: e.getAttribute('data-ctx'), err: (window.__CPM_SALA1187 || {}).errore, iv: (window.__CPM_IV183 || {}).motivo }; });
  ok('A', R.s <= TETTO && !R.err, `dalla domanda alla sala ${R.s.toFixed(2)} s (tetto ${TETTO}) ${R.err || ''}`);
  if (!ROSSO) ok('B', W.pronta != null && W.sopra, `pronta ${W.pronta == null ? '?' : W.pronta.toFixed(1)} s dopo il fischio, riepilogo davanti ${W.sopra} (${W.fase})`);
  ok('C', R.bui === 0, `fotogrammi al buio dopo la prima vista ${R.bui}`);
  ok('D', R.tele === 1 && /^(win|draw|loss)$/.test(R.ctx || ''), `tele ${R.tele}, momento ${R.ctx}, motivo ${R.iv}`);
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
  if (ROSSO) { ec = ko.join() === 'A' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso A, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il 3506 la sala si prepara solo a riepilogo chiuso'); }
  else if (R96) { ec = ko.includes('B') ? 0 : 1; console.log(ec ? 'FAIL [rosso] atteso B' : 'PASS [rosso] senza il 3596 dopo ' + LEGGE + ' s la sala non e\' ancora pronta'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] l\'intervista dopo la partita e\' pronta quando si apre'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
