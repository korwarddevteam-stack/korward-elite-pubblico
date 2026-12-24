#!/usr/bin/env node
/* [giro 1868] SONDA (di collaudo, non guardiano): apre un salvataggio vero (SAVE=file) e scrive il testo di ogni scheda della carriera
   (Home, Profilo, Nazionale, Coppe, Classifica, Calendario, Club, Ufficio) con tutte le fisarmoniche aperte. OUT=prefisso del file. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const P = JSON.parse(fs.readFileSync(process.env.SAVE, 'utf8')); const OUT = process.env.OUT || '/tmp/schede';
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
await page.addInitScript((P) => { window.__CPM_GLB = false; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: P })); }, P);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(600);
let tutto = '';
for (const t of ['dashboard', 'profile', 'nazionale', 'coppe', 'standings', 'calendar', 'club', 'ufficio']) {
  await page.evaluate((t) => window.__CPM_CAREER.goTab(t), t); await sleep(1100);
  for (let k = 0; k < 3; k++) { await page.evaluate(() => { for (const b of [...document.querySelectorAll('button,[role=button]')]) if (/›\s*$/.test((b.textContent || '').trim()) && b.getAttribute('aria-expanded') !== 'true') b.click(); }); await sleep(500); }
  tutto += `\n\n######## ${t}\n` + await page.evaluate(() => document.body.innerText || '');
}
fs.writeFileSync(OUT + '.txt', tutto); console.log('scritto', OUT + '.txt', tutto.length, 'errori', err.length, err[0] || '');
await br.close(); srv.close(); process.exit(0);
