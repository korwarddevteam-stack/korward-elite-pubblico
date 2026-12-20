#!/usr/bin/env node
/* [giro 1095 · PO-1325] SONDA FOTOGRAFICA dei bambini dell'INGRESSO IN CAMPO (corpi accesi, telefono 412x915): partita di club vera,
   ingresso forzato (__CPM_FORCE_WALKOUT), una foto ogni 1,5 s finche' dura l'ingresso. Nessun giudizio: out/bimbi-1095/ingresso-<suf>-NN.jpg.
   Uso: node bimbi-ingresso-1095.mjs [suffisso] · CPM_W='{"__CPM_NO_G1095":true}' */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SUF = process.argv[2] || 'ora', OUT = 'out/bimbi-1095'; fs.mkdirSync(OUT, { recursive: true });
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const W = Object.assign({ __CPM_GLB: true, __CPM_WALKTEST74: 1 }, process.env.CPM_W ? JSON.parse(process.env.CPM_W) : {});
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const c = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2 }); const page = await c.newPage(); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 140)));
await page.addInitScript(([s, w]) => { Object.assign(window, w); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, W]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }).catch(() => {}); await sleep(2500);
try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
await page.evaluate(() => window.__CPM_CAREER.playMatch());
await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 60000 }).catch(() => {});
await page.waitForFunction(() => window.__CPM_GLB_READY, null, { timeout: 60000 }).catch(() => {});
await page.evaluate(() => window.__CPM_FORCE_WALKOUT && window.__CPM_FORCE_WALKOUT());
let k = 0, visto = false; const t0 = Date.now();
while (Date.now() - t0 < 120000) { await sleep(1500);
  const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE());
  if (ph !== 'walkout') { if (visto) break; continue; } visto = true;
  await page.screenshot({ path: `${OUT}/ingresso-${SUF}-${String(k++).padStart(2, '0')}.jpg`, quality: 80, type: 'jpeg' }); }
console.log('ingresso', SUF, 'foto', k, 'errori', JSON.stringify(errs.slice(0, 3)), 'bimbi', JSON.stringify(await page.evaluate(() => window.__CPM_BIMBI1095 || null).catch(() => null)));
await c.close(); await b.close(); srv.close();
