#!/usr/bin/env node
/* [giro 1022 PO-1211] SONDA «dopo il cross la regia resta sull'eroe». Corpi accesi, 412x915, teatro e costruzione accesi, pagina nuova
   per scena. Sulle scene di cross (esito forzato con CPM_KIND, default saved) misura da __CPM_ALTEZZA1022: altezza apparente del portiere
   avversario e dell'eroe, pallone in quadro, arco vivo. Uso: node misura-1022-camera.mjs (CPM_SCENE · CPM_KIND · CPM_FLAG · CPM_FOTO). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const N = +(process.env.CPM_SCENE || 4); const SCENA_S = +(process.env.CPM_SCENA_S || 4.5); const KIND = process.env.CPM_KIND || 'saved';
const FOTO = process.env.CPM_FOTO || null; if (FOTO) fs.mkdirSync(FOTO, { recursive: true });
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
  if (KIND !== 'naturale') await page.evaluate((kd) => { window.__CPM_FORCE_OUTCOME = kd === 'goal' ? 'ok' : 'fail'; if (kd !== 'goal') window.__CPM_FORCE_KIND = kd; }, KIND);
  await page.evaluate(kk => window.__CPM_RESOLVE(kk), k).catch(() => {});
  const c0 = await scena(page); const tR = Date.now(); const camp = []; let vola = false, fine = null, foto = 0;
  while (Date.now() - tR < 90000) {
    const o = await page.evaluate(() => ({ t: window.__CPM_SCENET || 0, a: window.__CPM_ALTEZZA1022 && window.__CPM_ALTEZZA1022() })).catch(() => null);
    if (o && o.a) { o.t = +(o.t - c0).toFixed(2); camp.push(o); if (o.a.arco) vola = true; else if (vola && fine == null) { fine = camp.length - 1; if (FOTO) await page.screenshot({ path: `${FOTO}/camera-gi${gi}.jpg`, type: 'jpeg', quality: 75 }).catch(() => {}); } if (o.t >= SCENA_S) break; }
    await sleep(80);
  }
  const post = fine == null ? [] : camp.slice(fine, fine + 12);
  const med = (a) => a.length ? +a.slice().sort((x, y) => x - y)[a.length >> 1].toFixed(3) : null;
  const row = { gi, n: camp.length, arrivo: fine == null ? null : camp[fine].t, gkH: med(post.map(c => c.a.gk ? c.a.gk.h : 0)), gkOn: post.filter(c => c.a.gk && c.a.gk.on).length + '/' + post.length,
    eroeH: med(post.map(c => c.a.eroe ? c.a.eroe.h : 0)), eroeOn: post.filter(c => c.a.eroe && c.a.eroe.on).length + '/' + post.length, palOn: post.filter(c => c.a.pal.on).length + '/' + post.length,
    voloGkH: med(camp.filter(c => c.a.arco).map(c => c.a.gk ? c.a.gk.h : 0)) };
  R.push(row); console.log('  ' + JSON.stringify(row));
}
await page.close().catch(() => {}); await b.close(); srv.close();
