/* [giro 2437] ogni salvataggio di una versione precedente (cartella DIR o file elencati) caricato sul gioco attuale: si apre, si giocano settimane, nessun errore, nessun testo rotto. Sonda, non guardiano. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
const files = process.argv.slice(2);
const srv = await startServer(), br = await launchBrowser(); let ko = 0;
const BAD = /undefined|NaN|\[object|null\b/;
for (const f of files) {
  const sv = fs.readFileSync(f, 'utf8'); const j0 = JSON.parse(sv);
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = [];
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await page.addInitScript(s => { window.__CPM_GLB = false; localStorage.setItem('cpm-v3', s); }, sv);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.getElementById('root') && document.getElementById('root').children.length > 0, { timeout: 60000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  let ok = true, scr = null, w0 = null, w1 = null;
  try {
    await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(1500);
    w0 = await page.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return [s.season, s.week]; });
    for (let i = 0; i < 40; i++) { await page.evaluate(() => window.__CPM_CAREER.step && window.__CPM_CAREER.step()).catch(() => {}); await sleep(300); }
    w1 = await page.evaluate(() => { const s = window.__CPM_CAREER.snapshot(); return [s.season, s.week]; }); scr = await page.evaluate(() => window.__CPM_CAREER.screen());
  } catch (e) { ok = false; errs.push('ECC ' + e.message.slice(0, 120)); }
  const txt = await page.evaluate(() => document.body.innerText).catch(() => '');
  const bad = (txt.match(BAD) || [])[0];
  const club = j0.player && j0.player.club ? j0.player.club.n : null;
  const progredito = w0 && w1 && (w1[0] > w0[0] || w1[1] > w0[1]);
  if (!ok || errs.length || bad || !progredito) ko++;
  console.log((f.split('/').pop()).padEnd(62), 'club=' + club, 'da', JSON.stringify(w0), 'a', JSON.stringify(w1), 'schermata=' + scr, bad ? 'TESTO:' + bad : '', errs.length ? 'ERR:' + errs.join('|') : '', progredito ? '' : 'NON AVANZA');
  await page.close();
}
console.log(ko ? 'KO ' + ko : 'TUTTI OK'); await br.close(); srv.close();
