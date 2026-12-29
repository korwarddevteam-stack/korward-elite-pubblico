#!/usr/bin/env node
/* [giro 3711 · PO-3938, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] GUARDIANO — LA SALA STAMPA SI METTE IN FILA DIETRO L'UFFICIO DEL MISTER.
   Trovato dal robot: appena arrivi in un club nuovo l'ufficio del mister si sta montando, la sala trovava occupato, rinunciava e riprovava ogni 6 s: «Vai in sala stampa» si apriva fredda (3,4-3,7 s).
   Carriera vera (fixtures/carriera-2483.json) col club ancora da presentare, corpi 3D accesi, processore a metà, l'ufficio che comincia a montarsi per primo:
     F · mentre l'ufficio si monta la sala e' in fila (col rosso rinuncia e il ritardo va a caso, 0-7 s), e comincia al massimo STACCO secondi dopo che l'ufficio e' pronto (1,5: la fila guarda ogni mezzo secondo)   T · dal tocco, appena la sala e' pronta, alla sala visibile al massimo TETTO secondi
     E · nessun errore di pagina
   Uso: npm run sala-fila-3711 · CPM_ROSSO=1 (__CPM_NO_G3711) deve bocciare F. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', TETTO = +(process.env.CPM_TETTO || 1.5), STACCO = 1.5, HOME = 60, srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function caso() {
  const S = JSON.parse(testo), p = S.player; p.presentedClub = 'altro'; p.injury = null; p.injured = false;
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_SORTE3524: false }, r ? { __CPM_NO_G3711: 1 } : {}); if (!localStorage.getItem('cpm-v3')) { localStorage.setItem('cpm-v3', s); localStorage.setItem('cpm-intro-seen', '1'); }
    window.__VISTA = () => [...document.querySelectorAll('canvas')].some(c => { const q = c.getBoundingClientRect(); return !c.closest('[data-pronta3441="attesa"]') && q.height > 150 && q.width > 200 && !/brightness\(0\)/.test(c.style.filter || ''); }) && ![...document.querySelectorAll('[data-att2756],[data-att1175a],.a1029v')].some(e => { const z = getComputedStyle(e); return z.visibility !== 'hidden' && z.display !== 'none' && +z.opacity > .5 && !e.closest('[data-pronta3441="attesa"]'); });
    addEventListener('click', e => { const z = e.target.closest && e.target.closest('button'); if (window.__T0 || !z || !/Vai in sala stampa/.test(z.textContent)) return; window.__T0 = performance.now(); const g = () => { if (window.__VISTA()) window.__V = performance.now(); else requestAnimationFrame(g); }; requestAnimationFrame(() => requestAnimationFrame(g)); }, true); }, [JSON.stringify(S), ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 });
  /* l'ufficio parte prima della sala, come dopo un trasferimento; se la sala e' gia' in piedi si butta e rifa' la sua strada */ await page.evaluate(c => { buttaScena3441('stampa'); preparaScena3441('ufficio', React.createElement(UfficioStage862, { club: c, coachName: 'Mister Prova', tema: 'fiducia' }), 'prova3711'); }, p.club);
  await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 2 }); await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); });
  const st = () => page.evaluate(() => { const W = window.__CPM_W3441 || {}, Q = _PR3441.get('stampa'), u = W.ufficio || {}, s = Q && !Q.preso && W.stampa || {}; return { uf: u.pronta || 0, s0: s.t0 || 0, sp: s.pronta || 0, fila: _CODA3559.has('stampa') }; });
  const t0 = Date.now(); let z = {}, fila = false; while (!z.sp && Date.now() - t0 < HOME * 1000) { await sleep(300); z = await st(); if (!z.uf && z.fila) fila = true; }
  const d = (z.s0 - z.uf) / 1000; ok('F', fila && z.uf > 0 && z.s0 >= z.uf && d <= STACCO, `in fila mentre l'ufficio si monta ${fila}, la sala comincia ${d.toFixed(2)} s dopo (tetto ${STACCO}), pronta ${((z.sp - z.uf) / 1000).toFixed(1)} s dopo`);
  await page.locator('button').filter({ hasText: /Vai in sala stampa/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__V, null, { timeout: 60000, polling: 100 }); const v = await page.evaluate(() => (window.__V - window.__T0) / 1000);
  ok('T', v <= TETTO, `dal tocco alla sala ${v.toFixed(2)} s (tetto ${TETTO})`); if (err.length) ok('E', false, err.slice(0, 2).join(' | ')); await ctx.close();
}
for (const r of await Promise.allSettled([caso()])) if (r.status === 'rejected') ok('sonda', false, String(r.reason).slice(0, 260));
await b.close(); srv.close(); const K = [...new Set(ko)].sort().join(), buono = ROSSO ? K === 'F' : !K; console.log(`${buono ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] ${ROSSO ? 'atteso F, ' : ''}falliti: ${K || 'nessuno'}`); process.exit(buono ? 0 : 1);
