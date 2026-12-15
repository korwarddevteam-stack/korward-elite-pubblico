#!/usr/bin/env node
/* [giro 1022 PO-1211] SONDA «dopo il tiro murato il pallone resta solo». Corpi accesi, teatro e costruzione accesi, pagina nuova per
   scena. Tiri dell'eroe con esito forzato «blocked»: nella coda della scena misura il giocatore di campo piu' vicino al pallone e lo
   stato del raccoglitore 7.618 (__CPM_COL618). Uso: node misura-1022-murato.mjs (CPM_SCENE · CPM_FLAG · CPM_TIPO=shot|header). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const N = +(process.env.CPM_SCENE || 4); const SCENA_S = +(process.env.CPM_SCENA_S || 6); const TIPO = process.env.CPM_TIPO || 'shot';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function pagina() {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_COL618 = {}; (f || '').split(',').forEach(k => { if (k) window[k] = 1; }); }, process.env.CPM_FLAG || '');
  await openMatch(page, port);
  await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {});
  await sleep(600); return page;
}
const scena = (page) => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
let page = await pagina();
const TOT = await page.evaluate(() => SITUATIONS.length);
const cat = await page.evaluate((T) => SITUATIONS.map((s, gi) => ({ gi, def: s.type === 'def', k: (s.actions || []).findIndex(a => { try { return (deriveHL(s, a) || {}).type === T; } catch (e) { return false; } }) })).filter(c => !c.def && c.k >= 0), TIPO);
const scelte = []; for (let i = 0; i < Math.min(N, cat.length); i++) scelte.push(cat[Math.floor(i * cat.length / Math.min(N, cat.length))]);
for (let i = 0; i < scelte.length; i++) {
  const { gi, k } = scelte[i];
  if (i > 0) { await page.close().catch(() => {}); page = await pagina(); }
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), (gi + 61) % TOT).catch(() => {});
  { const s0 = await scena(page), t0 = Date.now(); while (Date.now() - t0 < 8000 && (await scena(page)) - s0 < 0.6) await sleep(80); }
  await page.evaluate(() => { window.__CPM_COL618 = {}; });
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await scena(page), t0 = Date.now(); while (Date.now() - t0 < 8000 && (await scena(page)) - s0 < 0.8) await sleep(80); }
  await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'blocked'; });
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
  const c0 = await scena(page); const tR = Date.now(); const camp = [];
  while (Date.now() - tR < 90000) {
    const o = await page.evaluate(() => { const s = window.__CPM_STATE && window.__CPM_STATE(); if (!s || !s.ok) return null; let nd = 1e9;
      s.players.concat([s.hero]).forEach(p => { if (p.gk || (p.team !== 'home' && p.team !== 'away')) return; nd = Math.min(nd, Math.hypot(p.x - s.ball.x, (p.y - s.ball.y) * 0.68)); });
      return { t: window.__CPM_SCENET || 0, nd: +nd.toFixed(2), bx: s.ball.x, by: s.ball.y, col: JSON.parse(JSON.stringify(window.__CPM_COL618 || {})) }; }).catch(() => null);
    if (o) { o.t = +(o.t - c0).toFixed(2); camp.push(o); if (o.t >= SCENA_S) break; }
    await sleep(120);
  }
  const coda = camp.filter(c => c.t >= SCENA_S * 0.6); const l = camp[camp.length - 1] || {};
  console.log('  ' + JSON.stringify({ gi, n: camp.length, codaNd: coda.map(c => c.nd).slice(-6), pallone: [l.bx, l.by], col: l.col }));
}
await page.close().catch(() => {}); await b.close(); srv.close();
