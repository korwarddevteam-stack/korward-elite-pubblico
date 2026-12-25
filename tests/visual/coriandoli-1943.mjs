#!/usr/bin/env node
/* [giro 1943 · PO-2170] GUARDIANO: LA HOME FERMA NON LAVORA. Salvataggio della stagione 12 col titolo aritmetico ancora da festeggiare:
   la Home mostra il riquadro «È matematica» coi coriandoli. Prima i 40 coriandoli cadevano all'infinito, e la Home ferma teneva il
   processore a 38-43 ms al secondo (banco, CPU x1) per tutto il tempo in cui restava aperta.
   VERDE: entro 3 s i coriandoli ci sono (>= 30 animazioni vive: l'effetto resta), dopo 30 s non ce n'e' piu' nessuna e in 10 s di
   quiete la pagina lavora <= 10 ms al secondo. ROSSO (__CPM_NO_G1943 = coriandoli all'infinito): dopo 30 s ancora >= 30 animazioni vive
   e >= 20 ms al secondo. «Non giudicato» (riquadro senza coriandoli all'inizio) = rosso. CPM_ROSSO1943=1 giudica solo il rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SOLO_ROSSO = process.env.CPM_ROSSO1943 === '1', VERDE_MS = 10, ROSSO_MS = 20;
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(({ s, r }) => { localStorage.setItem('cpm-v3', s); if (r) window.__CPM_NO_G1943 = 1; }, { s: SAVE, r: rosso });
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 });
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  const vive = () => page.evaluate(() => document.getAnimations().filter(a => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.getAttribute && a.effect.target.getAttribute('data-cpm') === 'conf1943').length);
  const comparsa = await page.waitForFunction(() => document.querySelectorAll('[data-cpm="conf1943"]').length >= 30, null, { timeout: 90000 }).then(() => true).catch(() => false);
  await sleep(1500); const inizio = comparsa ? await vive() : 0;
  await sleep(30000); const dopo = await vive();
  const cdp = await ctx.newCDPSession(page); await cdp.send('Performance.enable');
  const td = async () => (await cdp.send('Performance.getMetrics')).metrics.find(m => m.name === 'TaskDuration').value;
  const a = await td(); await sleep(10000); const msS = Math.round((await td() - a) * 100);
  await ctx.close(); return { inizio, dopo, msS };
}
const rosso = await braccio(true); console.log('[rosso]', JSON.stringify(rosso));
const verde = SOLO_ROSSO ? null : await braccio(false); if (verde) console.log('[verde]', JSON.stringify(verde));
await b.close(); srv.close();
let ok = true;
if (rosso.inizio < 30) { console.log('❌ rosso non giudicato: coriandoli non comparsi'); ok = false; }
else if (rosso.dopo < 30 || rosso.msS < ROSSO_MS) { console.log(`❌ il rosso non separa: dopo 30 s ${rosso.dopo} animazioni, ${rosso.msS} ms/s`); ok = false; }
else console.log(`✅ rosso 1943: coriandoli all'infinito, ${rosso.dopo} animazioni dopo 30 s, ${rosso.msS} ms/s a Home ferma`);
if (verde) {
  if (verde.inizio < 30) { console.log('❌ FAIL coriandoli-1943: coriandoli non comparsi (l\'effetto deve restare)'); ok = false; }
  else if (verde.dopo > 0 || verde.msS > VERDE_MS) { console.log(`❌ FAIL coriandoli-1943: dopo 30 s ${verde.dopo} animazioni, ${verde.msS} ms/s`); ok = false; }
  else console.log(`✅ PASS coriandoli-1943: ${verde.inizio} coriandoli all'inizio, 0 dopo 30 s, Home ferma ${verde.msS} ms/s (rosso ${rosso.msS})`);
}
process.exit(ok ? 0 : 1);
