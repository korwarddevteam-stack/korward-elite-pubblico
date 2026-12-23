#!/usr/bin/env node
/* [giro 1580] SONDA: striscia di fotogrammi di ogni scena fuori partita, per guardare le braccia a occhio. Scena montata da sola
   (zfight-scene-1241.mjs), 412 x 915, corpi accesi, CPU rallentata (CPM_CPU, 4), un fotogramma ogni CPM_PASSO ms (700) per CPM_SEC s (11).
   Uso: node strisce-braccia-1580.mjs [scena,scena]  → out/strisce-1580/<scena>/<ms>.jpg */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
import fs from 'node:fs';
const CPU = +(process.env.CPM_CPU || 4), PASSO = +(process.env.CPM_PASSO || 700), SEC = +(process.env.CPM_SEC || 11);
const NOMI = (process.argv[2] || Object.keys(SCENE).join(',')).split(',');
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
for (const nome of NOMI) { const [comp, props, alto] = SCENE[nome]; const dir = `out/strisce-1580/${nome}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
  const ctx = await b.newContext({ viewport: { width: 412, height: alto || 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(() => { window.__CPM_GLB = true; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(([comp, props]) => { const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(C, props)); }, [comp, props]);
  await sleep(+(process.env.CPM_ATTESA || 9) * 1000);/* i corpi arrivano a CPU piena (la scena aspetta i modelli), poi si rallenta */
  if (CPU > 1) { const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); }
  const t0 = Date.now(); while (Date.now() - t0 < SEC * 1000) { const t = Date.now() - t0; await page.screenshot({ path: `${dir}/${String(t).padStart(6, '0')}.jpg`, type: 'jpeg', quality: 75 }); await sleep(PASSO); }
  await ctx.close(); console.log(nome, fs.readdirSync(dir).length); }
await b.close(); srv.close();
