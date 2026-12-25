/* [giro 2436] salvataggi creati con la 7.999.690 (Primavera e pro) caricati sul gioco attuale: si aprono, si giocano settimane, nessun errore. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'fs';
import { BAD } from './novita-709-lib.mjs';
const srv = await startServer(), br = await launchBrowser(); let ko = 0;
for (const tipo of ['primavera', 'pro']) {
  const f = process.env.DIR690 || '/tmp'; const sv = fs.readFileSync(`${f}/salvataggio-690-${tipo}.json`, 'utf8'); const j0 = JSON.parse(sv).player;
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await page.addInitScript(s => { window.__CPM_GLB = false; localStorage.setItem('cpm-v3', s); }, sv);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await page.waitForFunction(() => document.getElementById('root') && document.getElementById('root').children.length > 0, { timeout: 60000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(1200);
  const a = await page.evaluate(() => JSON.parse(JSON.stringify(window.__CPM_CAREER.snapshot())));
  for (let i = 0; i < 60; i++) { await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.resolveOpening(); window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(250); }
  { const sg = await page.$('[data-cpm="salta-gala"]'); if (sg) { await sg.click(); await sleep(1500); } }
  for (let g = 0; g < 14; g++) { const sc = await page.evaluate(() => window.__CPM_CAREER.screen()); if (sc === 'dashboard') break; const bt = await page.$$eval('button', bs => bs.filter(b => b.offsetParent).map(b => (b.dataset.cpm ? '[' + b.dataset.cpm + '] ' : '') + b.innerText.trim().replace(/\s+/g, ' ').slice(0, 40))); console.log('   ', sc, '|', bt.slice(0, 6).join(' ; ')); const c = await page.$('button:visible:text-matches("bilancio|continua|avanti|inizia|prosegui|chiudi", "i")'); if (!c) { await sleep(12000); const c2 = await page.$('button:visible:text-matches("inizia|stagione 2|prosegui|continua", "i")'); console.log('   dopo attesa:', (await page.$$eval('button', bs => bs.filter(b => b.offsetParent).map(b => b.innerText.trim().replace(/\s+/g, ' ').slice(0, 34)))).join(' ; ')); if (!c2) break; await c2.click(); await sleep(1500); continue; } const info = await c.evaluate(e => { e.scrollIntoView({block:'center'}); const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { txt: e.innerText.trim().slice(0, 40), cpm: e.dataset.cpm || '', y: Math.round(r.y), h: Math.round(r.height), copre: t && t !== e && !e.contains(t) ? (t.dataset.cpm || t.tagName) + ' ' + (t.closest('[data-cpm]') || {dataset:{}}).dataset.cpm : '' }; }); console.log('   click', JSON.stringify(info)); try { await c.click({ timeout: 4000 }); } catch (e) { console.log('   CLIC NEGATO (coperto)'); await page.screenshot({ path: '/tmp/coperto-gala.png' }); break; } await sleep(1200); for (let i = 0; i < 6; i++) { await page.evaluate(() => { try { if (window.__CPM_CAREER.screen() === 'seasonEnd') return; window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.step(); } catch (e) {} }); await sleep(300); } }
  await sleep(2500);
  const scr = await page.evaluate(() => { try { return window.__CPM_CAREER.screen(); } catch (e) { return '?'; } }); console.log(tipo, 'schermata', scr, JSON.stringify(await page.evaluate(() => { try { return window.__CPM_CAREER.step(); } catch (e) { return String(e); } }))); const b = await page.evaluate(() => JSON.parse(JSON.stringify(window.__CPM_CAREER.snapshot()))); const tx = await page.evaluate(() => document.body.innerText);
  const perso = Object.keys(j0).filter(k => j0[k] != null && typeof j0[k] !== 'object' && b[k] === undefined);
  const ok = !errs.length && !BAD.test(tx) && !perso.length && (b.season * 100 + b.week) > (a.season * 100 + a.week);
  console.log(tipo, ok ? 'OK' : 'KO', `aperto S${a.season} W${a.week} → dopo S${b.season} W${b.week}`, 'ovr', a.ovr, '→', b.ovr, 'campi persi', perso.join(',') || '-', 'errori', errs.join('|') || '-', BAD.test(tx) ? 'testo sporco' : ''); if (!ok) ko++; await page.close();
}
await br.close(); srv.close(); process.exit(ko ? 1 : 0);
