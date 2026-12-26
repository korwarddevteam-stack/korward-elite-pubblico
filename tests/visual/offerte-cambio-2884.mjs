#!/usr/bin/env node
/* [giro 2884 · PO-3111] GUARDIANO: dopo un cambio di club (prestito compreso) niente altre offerte fino alla finestra successiva (sett. 1-5 e 19-23).
   Verde: primo sguardo non blocca (salvataggi vecchi); stesso club non blocca; cambio a sett. 19 blocca sett. 20-23 e fino a fine stagione; riapre alla sett. 1 dopo;
   cambio a sett. 3 blocca fino alla 18 e riapre alla 19; secondo cambio rinnova il blocco. Rosso FL=__CPM_NO_G2884: non blocca mai. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G2884');
const srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 400, height: 300 } });
await installCdnRoutes(page); await page.addInitScript(f => { for (const k of f) window[k] = 1; }, FLAG);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`);
await page.waitForFunction(() => typeof bloccoCambio2884 === 'function', null, { timeout: 120000 });
const r = await page.evaluate(() => {
  let p = { club: { id: 'A' }, season: 2, week: 10 }; const o = {};
  const step = (k, club, s, w) => { p = { ...p, club: { id: club }, season: s, week: w }; const x = bloccoCambio2884(p, w); if (x.patch) p = { ...p, ...x.patch }; o[k] = x.blocca; };
  step('primo', 'A', 2, 10); step('stesso', 'A', 2, 11);
  step('cambio19', 'B', 2, 19); step('w20', 'B', 2, 20); step('w23', 'B', 2, 23); step('w30', 'B', 2, 30); step('s3w1', 'B', 3, 1);
  step('cambio3', 'C', 3, 3); step('w4', 'C', 3, 4); step('w18', 'C', 3, 18); step('w19', 'C', 3, 19);
  step('cambio20', 'D', 3, 20); step('altro21', 'E', 3, 21);
  return o;
});
await b.close(); srv.close();
const fail = [], att = { primo: false, stesso: false, cambio19: true, w20: true, w23: true, w30: true, s3w1: false, cambio3: true, w4: true, w18: true, w19: false, cambio20: true, altro21: true };
for (const k in att) if (r[k] !== att[k]) fail.push(`${k}: atteso ${att[k]} trovato ${r[k]}`);
console.log(JSON.stringify(r));
if (ROSSO) { console.log(fail.length ? 'ROSSO ' + fail.slice(0, 3).join(' | ') : 'ROSSO NON RIPRODOTTO'); process.exit(0); }
console.log(fail.length ? 'ROSSO offerte-cambio-2884: ' + fail.join(' | ') : 'VERDE offerte-cambio-2884'); process.exit(fail.length ? 1 : 0);
