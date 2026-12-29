#!/usr/bin/env node
/* [giro 3610 · PO-3837, Antonio 29/12 «manca il nome sulla maglia con la nazionale»] Guardiano: nello spogliatoio della Nazionale
   ogni maglia indossata col numero porta anche il cognome (testimone __CPM_MAGLIE18). Rosso __CPM_NO_G3610 = solo il numero. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 384, height: 758 } }), page = await ctx.newPage(); await installCdnRoutes(page);
  try {
    await page.addInitScript(no => { window.__CPM_GLB = true; localStorage.setItem('cpm-intro-seen', '1'); if (no) window.__CPM_NO_G3610 = 1; }, rosso);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => typeof window.__CPM_APRI854 === 'function', null, { timeout: 90000 });
    await page.evaluate(() => { const c = NAT_CLUB_DATA.Italia; const R = generateTeamRoster(c, 3, true).slice(0, 10).map((x, i) => ({ name: x.name, num: i + 1 }));
      window.__CPM_APRI854({ club: c, avatarId: 2, heroNum: 10, heroName: 'Antonio Collaudini', compagni: R, mister: { name: 'Mister Valli', style: 'Pressing' }, tipo: 'nazionale' }); });
    await page.waitForFunction(() => window.__CPM_G854 && window.__CPM_G854.pronta, null, { timeout: 150000 });
    await sleep(1000);
    const m = await page.evaluate(() => (window.__CPM_MAGLIE18 || []).filter(x => x.num != null).map(x => [String(x.num), x.nome || null]));
    const eroe = m.find(x => x[0] === '10'), senza = m.filter(x => !x[1]);
    return { ok: m.length >= 4 && !senza.length && !!eroe && eroe[1] === 'COLLAUDINI', testo: JSON.stringify(m) };
  } catch (e) { return { ok: false, testo: e.message.slice(0, 200) }; } finally { await ctx.close(); }
}
const v = await braccio(false), r = await braccio(true);
await browser.close(); srv.close();
console.log(`verde ${v.ok ? 'VERDE' : 'ROSSO'} ${v.testo}`);
console.log(`rosso ${r.ok ? 'VERDE' : 'ROSSO'} ${r.testo}`);
const bene = v.ok && !r.ok;
console.log(bene ? '✓ nome-maglia-3610' : '✗ nome-maglia-3610'); process.exit(bene ? 0 : 1);
