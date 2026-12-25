#!/usr/bin/env node
/* [giro 1582] SONDA: premiazione di una coppa dalla camera vera del gioco, una foto ogni CPM_PASSO ms (500) per CPM_SEC s (22).
   CPM_KIND (cup), CPM_NOME (COPPA NAZIONALE), CPM_CPU (1), CPM_FLAG (bandierine). → out/coppa-1582/<tag>/<ms>.jpg */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const PASSO = +(process.env.CPM_PASSO || 500), SEC = +(process.env.CPM_SEC || 22), CPU = +(process.env.CPM_CPU || 1);
const FLAG = (process.env.CPM_FLAG || '').split(',').filter(Boolean), TAG = process.env.CPM_TAG || 'base';
const dir = `out/coppa-1582/${TAG}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const srv = await startServer(); const b = await launchBrowser();
const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; for (const k of f) window[k] = 1; }, FLAG);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Coppa1582' }, { viewport: { width: +((process.env.CPM_VP || '412x915').split('x')[0]), height: +((process.env.CPM_VP || '412x915').split('x')[1]) }, prepara });
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
if (CPU > 1) { const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
await page.evaluate(([k, n]) => window.__CPM_FORCE_CEREMONY({ kind: k, name: n }), [process.env.CPM_KIND || 'cup', process.env.CPM_NOME || 'COPPA NAZIONALE']);
const t0 = Date.now(); while (Date.now() - t0 < SEC * 1000) { await page.screenshot({ path: `${dir}/${String(Date.now() - t0).padStart(6, '0')}.jpg`, type: 'jpeg', quality: 80 }); await sleep(PASSO); }
console.log(TAG, fs.readdirSync(dir).length, 'foto', pe.length ? 'errori ' + pe[0] : '');
await b.close(); srv.close();
