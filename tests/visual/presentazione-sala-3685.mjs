#!/usr/bin/env node
/* [giro 3685 · PO-3912, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] GUARDIANO — LA SALA DELLA PRESENTAZIONE E' PRONTA ANCHE SENZA PARTITA.
   Trovato dal robot: appena arrivi in un club nuovo la Home propone «Vai in sala stampa», ma la sala si preparava solo se quella settimana c'era una partita e non eri squalificato.
   Carriera vera (fixtures/carriera-2483.json) col club ancora da presentare, corpi 3D accesi, processore a metà, squalificato (S) e settimana senza gara (N):
     S1, N1 · nella Home la sala si prepara (al massimo HOME secondi)   S2, N2 · dal tocco su «Vai in sala stampa» alla sala visibile senza velo al massimo TETTO secondi
     E · nessun errore di pagina
   Uso: npm run presentazione-sala-3685 · CPM_ROSSO=1 (__CPM_NO_G3685) deve bocciare S1, S2, N1, N2. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', TETTO = +(process.env.CPM_TETTO || 1.5), HOME = +(process.env.CPM_HOME || (ROSSO ? 20 : 40)), srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function caso(L) {
  const S = JSON.parse(testo), p = S.player; p.presentedClub = 'altro'; p.injury = null; p.injured = false; if (L === 'S') p.isSuspended = true; else (p.calendar || []).forEach(m => { if (m.week === p.week) m.week = 99; });
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SORTE3524: false }, r ? { __CPM_NO_G3685: 1 } : {}); if (!localStorage.getItem('cpm-v3')) { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); }
    window.__VISTA = () => [...document.querySelectorAll('canvas')].some(c => { const q = c.getBoundingClientRect(); return !c.closest('[data-pronta3441="attesa"]') && q.height > 150 && q.width > 200 && !/brightness\(0\)/.test(c.style.filter || ''); }) && ![...document.querySelectorAll('[data-att2756],[data-att1175a],.a1029v')].some(e => { const z = getComputedStyle(e); return z.visibility !== 'hidden' && z.display !== 'none' && +z.opacity > .5 && !e.closest('[data-pronta3441="attesa"]'); });
    addEventListener('click', e => { const z = e.target.closest && e.target.closest('button'); if (window.__T0 || !z || !/Vai in sala stampa/.test(z.textContent)) return; window.__T0 = performance.now(); const g = () => { if (window.__VISTA()) window.__V = performance.now(); else requestAnimationFrame(g); }; requestAnimationFrame(() => requestAnimationFrame(g)); }, true); }, [JSON.stringify(S), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
  await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 2 }); await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); });
  const t0 = Date.now(); let pronta = false; while (!pronta && Date.now() - t0 < HOME * 1000) { await sleep(500); pronta = await page.evaluate(() => { const Q = _PR3441.get('stampa'); return !!(Q && !Q.preso && ((window.__CPM_W3441 || {}).stampa || {}).pronta); }); }
  ok(L + '1', pronta, `${L === 'S' ? 'squalificato' : 'settimana senza gara'}: in Home la sala ${pronta ? `e' pronta in ${((Date.now() - t0) / 1000).toFixed(1)} s` : 'non si prepara'}`);
  await page.locator('button').filter({ hasText: /Vai in sala stampa/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__V, null, { timeout: 60000, polling: 100 }); const v = await page.evaluate(() => (window.__V - window.__T0) / 1000);
  ok(L + '2', v <= TETTO, `dal tocco alla sala ${v.toFixed(2)} s (tetto ${TETTO})`); if (process.env.CPM_FOTO) { await sleep(800); await page.screenshot({ path: `${process.env.CPM_FOTO}/3685-${L}-${ROSSO ? 'rosso' : 'verde'}.png` }); } if (err.length) ok('E', false, err.slice(0, 2).join(' | ')); await ctx.close();
}
for (const r of await Promise.allSettled([caso('S'), caso('N')])) if (r.status === 'rejected') ok('sonda', false, String(r.reason).slice(0, 260));
await b.close(); srv.close(); const K = [...new Set(ko)].sort().join(), buono = ROSSO ? K === 'N1,N2,S1,S2' : !K; console.log(`${buono ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] ${ROSSO ? 'attesi N1,N2,S1,S2, ' : ''}falliti: ${K || 'nessuno'}`); process.exit(buono ? 0 : 1);
