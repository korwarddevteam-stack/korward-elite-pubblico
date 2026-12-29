#!/usr/bin/env node
/* [giro 3604 · PO-3831, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] IL DOPO PARTITA NON SI APRE FREDDO.
   Il censimento con un robot (carriera vera): chi chiude il riepilogo in pochi secondi trovava da montare lo spogliatoio (festa in coppa o nel derby, sconfitta pesante) e l'intervista.
   Partita vera (fixtures/save-190-s12-ovr93.json) portata al fischio, processore CPU volte piu' lento, riepilogo letto LEGGE secondi:
     F · festa nello spogliatoio (__CPM_SC882F, solo banco) letta 10 s: dal tocco alla scena che si vede al massimo TETTO secondi; la scena comincia dall'inizio e «Salta» porta fuori
     S · sconfitta pesante (__CPM_SC879F): come F
     I · nessuna delle due, riepilogo letto 5 s: l'intervista comincia a prepararsi entro 2 s dal fischio
   Uso: npm run pronta-3604 [-- --solo=F|S|I] · CPM_ROSSO=1 (__CPM_NO_G3604) deve bocciare tutti i casi provati. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs'), { aspettaFischio270 } = await import('./lib/fischio-270.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 1.5), FOTO = process.env.CPM_FOTO || '', LEGGE = +(process.env.CPM_LEGGE || 0), SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7);
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))); { const pl = save.player || save, A = { ars: 66, new: 64 }; for (const t of pl.standings || []) if (A[t.id] != null) { t.pts = A[t.id]; t.gd = Math.max(t.gd, 30); } }
const ko = new Set(), srv = await startServer(), b = await launchBrowser(), casi = SOLO ? [SOLO] : ['F', 'S', 'I'];
const ok = (k, c, m) => { if (!c) ko.add(k); console.log((c ? '  ✓ ' : '  ✗ ') + k + ' · ' + m); };
async function caso(k) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(page); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, k]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1 }, r ? { __CPM_NO_G3604: 1 } : {}, k === 'F' ? { __CPM_FESTA882: 1, __CPM_SC882F: { homeScore: 2, awayScore: 1, isHome: true, context: 'cup' } } : k === 'S' ? { __CPM_SPOG879: 1, __CPM_SC879F: { homeScore: 0, awayScore: 4, isHome: true } } : {}); try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} }, [JSON.stringify(save), ROSSO, k]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
  for (let i = 0; i < 20 && !await page.evaluate(() => typeof window.__CPM_SALTA297 === 'function' && typeof window.__CPM_AUTOPLAY === 'function'); i++) { await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} try { window.__CPM_CAREER.playMatch(); } catch (e) {} }); await sleep(1500); }
  await page.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 7304, policy: 'seeded', tickMs: 300 }));
  const F = await aspettaFischio270(page, { daMin: 1, primaMs: 20000, aMin: 88 }); if (!F.fine) throw new Error('niente fischio ' + JSON.stringify(F));
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await page.waitForFunction(() => window.__CPM_PHASE() === 'ended', null, { timeout: 60000, polling: 50 }); const te = await page.evaluate(() => { window.__CPM_AUTOPLAY(false); return performance.now(); }); await sleep((LEGGE || (k === 'I' ? 5 : 10)) * 1000);
  const W = await page.evaluate(() => JSON.parse(JSON.stringify(window.__CPM_W3441 || {})));
  if (k === 'I') { const t = W.stampa && W.stampa.t0 > te - 500 ? (W.stampa.t0 - te) / 1000 : null; ok('I', t != null && t <= 2, `la sala dell'intervista comincia ${t == null ? 'mai, in 5 s' : t.toFixed(1) + ' s'} dopo il fischio (tetto 2)`); }
  else {
    await page.evaluate(() => { const d = '[data-pronta3441="attesa"]'; window.__V = 0; addEventListener('click', () => { if (window.__C) return; const c0 = performance.now(); const g = () => { const e = [...document.querySelectorAll('canvas')].find(c => !c.closest(d) && c.getBoundingClientRect().height > 300), att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => !x.closest(d) && getComputedStyle(x).display !== 'none' && +getComputedStyle(x).opacity > .5), G = window.__CPM_G854 || {}; if (e && !window.__C) window.__C = c0; if (e && !att && G.pronta && !/brightness\(0\)/.test(e.style.filter || '')) { window.__V = performance.now(); window.__TS = G.tScena; } else if (performance.now() - c0 < 60000) requestAnimationFrame(g); }; requestAnimationFrame(g); }, true); });
    for (let i = 0; i < 8 && !await page.evaluate(() => window.__C); i++) { await page.evaluate(() => { const L = [...document.querySelectorAll('button')].filter(x => x.offsetHeight > 20 && !x.closest('[data-pronta3441="attesa"]')), t = L.find(x => /torna|home|dashboard|esci/i.test(x.textContent || '')) || L.find(x => /salta|continua|avanti/i.test(x.textContent || '')); if (t) t.click(); }); await sleep(700); }
    await page.waitForFunction(() => window.__V, null, { timeout: 60000, polling: 100 }); const R = await page.evaluate(() => ({ s: (window.__V - window.__C) / 1000, ts: window.__TS, tele: [...document.querySelectorAll('canvas')].filter(c => c.getBoundingClientRect().height > 300 && !c.closest('[data-pronta3441="attesa"]')).length })); await sleep(800); if (FOTO) await page.screenshot({ path: `${FOTO}/${k}-${ROSSO ? 'rosso' : 'verde'}.png` });
    const w = W.dopopartita; ok(k, R.s <= TETTO && R.tele === 1, `dal tocco alla scena ${R.s.toFixed(2)} s (tetto ${TETTO}), pronta ${w && w.pronta ? ((w.pronta - te) / 1000).toFixed(1) + ' s dopo il fischio' : 'no'}, tele ${R.tele}`);
    if (!ROSSO) { ok(k + ' inizio', R.ts == null || R.ts < 1.5, `comincia dall'inizio (${R.ts} s)`); await page.locator('[data-cpm="salta854"]').last().click({ timeout: 20000 }); await page.waitForFunction(() => !document.querySelector('[data-cpm="salta854"]'), null, { timeout: 15000 }); await sleep(1500); const D = await page.evaluate(() => ({ fase: !!document.querySelector('[data-k3441="dopopartita"]'), home: /Vivi la Settimana|Sett\./i.test(document.body.innerText) })); ok(k + ' chiusa', !D.fase, `dopo «Salta» ${JSON.stringify(D)}`); } }
  if (err.length) ok(k + ' errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
for (const k of casi) try { await caso(k); } catch (e) { ko.add('sonda'); console.log(`  ✗ ${k} · errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); const bene = ROSSO ? casi.every(k => ko.has(k)) && !ko.has('sonda') : !ko.size; console.log(`${bene ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] dopo partita ${[...ko].join() || ''}`); process.exit(bene ? 0 : 1);
