/* [giro 3667 · PO-3894, Antonio 28/12 «il caricamento e' molto lento, a volte diversi secondi»] L'INTERVISTA LASCIATA A META' E' PRONTA QUANDO SI TOCCA «CONTINUA». Chi chiude il gioco davanti a una domanda la ritrova
   appena rientra: la sala si prepara dal menu. Processore CPU volte piu' lento, 384x758, orologio della pagina.
     Z · intervista della settimana (zona mista), menu guardato MENU secondi: dal primo disegno della finestra alla scena senza velo, massimo TETTO secondi
     S · intervista dopo la partita (sala stampa), stessa misura
     U · verifica trimestrale nell'ufficio del mister, stessa misura
     D · tutte e due in sospeso (salvataggio vero 2729): prima l'intervista, poi (dopo il procuratore) l'ufficio, tutte e due pronte
     N · dal menu si passa a una carriera nuova: la sala preparata si butta
   Uso: npm run pronta-3667 [-- --solo=Z] · CPM_ROSSO=1 (__CPM_NO_G3667) deve bocciare Z, S, U e D, e solo loro */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), MENU = +(process.env.CPM_MENU || 12), TETTO = +(process.env.CPM_TETTO || 1.5), SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7), FOTO = process.env.CPM_FOTO || '';
