#!/usr/bin/env node
/* [giro 3717 · PO-3944, Antonio 28/12 «Mi raccomando, all'ottimizzazione 3D»] LA SCENA PRONTA SI APRE NELLA MISURA IN CUI E' STATA PREPARATA.
   Offerta aperta, firma pronta, si accetta, si salta la firma: per firma e visite la misura in attesa deve essere quella dopo l'apertura (testimone __CPM_W3441[k].misure = [w,h attesa, w,h aperta]).
   Uso: npm run misura-3717 · CPM_ROSSO=1 (__CPM_NO_G3717) deve fallire su tutte e due. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
import fs from 'node:fs';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(); let ec = 1;
try {
  const pg = await (await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' })).newPage(), pe = [];
  await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_FIRMA1019: 1, __CPM_INFERMERIA1018: 1, __CPM_G1253: 1, __CPM_POP224: 1 }, r ? { __CPM_NO_G3717: 1 } : {}); localStorage.setItem('cpm-v3', s); },
    [fs.readFileSync(new URL('./fixtures/save-1537-offerta.json', import.meta.url), 'utf8'), ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await pg.locator('button').filter({ hasText: /Continua/i }).last().tap({ timeout: 90000 });
  const acc = pg.locator('button').filter({ hasText: /^\s*accetta\b/i }).last(); await acc.waitFor({ state: 'visible', timeout: 60000 });
  await pg.waitForFunction(() => statoScelta3437('firma') === 'pronta' && statoScelta3437('infermeria') !== 'manca', null, { timeout: 90000, polling: 200 });
  await acc.tap();
  const mis = k => pg.waitForFunction(k => ((window.__CPM_W3441 || {})[k] || {}).misure, k, { timeout: 60000, polling: 100 }).then(h => h.jsonValue());
  const F = await mis('firma'); await sleep(1500);
  await pg.locator('[data-cpm=firma1019]').locator('button').filter({ hasText: /salta/i }).last().tap({ timeout: 30000 });
  const I = await mis('infermeria'), buona = m => Math.abs(m[0] - m[2]) < 2 && Math.abs(m[1] - m[3]) < 2, si = [F, I].map(buona);
  ec = (ROSSO ? !si[0] && !si[1] : si[0] && si[1] && !pe.length) ? 0 : 1;
  console.log(`${ec ? '❌ FAIL' : '✅ PASS'} [${ROSSO ? 'rosso' : 'verde'}] firma ${F[0]}x${F[1]} -> ${F[2]}x${F[3]} · visite ${I[0]}x${I[1]} -> ${I[2]}x${I[3]} · errori ${pe.length}`);
} catch (e) { console.log(`❌ FAIL errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
