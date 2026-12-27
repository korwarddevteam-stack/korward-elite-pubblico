#!/usr/bin/env node
/* [giro 3205 · PO-3432] GUARDIANO: quando il club rifiuta il rinnovo il pannello non mostra la «Proposta del club».
   Verde: dopo «Negozia rinnovo» con fiducia bassa compare «Il club non intende rinnovare» e NON «Proposta del club», a 360 e 412 px.
   Rosso FL=__CPM_NO_G3205: la proposta compare ancora. Fixture fixtures/tribuna-2886.json. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G3205');
const raw = fs.readFileSync(new URL('./fixtures/tribuna-2886.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(); const out = {};
for (const w of [360, 412]) {
  const page = await b.newPage({ viewport: { width: w, height: 800 } });
  await installCdnRoutes(page); await page.addInitScript(([s, f]) => { window.__CPM_GLB = false; localStorage.setItem('cpm-v3', s); for (const k of f) window[k] = 1; }, [raw, FLAG]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.getElementById('root') && document.getElementById('root').children.length > 0, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(2000);
  await page.evaluate(() => window.__CPM_CAREER.patch({ contractExpired: true, contract: { ...(JSON.parse(localStorage.getItem('cpm-v3')).player.contract || {}), yearsLeft: 0 }, coachTrust: 5, weekLived: true })); await sleep(2500);
  for (let i = 0; i < 3; i++) { const ri = page.locator('[data-cpm="risposta24"]'); if (await ri.count()) { await ri.nth(3).click({ timeout: 3000, force: true }).catch(() => {}); await sleep(2500); } const hc = page.locator('button:visible', { hasText: /^Ho capito$|^Chiudi$|CHIUDI|^Annulla$/ }); if (await hc.count()) { await hc.first().click({ timeout: 2000, force: true }).catch(() => {}); await sleep(1000); } }
  for (let i = 0; i < 4; i++) { try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {} const bt = page.locator('button:visible', { hasText: /NEGOZIA RINNOVO|Negozia rinnovo/ }).first(); if (await bt.count()) { await bt.click({ timeout: 3000, force: true }).catch(() => {}); break; } await sleep(800); }
  await sleep(2500);
  out[w] = await page.evaluate(() => { const t = document.body.innerText.replace(/\s+/g, ' '); return { rifiuto: /non intende rinnovare/.test(t), proposta: /Proposta del club/.test(t) }; });
  if (process.env.SHOT) await page.screenshot({ path: `/tmp/rifiuto-${w}.png` });
  await page.close();
}
await b.close(); srv.close(); console.log(JSON.stringify(out));
const ok = [360, 412].every(w => out[w].rifiuto && !out[w].proposta);
if (ROSSO) { console.log(!ok && [360, 412].every(w => out[w].rifiuto && out[w].proposta) ? 'ROSSO (proposta ancora visibile)' : 'ROSSO NON RIPRODOTTO'); process.exit(0); }
console.log(ok ? 'VERDE rinnovo-rifiuto-3205' : 'ROSSO rinnovo-rifiuto-3205'); process.exit(ok ? 0 : 1);
