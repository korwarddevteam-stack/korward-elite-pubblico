#!/usr/bin/env node
/* [giro 3575 · PO-3802, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] LE SCENE DELLE SCELTE NON FERMANO LA HOME PER VESTIRE LE PERSONE.
   Contestazione, lite fra compagni e scene dello staff (StaffStage2576) vestivano l'eroe e tutti gli altri in un colpo solo. COME MISURA, carriera vera, processore CPU volte piu' lento, i due bracci uno dopo l'altro:
     C, T · contestazione e preparatore: il pezzo di conto piu' lungo mentre si vestono le persone, al massimo QUOTA di quanto dura vestirle tutte d'un fiato nel braccio rosso, con gli stessi corpi e la scena che si apre senza errori
   Il fermo della pagina intera e' stampato ma non giudicato: dentro c'e' la scheda grafica simulata, e nel braccio rosso del preparatore cambia da una corsa all'altra (557-1323 ms).
   La lite passa dallo stesso conto ma il suo fermo piu' lungo (0,46 s) e' un altro pezzo, uguale nei due bracci: non si giudica qui.
   Il confronto e' fra bracci, non con un tetto in ms. Uso: npm run corpi-3575 [-- C|T] · il braccio rosso e' __CPM_NO_G3575, dentro la stessa corsa. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 2), QUOTA = 0.5, FOTO = process.env.CPM_FOTO || '', SOLO = process.argv.slice(2).filter(x => /^[CT]$/.test(x));
const srv = await startServer(), b = await launchBrowser(), ko = [], testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function apri(rosso, festa) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r, f]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_IMPEGNI863: 1, __CPM_INFERMERIA1018: 1, __CPM_SCENE2569: 1 }, f ? { __CPM_FESTA387: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 } : {}, r ? { __CPM_NO_G3575: 1 } : {});
    try { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {} window.__L49 = []; new PerformanceObserver(l => l.getEntries().forEach(e => window.__L49.push([e.startTime, e.duration]))).observe({ entryTypes: ['longtask'] }); }, [testo, rosso, festa]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.apri3438, null, { timeout: 60000 }); await sleep(3000);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} }); await sleep(12000); return { ctx, page, err };
}
async function scena(rosso, fam, k, sel, nome, dati) {
  const { ctx, page, err } = await apri(rosso, false), t0 = await page.evaluate(([f, d, x]) => { const t = performance.now(); window.__CPM_CAREER.apriScelta3437(f, d, x || undefined); return t; }, [fam, k, dati]);
  await page.waitForFunction(s => document.querySelector(s), sel, { timeout: 60000, polling: 100 });
  const r = await page.evaluate(t => { const s = window.__CPM_S2576 || {}; const W = (window.__CPM_W1521 || {}).staff3575; return { ms: s.fiato3575 || (W && W.mx) || 0, pezzi: W ? W.pezzi : 1, fermo: Math.round(Math.max(0, ...window.__L49.filter(x => x[0] >= t - 5).map(x => x[1]))), corpi: s.corpi | 0, pronta: !!s.pronta, s: +((performance.now() - t) / 1000).toFixed(1) }; }, t0);
  if (FOTO) { await sleep(3000); await page.screenshot({ path: `${FOTO}/3575-${nome}-${rosso ? 'rosso' : 'verde'}.png` }); } await ctx.close(); return { ...r, err };
}
const S = '[data-cpm="scelta2569"]', CASI = { C: ['contestazione', r => scena(r, 'tensione', 'contesta', S, 'contesta')], T: ['preparatore', r => scena(r, 'staff', 'trainer2', S, 'trainer', { tipo: 'trainer', liv: 2 })] };
try { for (const [l, [nome, f]] of Object.entries(CASI)) { if (SOLO.length && !SOLO.includes(l)) continue; const v = await f(false), r = await f(true);
  ok(l, v.pronta && r.pronta && v.ms > 0 && v.corpi > 0 && v.corpi === r.corpi && !v.err.length && v.ms <= QUOTA * r.ms && v.pezzi > 3 && r.pezzi === 1, `${nome}: vestire le persone, pezzo piu' lungo ${v.ms} ms in ${v.pezzi} pezzi, senza il giro ${r.ms} ms tutti insieme (quota ${(v.ms / r.ms).toFixed(2)}, massimo ${QUOTA}) · fermo piu' lungo della pagina ${v.fermo}/${r.fermo} ms · corpi ${v.corpi}/${r.corpi} · pronte ${v.pronta}/${r.pronta}${v.s ? ` · aperta dopo ${v.s}/${r.s} s` : ''}${v.err.length ? ' · ' + v.err[0] : ''}`); }
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS i corpi si vestono a pezzi dietro la Home'); process.exit(ko.length ? 1 : 0);
