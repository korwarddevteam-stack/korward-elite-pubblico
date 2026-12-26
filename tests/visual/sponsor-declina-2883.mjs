#!/usr/bin/env node
/* [giro 2883, segnalazione dal thread «Provare ogni versione» 26/12] GUARDIANO: «Non ora» sulle offerte di sponsor vale per OGNI fascia declinata nella stagione.
   Prima `sponsorDecl` era UN solo {tier,season}: declinare lo scarpino cancellava il rifiuto di «nazionale» e le due carte si scambiavano per sempre.
   Verde = dopo aver declinato due fasce nessuna delle due torna (nella stessa stagione), e alla stagione dopo tornano; vecchio formato {tier,season} ancora letto.
   Rosso FL=__CPM_NO_G2883: il lettore guarda solo l'ultima fascia (comportamento di prima). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G2883');
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 400, height: 300 } });
await installCdnRoutes(page); await page.addInitScript(f => { for (const k of f) window[k] = 1; }, FLAG);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);
await page.waitForFunction(() => typeof sponsorView === 'function' && typeof _SPON_TIERS !== 'undefined', null, { timeout: 120000 });
const r = await page.evaluate(() => {
  const base = { proStatus: 'pro', season: 3, popularity: 99, name: 'Prova', club: { p: 80 }, sponsors: [] };
  const k = o => { const v = sponsorView({ ...base, ...o }); return v ? (v.tier || v.k || v.t || '?') : null; };
  const t0 = k({});
  const decl1 = { tier: t0, season: 3, tiers: [t0] };
  const t1 = k({ sponsorDecl: decl1 });
  const decl2 = { tier: t1, season: 3, tiers: [t0, t1] };
  const t2 = k({ sponsorDecl: decl2 });
  const vecchio = k({ sponsorDecl: { tier: t0, season: 3 } });
  const dopo = k({ season: 4, sponsorDecl: decl2 });
  return { t0, t1, t2, vecchio, dopo };
});
await b.close(); srv.close();
const fail = [];
if (!r.t0) fail.push('nessuna offerta con popolarita 99');
if (r.t1 === r.t0) fail.push('declinata la prima fascia, torna la stessa');
if (r.t2 === r.t0 || (r.t2 && r.t2 === r.t1)) fail.push(`declinate due fasce, ne torna una (${r.t2})`);
if (r.vecchio === r.t0) fail.push('il formato vecchio {tier,season} non e piu letto');
if (r.dopo !== r.t0) fail.push(`alla stagione dopo i rifiuti scadono: atteso ${r.t0}, trovato ${r.dopo}`);
console.log(JSON.stringify(r));
if (ROSSO) { console.log(fail.length ? 'ROSSO ' + fail.join(' | ') : 'ROSSO NON RIPRODOTTO'); process.exit(0); }
console.log(fail.length ? 'ROSSO sponsor-declina-2883: ' + fail.join(' | ') : 'VERDE sponsor-declina-2883');
process.exit(fail.length ? 1 : 0);
