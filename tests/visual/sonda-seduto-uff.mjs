#!/usr/bin/env node
/* sonda: apre l'ufficio (panchina), foto della scena e stato del mister. CPM_ROSSO=1 → in piedi (__CPM_NO_SEDUTO_UFF). CPM_FOTO=nome */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const OUT = new URL('./out/ufficio-seduto/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: +(process.env.CPM_DPR || 1) }); const page = await ctx.newPage(); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.addInitScript(([s, r, off]) => { window.__CPM_UFFICIO862 = 1; if (r) window.__CPM_NO_SEDUTO_UFF = 1; if (off) window.__CPM_SED_OFF = +off; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [save, !!process.env.CPM_ROSSO, process.env.CPM_SED_OFF || null]);
await page.goto(url, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(1500);
await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600);
await page.evaluate(() => window.__CPM_CAREER.misterUfficio862('panchina'));
await page.waitForFunction(() => window.__CPM_UFF862 && window.__CPM_UFF862.pronta, null, { timeout: 90000 });
await sleep(7000);
const st = await page.evaluate(() => JSON.parse(JSON.stringify(window.__CPM_UFF862)));
await page.screenshot({ path: new URL(`${process.env.CPM_FOTO || 'scena'}.png`, OUT).pathname, clip: { x: 0, y: 0, width: 412, height: 385 } });
console.log(JSON.stringify(st), 'errori', JSON.stringify(pe));
await ctx.close(); await b.close(); srv.close();
