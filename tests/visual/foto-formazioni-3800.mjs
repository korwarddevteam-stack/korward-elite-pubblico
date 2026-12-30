#!/usr/bin/env node
/* Sonda fotografica: schermata delle formazioni a una misura data. W,H,OUT,FL,ATTESA (ms) da ambiente. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/' + (process.env.SAVEF || 'save-1540-partita-chiave.json'), import.meta.url)));
const W = +(process.env.W || 360), H = +(process.env.H || 780), OUT = process.env.OUT || 'out/formaz-3800.png', FL = process.env.FL || '';
const MOB = W < 900;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
try {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: MOB, hasTouch: MOB, deviceScaleFactor: 2 }); await installCdnRoutes(ctx); const page = await ctx.newPage();
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { window.__CPM_GLB = false; for (const f of o.fl.split(',').filter(Boolean)) window[f] = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify(o.s)); }, { s: SAVE, fl: FL });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1${process.env.BZ ? '&formbozza=' + process.env.BZ : ''}`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  try { await page.evaluate(() => window.__CPM_CAREER.dismiss()); } catch (e) {}
  await page.evaluate(() => window.__CPM_CAREER.playMatch());
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'matchday', null, { timeout: 30000 }); await sleep(800);
  await page.getByText('GIOCA LA PARTITA', { exact: false }).first().click({ timeout: 8000 });
  if (process.env.FILM) { fs.mkdirSync(process.env.FILM, { recursive: true }); const t0 = Date.now(); let i = 0; while (Date.now() - t0 < 3200) { fs.writeFileSync(`${process.env.FILM}/${String(i).padStart(3, '0')}.jpg`, await page.screenshot({ type: 'jpeg', quality: 80 })); i++; } console.log('fotogrammi', i, 'in', Date.now() - t0, 'ms'); }
  await page.waitForFunction(() => window.__CPM_PHASE() === 'formations' && !!document.querySelector('[data-cpm="formazioni23"]'), null, { timeout: 20000 });
  if (process.env.SERIE) { for (let i = 0; i < 8; i++) { await sleep(180); fs.writeFileSync(OUT.replace('.png', `-${i}.png`), await page.screenshot()); } }
  await sleep(+(process.env.ATTESA || 2500));
  fs.writeFileSync(OUT, await page.screenshot());
  const m = await page.evaluate(() => { const t = [...document.querySelectorAll('button')].find(x => /INGRESSO IN CAMPO/i.test(x.innerText)); const r = t && t.getBoundingClientRect(); return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, tasto: r ? Math.round(r.bottom) : null, H: innerHeight }; });
  console.log(OUT, JSON.stringify(m), 'errori', errs.length, errs.slice(0, 3).join(' | '));
  await ctx.close();
} finally { await b.close(); srv.close(); }
