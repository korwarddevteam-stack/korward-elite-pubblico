#!/usr/bin/env node
/* [giro 1022 PO-1211] SONDA «corpi che si compenetrano nel cross». Corpi accesi, teatro e costruzione accesi (__CPM_PRESENT + __CPM_CINE),
   una pagina nuova per scena. Per le scene con un cross dell'eroe misura, dalla scelta alla fine della finestra, la distanza in pianta fra
   l'eroe e l'avversario di campo piu' vicino (mesh, __CPM_STATE). Uso: node misura-1022-corpi.mjs (CPM_SCENE · CPM_FLAG · CPM_FOTO). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const N = +(process.env.CPM_SCENE || 4); const SCENA_S = +(process.env.CPM_SCENA_S || 4.5); const FOTO = process.env.CPM_FOTO || null; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function pagina() {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((f) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; (f || '').split(',').forEach(k => { if (k) window[k] = 1; }); }, process.env.CPM_FLAG || '');
  await openMatch(page, port);
  await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {});
  await sleep(600); return page;
}
const scena = (page) => page.evaluate(() => window.__CPM_SCENET || 0).catch(() => 0);
let page = await pagina();
const TOT = await page.evaluate(() => SITUATIONS.length);
const cat = await page.evaluate(() => SITUATIONS.map((s, gi) => ({ gi, def: s.type === 'def', k: (s.actions || []).findIndex(a => { try { return (deriveHL(s, a) || {}).type === 'cross'; } catch (e) { return false; } }) })).filter(c => !c.def && c.k >= 0));
const scelte = []; for (let i = 0; i < Math.min(N, cat.length); i++) scelte.push(cat[Math.floor(i * cat.length / Math.min(N, cat.length))]);
const R = [];
for (let i = 0; i < scelte.length; i++) {
  const { gi, k } = scelte[i];
  if (i > 0) { await page.close().catch(() => {}); page = await pagina(); }
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), (gi + 61) % TOT).catch(() => {});
  { const s0 = await scena(page), t0 = Date.now(); while (Date.now() - t0 < 8000 && (await scena(page)) - s0 < 0.6) await sleep(80); }
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  { const s0 = await scena(page), t0 = Date.now(); while (Date.now() - t0 < 8000 && (await scena(page)) - s0 < 0.8) await sleep(80); }
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
  const c0 = await scena(page); const tR = Date.now(); const camp = []; let foto = 0;
  while (Date.now() - tR < 90000) {
    const o = await page.evaluate(() => { const s = window.__CPM_STATE && window.__CPM_STATE(); if (!s || !s.ok) return null;
      let dm = 1e9, chi = null; s.players.forEach(p => { if (p.gk || p.team !== 'away') return; const d = Math.hypot(p.x - s.hero.x, (p.y - s.hero.y) * 0.68); if (d < dm) { dm = d; chi = p.name || p.num || null; } });
      return { t: window.__CPM_SCENET || 0, ph: window.__CPM_PHASE && window.__CPM_PHASE(), d: +dm.toFixed(2), chi, hx: s.hero.x, hy: s.hero.y, bx: s.ball.x }; }).catch(() => null);
    if (o) { o.t = +(o.t - c0).toFixed(2); camp.push(o); if (FOTO && o.d < 0.7 && foto < 2) { foto++; await page.screenshot({ path: `${FOTO}/corpi-gi${gi}-${foto}.jpg`, type: 'jpeg', quality: 70 }).catch(() => {}); } if (o.t >= SCENA_S) break; }
    await sleep(100);
  }
  const ds = camp.map(c => c.d); const sotto = camp.filter(c => c.d < 0.7);
  const row = { gi, n: camp.length, min: ds.length ? Math.min(...ds) : null, sotto07: sotto.length, quando: sotto.slice(0, 4).map(c => c.t + '/' + c.ph) };
  R.push(row); console.log('  ' + JSON.stringify(row));
}
await page.close().catch(() => {}); await b.close(); srv.close();
console.log('[corpi-1022] scene ' + R.length + ' · con contatto < 0,7 u: ' + R.filter(r => r.sotto07 > 0).length);
