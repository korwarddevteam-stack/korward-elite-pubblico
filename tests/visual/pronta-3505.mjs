#!/usr/bin/env node
/* [giro 3505 · PO-3732, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] LA CONFERENZA STAMPA E' PRONTA QUANDO SI APRE.
   La sala della conferenza prima delle partite importanti cominciava a prepararsi su «Gioca» (4-5 s di nero sopra la domanda); ora si monta di nascosto nella Home, o
   durante la riunione tecnica quando c'e'. Carriera vera (fixtures/save-190-s12-ovr93.json, come pronta-3504), processore CPU volte piu' lento:
     A · dalla Home: da «Gioca» alla sala che si vede (tela senza velo e senza avviso) al massimo TETTO secondi, un eroe seduto, tela larga quanto lo schermo
     B · mentre si prepara, la Home resta davanti, senza puntini, e non si ferma mai piu' di MASSIMO ms
     C · mai un fotogramma con la tela al buio dopo che si e' vista
     D · risposto: della sala non resta niente
     R · con la riunione tecnica letta per LEGGE secondi, chiusa la riunione la sala si vede entro TETTO secondi
   Uso: npm run pronta-3505 · CPM_ROSSO=1 (__CPM_NO_G3505) deve bocciare A e R. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), CASA = +(process.env.CPM_CASA || 12), MASSIMO = +(process.env.CPM_MASSIMO || 2000), TETTO = +(process.env.CPM_TETTO || 1.5), LEGGE = +(process.env.CPM_LEGGE || 14), FOTO = process.env.CPM_FOTO || '';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))); { const pl = save.player || save, A = { ars: 66, new: 64 }; for (const t of pl.standings || []) if (A[t.id] != null) { t.pts = A[t.id]; t.gd = Math.max(t.gd, 30); } }
const ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function apri(riu) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, riu]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, riu ? { __CPM_R2789: 1 } : {}, r ? { __CPM_NO_G3505: 1 } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {} }, [JSON.stringify(save), ROSSO, riu]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500); await page.evaluate(() => window.__CPM_CAREER.dismiss());
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await sleep(CASA * 1000);
  return { ctx, page, err };
}
const PRONTA = () => { const w = window.__CPM_W3441 && window.__CPM_W3441.stampa; return !!(w && w.pronta); };
/* dal comando alla prima tela della sala senza velo e senza avviso; poi si contano i fotogrammi in cui torna al buio */
const SPIA = () => { window.__C41 = performance.now(); window.__V41 = 0; window.__BUI = 0; window.__F41 = 0; const g = () => { if (!window.__F41 && document.querySelector('[data-cpm="intervista231"]')) window.__F41 = performance.now(); const d = '[data-pronta3441="attesa"]', e = document.querySelector('[data-cpm="intervista231"]'), c = e && [...e.querySelectorAll('canvas')].find(x => x.offsetWidth > 200), S = window.__CPM_SALA1187, att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => !x.closest(d) && getComputedStyle(x).display !== 'none' && getComputedStyle(x).visibility !== 'hidden' && +getComputedStyle(x).opacity > .5), chiaro = c && !att && S && S.pronta && S.corpi === 1 && !/brightness\(0\)/.test(c.style.filter || ''); if (chiaro && !window.__V41) window.__V41 = performance.now(); else if (window.__V41 && e && !chiaro) window.__BUI++; requestAnimationFrame(g); }; requestAnimationFrame(g); };
const vista = async p => { await p.waitForFunction(() => window.__V41, null, { timeout: 60000, polling: 100 }); return p.evaluate(() => { return (window.__V41 - window.__C41) / 1000; }); };
try {
  { const { ctx, page, err } = await apri(0); if (!ROSSO) await page.waitForFunction(PRONTA, null, { timeout: 40000, polling: 250 }).catch(() => {});
    const W = await page.evaluate(() => { const w = (window.__CPM_W3441 || {}).stampa, e = document.elementFromPoint(190, 380); return { w, ora: performance.now(), sopra: !!e && !e.closest('[data-pronta3441]'), punti: [...document.querySelectorAll('[data-att2756],.a1029v')].filter(x => !x.closest('[data-pronta3441]') && getComputedStyle(x).visibility !== 'hidden').length, mx: w ? window.__L41.filter(x => x[0] >= w.t0).map(x => x[1]).sort((p, q) => q - p)[0] || 0 : 0 }; });
    await page.evaluate(SPIA); await page.evaluate(() => window.__CPM_CAREER.playMatch(true)); const s = await vista(page); await sleep(3000); if (FOTO) await page.screenshot({ path: `${FOTO}/conferenza.png` });
    const R = await page.evaluate(() => { const c = [...document.querySelectorAll('[data-cpm="intervista231"] canvas')].find(x => x.offsetWidth > 200), S = window.__CPM_SALA1187 || {}; return { l: c.offsetWidth, h: c.offsetHeight, px: +(c.width / c.height).toFixed(2), corpi: S.corpi, err: S.errore, bui: window.__BUI }; });
    ok('A', s <= TETTO && R.l === 384 && Math.abs(R.px - R.l / R.h) < 0.03 && R.corpi === 1 && !R.err, `da «Gioca» alla conferenza ${s.toFixed(2)} s (tetto ${TETTO}), tela ${R.l}x${R.h}, corpi ${R.corpi} ${R.err || ''}`);
    if (!ROSSO) ok('B', !!(W.w && W.w.pronta) && W.sopra && !W.punti && W.mx <= MASSIMO, `pronta dopo ${W.w && W.w.pronta ? ((W.w.pronta - W.w.t0) / 1000).toFixed(1) : '?'} s, Home davanti ${W.sopra}, puntini ${W.punti}, fermo piu' lungo ${W.mx} ms (tetto ${MASSIMO})`);
    ok('C', R.bui === 0, `fotogrammi al buio dopo la prima vista ${R.bui}`);
    for (let k = 0; k < 8 && await page.$('[data-cpm="intervista231"]'); k++) { await page.evaluate(() => { const b = [...document.querySelectorAll('[data-cpm="intervista231"] button')].filter(x => x.offsetHeight > 20); if (b.length) b[b.length > 2 ? 0 : b.length - 1].click(); }); await sleep(900); }
    await sleep(1500); const D = await page.evaluate(() => ({ finestra: document.querySelectorAll('[data-cpm="intervista231"]').length, sala: [...document.querySelectorAll('[data-pronta3441]')].filter(x => x.querySelector('[data-cpm-scena]') && x.getAttribute('data-pronta3441') === 'presa').length, stato: !!window.__CPM_SALA1187 })); ok('D', !D.finestra && !D.sala && !D.stato, `dopo la risposta ${JSON.stringify(D)}`);
    if (err.length) ok('errori', false, err.slice(0, 3).join(' | ')); await ctx.close(); }
  { const { ctx, page, err } = await apri(1); await page.waitForFunction(() => { const w = window.__CPM_W3441 && window.__CPM_W3441.riunione; return w && w.pronta; }, null, { timeout: 45000, polling: 250 }).catch(() => {});
    await page.evaluate(() => window.__CPM_CAREER.playMatch(true)); await page.waitForSelector('[data-cpm="riunione2789"]', { timeout: 20000 }); await sleep(LEGGE * 1000); if (!ROSSO) await page.waitForFunction(PRONTA, null, { timeout: 30000, polling: 250 }).catch(() => {});
    const tl = await page.evaluate(() => { const w = (window.__CPM_W3441 || {}); return w.stampa && w.stampa.pronta && w.riunione && w.riunione.presa ? (w.stampa.pronta - w.riunione.presa) / 1000 : null; });
    for (let k = 0; k < 8; k++) { const u = await page.evaluate(() => { const b = document.querySelector('[data-cpm="riunione2789-avanti"]'); return b ? b.textContent : null; }); if (!u) break; if (!/avanti/i.test(u)) await page.evaluate(SPIA); await page.locator('[data-cpm="riunione2789-avanti"]').first().click({ timeout: 8000 }).catch(() => {}); await sleep(400); }
    const s = await vista(page), f = await page.evaluate(() => (window.__V41 - window.__F41) / 1000); if (FOTO) await page.screenshot({ path: `${FOTO}/dopo-riunione.png` }); ok('R', f <= TETTO, `dopo la riunione, dalla domanda alla sala ${f.toFixed(2)} s (tetto ${TETTO}), dal tocco ${s.toFixed(2)}; pronta ${tl == null ? '?' : tl.toFixed(1)} s dopo l'apertura della riunione`);
    if (err.length) ok('errori', false, err.slice(0, 3).join(' | ')); await ctx.close(); }
  if (ROSSO) { ec = ko.join() === 'A,R' ? 0 : 1; console.log(ec ? `FAIL [rosso] attesi A,R, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il 3505 la sala si prepara solo quando si apre'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] la conferenza e\' pronta quando si apre'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
