#!/usr/bin/env node
/* [giro 3743 · PO-3970, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] GUARDIANO — «IL MISTER TI CERCA» TROVA L'UFFICIO PRONTO.
   Trovato dal robot: il colloquio esce a caso quando avanzi la settimana e si apriva con l'ufficio ancora da montare (circa 4 s). Carriera vera (fixtures/carriera-2483.json), corpi 3D accesi, processore a metà, chiamata a comando:
     H · mentre l'ufficio si prepara la Home resta libera (nessun velo, nessuna finestra)   A · il colloquio arriva entro 21 s dalla chiamata   T · da quando compare alla scena senza velo al massimo TETTO secondi
     E · nessun errore di pagina
   Uso: npm run mister-cerca-3743 · CPM_ROSSO=1 (__CPM_NO_G3743) deve bocciare H e T. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', TETTO = +(process.env.CPM_TETTO || 1.5), srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function caso() {
  const S = JSON.parse(testo), p = S.player; p.lastMonthlyReview = p.week; p.injury = null; p.injured = false;
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_UFFICIO862: 1, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SORTE3524: false }, r ? { __CPM_NO_G3743: 1 } : {}); if (!localStorage.getItem('cpm-v3')) { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); }
    window.__VISTA = () => [...document.querySelectorAll('canvas')].some(c => { const q = c.getBoundingClientRect(); return !c.closest('[data-pronta3441="attesa"]') && q.height > 150 && q.width > 200 && !/brightness\(0\)/.test(c.style.filter || ''); }) && ![...document.querySelectorAll('[data-att2756],[data-att1175a],.a1029v')].some(e => { const z = getComputedStyle(e); return z.visibility !== 'hidden' && z.display !== 'none' && +z.opacity > .5 && !e.closest('[data-pronta3441="attesa"]'); }); }, [JSON.stringify(S), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 });
  await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 2 }); await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); });
  await sleep(4000);
  const c = await page.evaluate(() => { const T = window.__T3743 = { t0: performance.now(), velo: 0, n: 0 }; const u = () => document.querySelector('[data-cpm="ufficio862"]'), g = () => { if (!u()) { T.n++; if ([...document.querySelectorAll('[data-att2756],[data-att1175a],.a1029v')].some(e => { const z = getComputedStyle(e); return z.visibility !== 'hidden' && z.display !== 'none' && !e.closest('[data-pronta3441="attesa"]'); })) T.velo++; } else if (!T.c) T.c = performance.now(); if (T.c && window.__VISTA()) { T.v = performance.now(); return; } requestAnimationFrame(g); }; const r = window.__CPM_CAREER.misterCerca3743(); requestAnimationFrame(g); return r; });
  await page.waitForFunction(() => window.__T3743.v, null, { timeout: 60000, polling: 100 }).catch(() => {}); const R = await page.evaluate(() => { const T = window.__T3743; return { a: (T.c - T.t0) / 1000, d: (T.v - T.c) / 1000, velo: T.velo, n: T.n }; });
  ok('H', c && R.velo === 0 && R.n > 10, `Home libera per ${R.n} fotogrammi, col velo ${R.velo}`); ok('A', R.a <= 21, `il colloquio arriva dopo ${R.a.toFixed(1)} s`); ok('T', R.d <= TETTO, `da quando compare alla scena ${R.d.toFixed(2)} s (tetto ${TETTO})`);
  if (process.env.CPM_FOTO) await page.screenshot({ path: `${process.env.CPM_FOTO}/3743-${ROSSO ? 'rosso' : 'verde'}.png` }); if (err.length) ok('E', false, err.slice(0, 2).join(' | ')); await ctx.close();
}
for (const r of await Promise.allSettled([caso()])) if (r.status === 'rejected') ok('sonda', false, String(r.reason).slice(0, 260));
await b.close(); srv.close(); const K = [...new Set(ko)].sort().join(), buono = ROSSO ? K === 'H,T' : !K; console.log(`${buono ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] ${ROSSO ? 'attesi H,T, ' : ''}falliti: ${K || 'nessuno'}`); process.exit(buono ? 0 : 1);