const SAVE = fs.readFileSync(new URL('./fixtures/save-2521-690-pro-sett40.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(), ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); }; let ec = 1;
async function caso(L) {
  const d = JSON.parse(L === 'D' ? fs.readFileSync(new URL('./fixtures/save-2729-nazionale.json', import.meta.url), 'utf8') : SAVE), p = d.player || d; if (L === 'S') Object.assign(p.scelte201.m.intervista, { matchCtx: 'win' }); if (L === 'U') p.agentCheckin = null, p.scelte201.m = { verifica: { perf: 'bad', line: 'Così non va.', choices: [{ txt: 'Ci lavoro.', trust: 1, morale: 0 }, { txt: 'Ha ragione.', trust: 1, morale: 0 }], coachName: (p.coach || {}).name || 'Mister', week: p.week || 1, season: p.season || 1 } }; const k = { S: 'stampa', U: 'ufficio' }[L] || 'zona', fin = L === 'U' ? '[data-cpm="ufficio862"]' : '[data-cpm="intervista231"]';
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, fin]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_UFFICIO862: 1 }, r ? { __CPM_NO_G3667: 1 } : {}); try { localStorage.setItem('cpm-v3', s); } catch (e) {}
    const g = () => { const n = '[data-pronta3441="attesa"]', e = [...document.querySelectorAll(window.__FIN67 || fin)].find(x => !x.closest(n)), c = e && [...e.querySelectorAll('canvas')].find(x => x.offsetWidth > 200), att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => !x.closest(n) && getComputedStyle(x).visibility !== 'hidden' && +getComputedStyle(x).opacity > .5);
      if (e && !window.__F67) window.__F67 = performance.now(); if (c && !att && !/brightness\(0\)/.test(c.style.filter || '') && !window.__V67) window.__V67 = performance.now(); requestAnimationFrame(g); }; requestAnimationFrame(g); }, [JSON.stringify(d), ROSSO, fin]);
  const cdp = await ctx.newCDPSession(page);
  for (const giro of [1, 2]) { /* il primo avvio cuoce i volti: conta il secondo */
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); if (giro === 2) await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await sleep(MENU * 1000);
    if (L === 'N' && giro === 2) break;
    await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__V67, null, { timeout: 60000, polling: 100 }); await sleep(2500); }
  if (L === 'N') { const c0 = await page.evaluate(() => _PR3441.has('zona')); await page.evaluate(() => { const t = [...document.querySelectorAll('button,[role=button]')].find(x => x.offsetHeight > 20 && /nuova carriera|nuovo giocatore|inizia una/i.test(x.innerText)); window.__N67 = t ? t.innerText.slice(0, 40) : null; if (t) t.click(); }); await sleep(2500);
    await page.evaluate(() => { const t = [...document.querySelectorAll('button')].find(x => x.offsetHeight > 20 && /^slot|slot 2|vuoto|crea/i.test(x.innerText.trim())); window.__N68 = t ? t.innerText.slice(0, 30) : null; if (t) t.click(); }); await sleep(10500); if (FOTO) await page.screenshot({ path: `${FOTO}/N.png` });
    const r = await page.evaluate(() => ({ via: _via3667, c: _PR3441.has('zona'), el: document.querySelectorAll('[data-pronta3441]').length, n: [window.__N67, window.__N68] }));
    ok('N', (ROSSO || c0) && r.via && !r.c, `preparata nel menu ${c0}, uscito dal menu ${r.via}, rimasta ${r.c} (${JSON.stringify(r.n)})`); }
  else { const r = await page.evaluate(([k, fin]) => { const W = (window.__CPM_W3441 || {})[k] || null, e = [...document.querySelectorAll(fin)].find(x => !x.closest('[data-pronta3441="attesa"]')); return { s: (window.__V67 - window.__F67) / 1000, pronta: !!(W && W.presa && W.pronta && W.pronta <= W.presa), tele: [...e.querySelectorAll('canvas')].filter(x => x.offsetWidth > 200).length, ctx: e.getAttribute('data-ctx') }; }, [k, fin]); if (FOTO) await page.screenshot({ path: `${FOTO}/${L}.png` });
    ok(L, r.s <= TETTO && (ROSSO || r.pronta), `dalla finestra alla scena ${r.s.toFixed(2)} s (tetto ${TETTO}), pronta prima ${r.pronta}`); ok(L + ' scena', r.tele === 1 && (L === 'U' || r.ctx === (L === 'S' ? 'win' : 'weekly')), `tele ${r.tele}, momento ${r.ctx}`); }
  if (L === 'D') { const pr = await page.evaluate(() => { const W = (window.__CPM_W3441 || {}).ufficio; return !!(W && W.pronta); }); await page.evaluate(() => { window.__F67 = window.__V67 = 0; window.__FIN67 = '[data-cpm="ufficio862"]'; });
    for (let i = 0; i < 25 && !await page.evaluate(() => window.__F67); i++) { await page.evaluate(() => { const e = document.querySelector('[data-cpm="intervista231"]'), t = e && ([...e.querySelectorAll('[data-cpm="risposta24"]')][0] || [...e.querySelectorAll('button')].find(x => x.offsetHeight > 20)); const c = !e && [...document.querySelectorAll('[data-cpm="confronto253"] button,[role=dialog] button')].find(x => x.offsetHeight > 20 && x.innerText.trim()); if (t || c) (t || c).click(); }); await sleep(900); }
    await page.waitForFunction(() => window.__V67, null, { timeout: 30000, polling: 100 }); const s = await page.evaluate(() => (window.__V67 - window.__F67) / 1000); if (FOTO) await page.screenshot({ path: `${FOTO}/D2.png` }); ok('D ufficio', s <= TETTO && (ROSSO || pr), `risposta l'intervista, l'ufficio in ${s.toFixed(2)} s, pronto dal menu ${pr}`); }
  if (err.length) ok(L + ' errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
try { for (const L of ['Z', 'S', 'U', 'D', 'N']) if (!SOLO || SOLO.includes(L)) await caso(L);
  if (ROSSO) { ec = ko.join() === (SOLO ? [...'ZSUD'].filter(x => SOLO.includes(x)).map(x => x === 'D' ? 'D,D ufficio' : x).join() : 'Z,S,U,D,D ufficio') ? 0 : 1; console.log(ec ? `FAIL [rosso] attesi Z,S,U,D,D ufficio, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il 3667 la sala parte da zero'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] l\'intervista rimasta in sospeso e\' pronta dopo «Continua»'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
