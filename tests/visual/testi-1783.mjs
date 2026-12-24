#!/usr/bin/env node
/* [giro 1783] GUARDIANO testi-1783 — «La prima maglia della Italia» (diario, esordio in Nazionale, misurato in tre carriere vere).
   Sulla pagina vera: artNaz1426 per l'Italia con ogni preposizione deve dare l'apostrofo (l'Italia, dell'Italia, all'Italia, contro
   l'Italia...), e la regola nuova di lib/lingua-1426 («la davanti a vocale») deve riconoscere la frase sbagliata. Rosso
   window.__CPM_NO_G1783: le forme di prima, che la regola boccia. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const { errori1426 } = await import('./lib/lingua-1426.mjs');
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript((r) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1783 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof artNaz1426 === 'function', null, { timeout: 90000 });
  const f = await page.evaluate(() => ['', 'di', 'a', 'da', 'con', 'contro'].map(p => `La prima maglia ${artNaz1426('Italia', p)}`).concat([`Contro ${artNaz1426('Spagna', 'di')}`, `${artNaz1426('Inghilterra', 'di')}`]));
  await page.close(); return f;
}
const V = await braccio(false), R = await braccio(true); const dif = [];
console.log('verde: ' + V.join(' · ')); console.log('rosso: ' + R.join(' · '));
const vErr = V.filter(t => errori1426(t).length), rErr = R.filter(t => errori1426(t).length);
if (vErr.length) dif.push('verde: ' + vErr.join(' · '));
if (!V.includes("La prima maglia dell'Italia") || !V.includes("Contro della Spagna")) dif.push('verde: forme attese mancanti');
if (!rErr.length) dif.push('rosso: la regola non riconosce «della Italia»');
await browser.close(); srv.close();
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1783'); process.exit(1); }
console.log(`✅ testi-1783 VERDE (rosso: ${rErr.length} frasi bocciate)`); process.exit(0);
