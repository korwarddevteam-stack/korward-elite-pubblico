#!/usr/bin/env node
/* [giro highlights credibili hl2112, pezzo 12 · Antonio 21/12 «dettagli di qualita', credibili e realistici»] GUARDIANO «chi ti ha
   saltato non va da solo fino alla linea di fondo». Prima, sul duello difensivo perso (esito beaten, gi137 «Tackle in corsa», azione 2),
   l'avversario che vinceva il pallone lo conduceva a passo costante per tutto l'esito: da x 45 a x 3 logici, quaranta metri da solo
   attraverso la nostra area, fuori dal quadro. Ora conduce al piu' 12 u dalla presa e mai dentro l'area che difende, poi si ferma col
   pallone al piede. Corpi accesi, teatro e costruzione accesi, pagina nuova, pallone dal testimone dello stato.
   Verde: il pallone resta con x logico >= 19 (fuori dall'area) per tutto l'esito, il vincitore e' fermo (testimone __CPM_VIN2112) e la
   corsa dalla presa e' <= 24 u (20 dal giro 3580 piu' la frenata, 16 per l'eroe). Stessa regola per l'eroe che vince il duello (gi31 «Chiusura» riuscita, prima da
   x 46 a x 92 dentro l'area avversaria): pallone mai oltre x 78 (72 prima del giro 3831: l'eroe corre 24 u e non 12), fermo, corsa <= 28 (era 16). Rosso (__CPM_NO_G2112L): il pallone scende sotto
   x 15 su gi137 e passa x 80 su gi31. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag, gi = 137, ak = 1, esito = 'fail') {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window[f] = 1; }, flag);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 15000 && (await scena()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(e => { window.__CPM_FORCE_OUTCOME = e; window.__CPM_VIN2112 = null; }, esito);
  await page.evaluate(k => window.__CPM_RESOLVE(k), ak).catch(() => {});
  const c0 = await scena(), tR = Date.now(); let minX = 1e9, maxX = -1e9, W = null, kind = null, n = 0;
  while (Date.now() - tR < 120000) { const o = await page.evaluate(() => { const S = window.__CPM_STATE(); return { t: window.__CPM_SCENET || 0, x: S.ball.x, W: window.__CPM_VIN2112 || null, ph: window.__CPM_PHASE && window.__CPM_PHASE() }; }).catch(() => null);
    if (o) { n++; if (o.ph === 'hl_result' && o.t - c0 > 0.5) { minX = Math.min(minX, o.x); maxX = Math.max(maxX, o.x); } if (o.W) W = o.W; if (o.t - c0 >= 9) break; } await sleep(150); }
  const r = { minX: +minX.toFixed(1), maxX: +maxX.toFixed(1), corsa: W ? W.corsa : null, fermo: W ? W.fermo : null, campioni: n };
  console.log(`  ${flag || 'verde'} gi${gi}: ${JSON.stringify(r)}`); await page.close().catch(() => {}); return r;
}
const V = await braccio(''), R = await braccio('__CPM_NO_G2112L');
const VE = await braccio('', 31, 0, 'success'), RE = await braccio('__CPM_NO_G2112L', 31, 0, 'success');
await b.close(); srv.close();
const okV = V.minX >= 19 && V.minX < 1e8 && V.fermo === 1 && V.corsa != null && V.corsa <= 24 && VE.maxX <= 78 && VE.fermo === 1 && VE.corsa <= 28,
  okR = R.minX < 15 && RE.maxX > 80;
console.log(okV && okR ? 'VINCITORE-2112 VERDE' : `VINCITORE-2112 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
