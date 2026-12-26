#!/usr/bin/env node
/* [giro 2886 · PO-3113] GUARDIANO: la squalifica vale UNA gara e il tasto dice quale. Settimana con campionato (FC Hamburg) + finale di coppa (FC Munchen),
   eroe squalificato: il tasto «Partita in tribuna» deve nominare la gara che si salta e dire che la finale si gioca. Fixture fixtures/tribuna-2886.json.
   Verde: testo con «Hamburg» e «finale» e «giochi». Rosso FL=__CPM_NO_G2886: il testo di prima («la squadra gioca senza di te»). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G2886');
const raw = fs.readFileSync(new URL('./fixtures/tribuna-2886.json', import.meta.url), 'utf8');
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 384, height: 758 } });
await installCdnRoutes(page); await page.addInitScript(([s, f]) => { window.__CPM_GLB = false; localStorage.setItem('cpm-v3', s); for (const k of f) window[k] = 1; }, [raw, FLAG]);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1&filo=1`, { waitUntil: 'load' });
await page.waitForFunction(() => document.getElementById('root') && document.getElementById('root').children.length > 0, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(2000);
await page.evaluate(() => window.__CPM_CAREER.patch({ weekLived: true })); await sleep(2500);
const t = await page.evaluate(() => { const g = document.querySelector('[data-cpm="gioca2794"]'); return g ? g.innerText.replace(/\s+/g, ' ') : null; });
await b.close(); srv.close(); console.log(JSON.stringify(t));
const ok = !!t && /Partita in tribuna/.test(t) && /Hamburg/.test(t) && /finale/i.test(t) && /giochi/.test(t);
if (ROSSO) { console.log(ok ? 'ROSSO NON RIPRODOTTO' : 'ROSSO (testo vecchio)'); process.exit(0); }
console.log(ok ? 'VERDE tribuna-2886' : 'ROSSO tribuna-2886: ' + t); process.exit(ok ? 0 : 1);
