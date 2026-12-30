#!/usr/bin/env node
/* Sonda: la «grande sfida» (giro 3801) rallenta la preparazione del 3D? Due bracci (sfida / __CPM_NO_G3801 = schermata 3800),
   N giri ciascuno, alternati. Misura: compiti lunghi del browser nei primi 6 s di formazioni, tempo dal tocco «Ingresso in campo»
   all'uscita dalle formazioni, e quando la tela 3D c'e'. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-1540-partita-chiave.json', import.meta.url)));
const N = +(process.env.N || 3), W = +(process.env.W || 384), H = +(process.env.H || 853);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ris = { sfida: [], vecchia: [] };
try {
  for (let i = 0; i < N * 2; i++) {
    const br = i % 2 ? 'vecchia' : 'sfida';
    const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const page = await ctx.newPage();
    await page.addInitScript(o => { if (o.no) window.__CPM_NO_G3801 = true; localStorage.setItem('cpm-v3', JSON.stringify(o.s));
      window.__LT = 0; window.__LTn = 0; try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (window.__LT0 == null || performance.now() < window.__LT0 + 6000) { window.__LT += e.duration; window.__LTn++; } }).observe({ type: 'longtask', buffered: false }); } catch (e) {} }, { s: SAVE, no: br === 'vecchia' });
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
    try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
    await page.evaluate(() => window.__CPM_CAREER.playMatch());
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000 }); await sleep(800);
    await page.getByText('GIOCA LA PARTITA', { exact: false }).first().click({ timeout: 8000 });
    await page.waitForFunction(() => window.__CPM_PHASE() === 'formations', null, { timeout: 20000 });
    await page.evaluate(() => { window.__LT0 = performance.now(); window.__LTprima = window.__LT; window.__LT = 0; window.__LTn = 0; });
    await sleep(6200);
    const lt = await page.evaluate(() => ({ ms: Math.round(window.__LT), n: window.__LTn, tela: !!document.querySelector('canvas') }));
    const t0 = Date.now();
    await page.getByRole('button', { name: /INGRESSO IN CAMPO/i }).first().click({ timeout: 8000 });
    let fuori = -1; try { await page.waitForFunction(() => window.__CPM_PHASE() !== 'formations', null, { timeout: 30000 }); fuori = Date.now() - t0; } catch (e) {}
    let tela = -1; try { await page.waitForFunction(() => !!document.querySelector('canvas'), null, { timeout: 60000 }); tela = Date.now() - t0; } catch (e) {}
    const lt2 = await page.evaluate(() => { const t = performance.getEntriesByType('longtask'); return t.length; }).catch(() => -1);
    ris[br].push({ ...lt, uscita: fuori, tela3d: tela });
    console.log(br, JSON.stringify({ ...lt, uscita: fuori, tela3d: tela }));
    await ctx.close();
  }
} finally { await b.close(); srv.close(); }
const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
for (const k of Object.keys(ris)) console.log(k, 'mediana compiti lunghi', med(ris[k].map(r => r.ms)), 'ms · uscita', med(ris[k].map(r => r.uscita)), 'ms · tela 3D', med(ris[k].map(r => r.tela3d)), 'ms');
