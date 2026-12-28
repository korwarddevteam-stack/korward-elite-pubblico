#!/usr/bin/env node
/* [giro 3441 · PO-3668, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] LA PARATA E' PRONTA QUANDO SI APRE.
   Prima la parata cominciava a prepararsi quando finiva il gala dei premi; ora si monta di nascosto dietro il gala, a pezzetti, mentre si aprono le buste.
   COME MISURA, carriera vera (fixtures/save-1533-fine-st3.json portata al primo posto), processore CPU volte piu' lento: gala aperto, LEGGE secondi, tocco vero su «Salta il gala».
     A · dal tocco alla parata visibile (tela senza velo, orologio della pagina) al massimo TETTO secondi
     B · dietro il gala non si vede e non si tocca niente: la scena in attesa ha opacita' quasi zero e nessun evento; il gala non si ferma mai piu' di MASSIMO ms
     C · quando si vede ci sono tutti: corpi montati, nessun volto riconoscibile (14 punti o piu' nel quadro d'apertura) ancora provvisorio
     E · [giro 3490 · PO-3717] mentre si prepara, ogni pezzo disegnato ha al massimo 6 oggetti: chi entra in scena dopo (volti, tifosi) fa la fila con gli altri, non passa tutto insieme
     D · dopo «Continua» la scena e' smontata: nessuna tela rimasta, nessuna radice
   Uso: npm run pronta-3441 · CPM_ROSSO=1 (__CPM_NO_G3441) deve fallire A e passare C e D · CPM_ROSSO=3490 (__CPM_NO_G3490) deve fallire E (B puo' cadere con lui). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', R90 = process.env.CPM_ROSSO === '3490', CPU = +(process.env.CPM_CPU || 2), LEGGE = +(process.env.CPM_LEGGE || 60), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 2.5), FOTO = process.env.CPM_FOTO || '';
const srv = await startServer(), b = await launchBrowser(), ko = []; let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1533-fine-st3.json', import.meta.url)));
{ const p = SAVE.player || SAVE; const io = p.club.id; p.standings = (p.standings || []).map(r => (r.id === io ? { ...r, pts: 99, gd: 80 } : { ...r, pts: Math.min(r.pts || 0, 60) })); }
try {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r === 1 ? { __CPM_NO_G3441: 1 } : r === 2 ? { __CPM_NO_G3490: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {} }, [JSON.stringify(SAVE), ROSSO ? 1 : R90 ? 2 : 0]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 });
  await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apriFine302, null, { timeout: 60000 }); await sleep(4000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  const premi = async () => { const r = await page.evaluate(() => { window.__CPM_CAREER.dismiss(); const a = window.__CPM_CAREER.apriFine302('stagione'), c = window.__CPM_CAREER.apriGala(); window.__T41 = performance.now(); return [a, c]; }); if (r[0] !== true || r[1] !== true) throw new Error('premiazioni: ' + r.join()); };
  const tasto = page.locator('[data-cpm="salta-gala"]').first();
  await premi(); await tasto.waitFor({ timeout: 90000 }); await page.waitForFunction(() => { const v = _VELATI1029 === 0 && [...document.querySelectorAll('canvas')].some(c => c.getBoundingClientRect().height > 300 && !/brightness\(0\)/.test(c.style.filter || '')); window.__N41 = v ? (window.__N41 | 0) + 1 : 0; return window.__N41 >= 8; }, null, { timeout: 90000, polling: 200 }); await page.evaluate(() => { window.__T41 = performance.now(); /* E: quanti oggetti passano davvero in ogni pezzo */ const E = window.__E90 = { pezzi: 0, max: 0, molti: 0 }, f0 = _fette3441; _fette3441 = function (V, s, c, R, r) { return f0(V, s, c, (a, k) => { let n = 0; a.traverseVisible(o => { if ((o.isMesh || o.isPoints || o.isLine || o.isSprite) && o.material && (o.layers.mask & 1)) n++; }); E.pezzi++; E.max = Math.max(E.max, n); if (n > 6) E.molti++; R(a, k); }, r); }; }); await sleep(LEGGE * 1000 / 2);
  const dietro = await page.evaluate(() => { const e = document.querySelector('[data-pronta3441="attesa"]'); const c = e && getComputedStyle(e), t = document.elementFromPoint(190, 400); return { c: !!e, op: c ? +c.opacity : null, pe: c ? c.pointerEvents : null, sopra: !!(e && t && e.contains(t)) }; });
  if (FOTO) await page.screenshot({ path: `${FOTO}/gala-${ROSSO ? 'rosso' : 'verde'}.png` }); await sleep(LEGGE * 1000 / 2);
  const W0 = await page.evaluate(() => ({ w: window.__CPM_W3441 && window.__CPM_W3441.parata, t0: window.__T41, L: window.__L41.filter(x => x[0] > window.__T41) }));
  await page.evaluate(() => { window.__V41 = null; addEventListener('click', () => { if (window.__C41) return; window.__C41 = performance.now(); const g = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => c.width > 50 && !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 300), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]'));
      if (cv.length && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || ''))) { window.__V41 = performance.now(); return; } requestAnimationFrame(g); }; requestAnimationFrame(g); }, true); });
  /* sul banco dopo il gala resta l'elenco dei premi: il tempo si conta dall'ultimo tocco, quello che apre la parata */
  const bilancio = page.locator('button').filter({ hasText: /Vai al bilancio della stagione/ }).first();
  await page.evaluate(() => { window.__C41 = 1; }); await tasto.click({ timeout: 20000 }); await sleep(1200); if (await bilancio.isVisible().catch(() => false)) { await page.evaluate(() => { window.__C41 = 0; }); await bilancio.click({ timeout: 20000 }); }
  await page.waitForFunction(() => window.__V41, null, { timeout: 60000, polling: 200 }).catch(async e => { console.log('  STATO', JSON.stringify(await page.evaluate(() => ({ w: window.__CPM_W3441, vel: _VELATI1029, tieni: _TIENI1521, pr: [..._PR3441].map(([k, P]) => [k, P.preso]), tele: [...document.querySelectorAll('canvas')].map(c => [c.width, c.height, c.style.filter, !!c.closest('[data-pronta3441]'), c.__v ? 1 : 0]), veli: [...document.querySelectorAll('[data-att2756],.a1029v')].length, scr: window.__CPM_CAREER.get().screen })))); console.log('  ERR', err.slice(0, 3)); await page.screenshot({ path: (FOTO || '/tmp') + '/blocco.png' }); throw e; });
  const R = await page.evaluate(() => { const P = window.__CPM_PARATA; let s = P && P.bus; while (s && s.parent) s = s.parent; let corpi = 0, prov = 0; let teste = 0; if (s) s.traverse(o => { if (o.isSkinnedMesh && o.visible) corpi++; }); if (P && P.bus) P.bus.traverse(o => { const U = o.userData && (o.userData.testa470 || o.userData.testa467); if (U) { teste++; if (!U.pronta) prov++; } }); const G = window.__CPM_G3035 || {}; return { arr: G.mancano | 0, visti: (G.L || []).length, ms: window.__V41 - window.__C41, corpi, teste, prov, tif: P && P.g705 && P.g705.pronta }; });
  if (FOTO) await page.screenshot({ path: `${FOTO}/parata-${ROSSO ? 'rosso' : 'verde'}.png` });
  const lunghi = W0.L.map(x => x[1]).sort((a, z) => z - a);
  console.log('  dati', JSON.stringify({ pronta: W0.w && W0.w.pronta ? ((W0.w.pronta - W0.t0) / 1000).toFixed(1) + ' s dal gala visibile' : null, compiti: W0.L.slice().sort((a, z) => z[1] - a[1]).slice(0, 8).map(x => x[1] + ' ms a ' + ((x[0] - W0.t0) / 1000).toFixed(1) + ' s'), somma: lunghi.reduce((a, x) => a + x, 0), R }));
  ok('A', R.ms <= TETTO * 1000, `dal tocco alla parata ${(R.ms / 1000).toFixed(2)} s (tetto ${TETTO})`);
  if (!ROSSO) ok('B', dietro.c && dietro.op < 0.01 && dietro.pe === 'none' && !dietro.sopra && (lunghi[0] || 0) <= MASSIMO, `dietro il gala ${JSON.stringify(dietro)} · fermo piu' lungo ${lunghi[0] || 0} ms (tetto ${MASSIMO})`);
  ok('C', R.corpi > 100 && R.teste >= 15 && !R.arr && (R.visti > 0 || R.prov === 0)/* [giro 3490] coi volti gia' pronti del 3396 nessuno aspetta: allora devono essere pronti tutti */, `maglie ${R.corpi}, uomini sul pullman ${R.teste}, volti riconoscibili ancora in arrivo ${R.arr} (piccoli o fuori quadro ${R.prov})`);
  const E90 = await page.evaluate(() => window.__E90); if (!ROSSO) ok('E', E90.pezzi > 50 && E90.max <= 6, `pezzi ${E90.pezzi}, oggetti nel pezzo piu' pieno ${E90.max} (tetto 6), pezzi oltre il tetto ${E90.molti}`);
  await page.locator('button').filter({ hasText: /^Continua/ }).first().click({ timeout: 20000 }); await sleep(2500);
  const D = await page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]').length, tele: [...document.querySelectorAll('canvas')].filter(c => c.getBoundingClientRect().height > 300).length }));
  ok('D', D.el === 0 && D.tele === 0, `dopo Continua ${JSON.stringify(D)}`);
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
  if (ROSSO) { ec = ko.join() === 'A' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso A, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza 3441 la parata si prepara solo al tocco'); }
  else if (R90) { const v = ko.filter(x => x !== 'B').join(); ec = v === 'E' ? 0 : 1; console.log(ec ? `FAIL [rosso 3490] atteso E, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso 3490] senza il giro chi arriva dopo passa tutto insieme'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] la parata e\' pronta quando si apre'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
