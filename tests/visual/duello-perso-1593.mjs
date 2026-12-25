#!/usr/bin/env node
/* [giro 1593 PO-1820 · Antonio 23/12 «le chiusure dei difensori sembrano irreali e sbilenche»] GUARDIANO «chi ti ha saltato non si ferma
   accanto al pallone». Sul contrasto perso (gi137 «Tackle in corsa», esito beaten) il pallone vola qualche metro e il vincitore lo va a
   prendere. Prima si fermava a 1,2-1,3 u dal pallone, sul confine della presa, e restava fermo 0,6-1 s col pallone morto davanti ai
   piedi (visto anche in partita vera, semi 134 e 135 h02). Corpi accesi, teatro e costruzione accesi, pagina nuova per braccio.
   Misura in tempo di scena, dall'atterraggio del pallone alla presa: la striscia piu' lunga col vincitore fermo (< 0,5 u/s).
   Verde: fermo <= 0,2 s e pallone di nessuno <= 0,8 s. Rosso (__CPM_NO_G1593): fermo >= 0,4 s. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) for (const x of f.split(',')) window[x] = 1; }, flag);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(() => window.__CPM_FORCE_SIT(137, true)).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 15000 && (await scena()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; }).catch(() => {});
  await page.evaluate(() => window.__CPM_RESOLVE(1)).catch(() => {});
  const c0 = await scena(); const R = [];
  while (true) { const o = await page.evaluate(() => { const S = window.__CPM_STATE(); const P = []; for (let i = 0; i < S.players.length; i++) { const q = window.__CPM_PLPOS(i); P.push(q ? [q.mx, q.my, S.players[i].team === 'away' && !S.players[i].gk ? 1 : 0] : [0, 0, 0]); }
      return { t: window.__CPM_SCENET || 0, b: window.__CPM_BALL(), P }; }).catch(() => null);
    if (o) { R.push(o); if (o.t - c0 >= 5) break; } await sleep(30); }
  await page.close().catch(() => {}); if (process.env.CPM_DUMP1593) fs.writeFileSync(process.env.CPM_DUMP1593 + (flag || 'verde') + '.json', JSON.stringify({ c0, R }));
  const L = R[R.length - 1], bb = L.b; let wi = -1, wd = 1e9;
  L.P.forEach((p, i) => { if (p[2]) { const d = Math.hypot(p[0] - bb.x, p[1] - bb.y); if (d < wd) { wd = d; wi = i; } } });
  let land = null, take = null, fermo = 0, run = 0, vicino = null;
  for (let j = 1; j < R.length; j++) { const o = R[j], a = R[j - 1], t = o.t - c0, dt = o.t - a.t; if (t < 0.9 || dt <= 0) continue;
    const mv = Math.hypot(o.b.x - a.b.x, (o.b.y - a.b.y) * 0.68), w = o.P[wi], w0 = a.P[wi];
    const dd = Math.hypot(w[0] - o.b.x, (w[1] - o.b.y) * 0.68), vw = Math.hypot(w[0] - w0[0], (w[1] - w0[1]) * 0.68) / dt;
    if (t > 4) vicino = Math.min(vicino ?? 9, dd);
    if (land == null && mv < 0.02 && dd > 0.9) land = t;
    if (land != null && take == null) { if (mv > 0.02 && dd < 0.9) take = t; else { run = vw < 0.5 ? run + dt : 0; fermo = Math.max(fermo, run); } } }
  const r = { atterra: land == null ? null : +land.toFixed(2), presa: take == null ? null : +take.toFixed(2), nessuno: land != null && take != null ? +(take - land).toFixed(2) : null, fermo: +fermo.toFixed(2), vicino: vicino == null ? null : +vicino.toFixed(2), campioni: R.length };
  console.log(`  ${flag || 'verde'}: ${JSON.stringify(r)}`); return r;
}
const V = await braccio(''), Rr = await braccio('__CPM_NO_G1593,__CPM_NO_G2145');/* [giro 2145] il portatore che corre col pallone sul contrasto perso accorcia anche la presa: il rosso spegne entrambi */
await b.close(); srv.close();
/* [giro 2709] il pallone non si ferma piu': rotola finche' il vincitore lo riprende. Allora vale: mai fermo e alla fine e' suo (entro 1,2 u) */
const okV = V.fermo <= 0.2 && (V.nessuno != null ? V.nessuno <= 0.8 : V.atterra == null && V.vicino != null && V.vicino <= 1.2), okR = Rr.atterra != null && Rr.fermo >= 0.4;/* [giro 2145] col rosso doppio il vincitore resta fermo e non prende mai il pallone (presa null): e' il difetto al massimo */
console.log(okV && okR ? 'DUELLO-PERSO-1593 VERDE' : `DUELLO-PERSO-1593 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
