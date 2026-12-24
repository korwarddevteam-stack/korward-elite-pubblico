#!/usr/bin/env node
/* [giro 1594 PO-1821 · Antonio 23/12 «le chiusure dei difensori sembrano irreali e sbilenche»] GUARDIANO «chi perde il pallone non resta a
   guardare». Sulla chiusura riuscita (gi31 «Chiusura», esito success) il portatore avversario restava inchiodato sul suo punto per tutto
   l'esito (6 s sul banco, ~1,5 s in partita vera, seme 130 notte h02) mentre il pallone se ne andava. Ora rincorre il pallone per al massimo
   6 u. Corpi accesi, teatro e costruzione accesi, pagina nuova per braccio. Misura in tempo di scena sul portatore (l'avversario piu' vicino
   all'eroe alla risoluzione): corsa dal punto iniziale a fine esito e ritardo fra il pallone a 2,5 u da lui e il primo passo.
   Verde: corsa fra 3 e 7 u, ritardo <= 0,8 s, mai a meno di 0,8 u dall'eroe (non gli passa dentro). Rosso (__CPM_NO_G1594): corsa <= 1 u. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; if (f) window[f] = 1; }, flag);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  const scena = () => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
  await page.evaluate(() => window.__CPM_FORCE_SIT(31, true)).catch(() => {});
  { const s0 = await scena(), t0 = Date.now(); while (Date.now() - t0 < 15000 && (await scena()) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; }).catch(() => {});
  await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {});
  const c0 = await scena(); const R = [];
  while (true) { const o = await page.evaluate(() => { const S = window.__CPM_STATE(); const P = []; for (let i = 0; i < S.players.length; i++) { const q = window.__CPM_PLPOS(i); P.push(q ? [q.mx, q.my, S.players[i].team === 'away' && !S.players[i].gk ? 1 : 0] : [0, 0, 0]); }
      return { t: window.__CPM_SCENET || 0, b: window.__CPM_BALL(), P, h: [S.hero.x, S.hero.y] }; }).catch(() => null);
    if (o) { R.push(o); if (o.t - c0 >= 5) break; } await sleep(30); }
  await page.close().catch(() => {});
  const h = R[0].h; let oi = -1, od = 1e9; R[0].P.forEach((p, i) => { if (p[2]) { const d = Math.hypot(p[0] - h[0], p[1] - h[1]); if (d < od) { od = d; oi = i; } } });
  const d2 = (p, q) => Math.hypot(p[0] - q[0], (p[1] - q[1]) * 0.68), p0 = R[0].P[oi], L = R[R.length - 1].P[oi];
  let via = null, passo = null, vicino = 1e9;
  for (let j = 1; j < R.length; j++) { const o = R[j], t = o.t - c0; if (via == null && d2(o.P[oi], [o.b.x, o.b.y]) > 2.5) via = t;
    if (via != null && passo == null && d2(o.P[oi], p0) > 0.6) passo = t;
    if (via != null) vicino = Math.min(vicino, d2(o.P[oi], o.h)); }
  const r = { portatore: oi, corsa: +d2(L, p0).toFixed(2), via: via == null ? null : +via.toFixed(2), ritardo: via != null && passo != null ? +(passo - via).toFixed(2) : null, vicino: +vicino.toFixed(2), campioni: R.length };
  console.log(`  ${flag || 'verde'}: ${JSON.stringify(r)}`); return r;
}
const V = await braccio(''), Rr = await braccio('__CPM_NO_G1594');
await b.close(); srv.close();
const okV = V.corsa >= 3 && V.corsa <= 7 && V.ritardo != null && V.ritardo <= 0.8 && V.vicino >= 0.8, okR = Rr.corsa <= 1;
console.log(okV && okR ? 'PERDE-PALLA-1594 VERDE' : `PERDE-PALLA-1594 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
