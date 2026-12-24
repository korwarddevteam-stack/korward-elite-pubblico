#!/usr/bin/env node
/* [giro 2005 · PO-2232] GUARDIANO testi-2005 — preposizioni davanti ai nomi, sugli aiutanti VERI del gioco caricato:
   (A) adA2005: «ad Al Lungàn», «ad Aurora», «a Bruno»; (B) le regole nuove di lib/lingua-1426 («a davanti a A», «con» + nazione senza
   articolo) riconoscono le frasi di prima e lasciano passare quelle corrette; (C) statico: patto della curva e convocazione del CT
   passano dagli aiutanti, niente «(null)» nella convocazione, pareggio della Nazionale «con il Belgio».
   Rosso window.__CPM_NO_G2005: adA2005 torna «a Al Lungàn». */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const { errori1426 } = await import('./lib/lingua-1426.mjs');
const fail = [];
const src = n => fs.readFileSync(new URL('../../src/' + fs.readdirSync(new URL('../../src/', import.meta.url)).find(f => f.startsWith(n)), import.meta.url), 'utf8');
const s18 = src('18-'), s09 = src('09-');
if (!s18.includes('hai dato la tua parola ${adA2005(pr.capo)}')) fail.push('C: patto della curva senza adA2005');
if (!s18.includes('il CT ti convoca${_ruolo155?')) fail.push('C: convocazione del CT può scrivere «(null)»');
if (!s09.includes('artNaz1426(opp,"con")')) fail.push('C: pareggio «con» senza articolo');
for (const [t, atteso] of [['hai dato la tua parola a Al Lungàn', 1], ['amichevole con Belgio', 1], ['hai dato la tua parola ad Al Lungàn', 0], ['amichevole con il Belgio', 0], ['passa a A. Villa', 0]])
  if ((errori1426(t).length > 0) !== !!atteso) fail.push(`B: regola su «${t}»: ${JSON.stringify(errori1426(t))}`);
const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
async function braccio(rosso) {
  const page = await br.newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2005 = 1; }, rosso);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => typeof adA2005 === 'function', null, { timeout: 90000 }); await sleep(300);
  const r = await page.evaluate(() => [adA2005('Al Lungàn'), adA2005('Aurora'), adA2005('Bruno'), artNaz1426('Belgio', 'con')]);
  await page.close(); return r;
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V), 'rosso', JSON.stringify(R));
if (V[0] !== 'ad Al Lungàn' || V[1] !== 'ad Aurora' || V[2] !== 'a Bruno') fail.push('A: ' + JSON.stringify(V));
if (V[3] !== 'con il Belgio') fail.push('A: artNaz1426 con → ' + V[3]);
const rossoVede = R[0] === 'a Al Lungàn';
console.log(rossoVede ? 'braccio rosso: rileva' : 'braccio rosso: NON rileva');
await br.close(); srv.close();
if (fail.length || !rossoVede) { console.log('❌ testi-2005 ROSSO\n' + fail.join('\n')); process.exit(1); }
console.log('✅ testi-2005 VERDE'); process.exit(0);
