/* [giro 2098] sonda (non guardiano): distribuzione titolare/panchina/non convocato di calcCoachDecision per OVR, prestigio del club, fiducia. */
import fs from 'fs';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const br = await launchBrowser(); const page = await br.newPage(); await installCdnRoutes(page);
if (process.env.FLAG) await page.addInitScript(F => { for (const k of F.split(',')) window[k] = 1; }, process.env.FLAG);
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => typeof calcCoachDecision === 'function', null, { timeout: 90000 });
const r = await page.evaluate(() => { const out = [];
  for (const [ovr, cp] of [[48, 95], [60, 95], [70, 95], [80, 95], [55, 62], [65, 62], [75, 62]]) for (const trust of [15, 40, 60, 80, 100]) for (const role of ['riserva', 'rotazione', 'titolare']) {
    const c = { starter: 0, bench: 0, not_called: 0 };
    for (let w = 1; w <= 38; w++) for (let s = 1; s <= 3; s++) { const p = { proStatus: 'pro', age: 24, ovr, coachTrust: trust, form: 70, fatigue: 20, squadRole: role, club: { p: cp }, season: s, week: w, name: 'Sonda', matchHistory: [] };
      c[calcCoachDecision(p, 1, () => 0.5).status]++; }
    const n = 114; out.push([ovr, cp, trust, role, Math.round(c.starter / n * 100), Math.round(c.bench / n * 100), Math.round(c.not_called / n * 100)].join('\t')); }
  return out; });
console.log('ovr\tclub\tfid\truolo\ttit%\tpanc%\tnc%'); console.log(r.join('\n')); await br.close(); srv.close();
