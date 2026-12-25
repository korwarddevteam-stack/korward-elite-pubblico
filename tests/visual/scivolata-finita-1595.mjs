#!/usr/bin/env node
/* [giro 1595 PO-1822 · Antonio 23/12 «le chiusure dei difensori sembrano irreali e sbilenche»] GUARDIANO «finita la scivolata si riparte».
   Sulla chiusura riuscita l'eroe vincitore porta via il pallone mentre la clip del contrasto e' gia' arrivata in fondo: il corpo pattinava
   sul prato fermo nella posa finale (banco gi31 az.0: 0,35 s e 2,75 u; partita vera seme 137 tramonto Difensore: 0,85 s e 6,5 u, piedi fino
   a 0,3 u da terra). Corpi accesi, teatro e costruzione accesi, pagina nuova per braccio. Testimone __CPM_SCIV381 (corpo dell'eroe: clip,
   frazione, peso, radice). Misura in tempo di scena: strada della radice con la clip a fine (t >= 0,98) e peso >= 0,85, e strada dopo la
   fine della clip (l'eroe continua a portare il pallone). Verde: pattinata <= 0,8 u e dopo >= 1 u. Rosso (__CPM_NO_G1595): pattinata >= 1,5 u.
   [giro 2121] entrambi i bracci col rialzo del 2121 spento (__CPM_NO_G2121): il rialzo tiene fermo l'eroe fino a fine clip e coprirebbe la
   regola 1595 (che resta per le scivolate che non finiscono a terra); il rialzo ha il suo guardiano, rialzo-2121. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_NO_G2121 = 1; if (f) window[f] = 1; }, flag);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(() => window.__CPM_FORCE_SIT(31, true)).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 15000 && (await scena()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; }).catch(() => {});
  await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {});
  const c0 = await scena(); const R = [];
  while (true) { const o = await page.evaluate(() => { const V = window.__CPM_SCIV381 ? window.__CPM_SCIV381() : null; const c = V && V.corpi ? V.corpi.find(x => x.eroe) : null;
      return { t: window.__CPM_SCENET || 0, c: c ? [c.t, c.w, c.rx, c.rz] : null }; }).catch(() => null);
    if (o) { R.push(o); if (o.t - c0 >= 4) break; } await sleep(30); }
  await page.close().catch(() => {});
  let patt = 0, dopo = 0, fine = null, prev = null, nGesto = 0;
  for (const o of R) { if (!o.c) { prev = null; continue; } nGesto++; const [t, w, x, z] = o.c;
    if (prev) { const d = Math.hypot(x - prev[2], z - prev[3]); if (t >= 0.98 && prev[0] >= 0.98 && w >= 0.85) patt += d; if (fine != null) dopo += d; }
    if (t >= 0.98 && fine == null) fine = o.t - c0; prev = o.c; }
  const r = { pattinata: +patt.toFixed(2), dopo: +dopo.toFixed(2), fineClip: fine == null ? null : +fine.toFixed(2), campioniGesto: nGesto, campioni: R.length };
  console.log(`  ${flag || 'verde'}: ${JSON.stringify(r)}`); return r;
}
const V = await braccio(''), Rr = await braccio('__CPM_NO_G1595');
await b.close(); srv.close();
const okV = V.fineClip != null && V.campioniGesto >= 10 && V.pattinata <= 0.8 && V.dopo >= 1.0, okR = Rr.fineClip != null && Rr.pattinata >= 1.5;
console.log(okV && okR ? 'SCIVOLATA-FINITA-1595 VERDE' : `SCIVOLATA-FINITA-1595 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
