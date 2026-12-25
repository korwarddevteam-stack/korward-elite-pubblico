#!/usr/bin/env node
/* [giro 2433 · PO-2660] Dai 36 anni, senza contratto, «Ritirati dal calcio» sta accanto a «Cerca una squadra» (Home) e porta alla conferma del
   Profilo; sotto i 36 non c'e'. Verde: eta' 37 col tasto, clic → conferma → «Ritirati con onore» → carriera chiusa; eta' 35 senza tasto.
   Rosso: CPM_NO_G2433=1 (il tasto non c'e'). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_NO_G2433 === '1';
const oks = [], fails = [];
const ok = (c, m) => { (c ? oks : fails).push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const s = 74;
const save = (age) => ({ name: 'Guardiano Ritiro', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 2, age, ovr: s, tutorialDone: true, position: 'Attaccante',
  club: { id: 'lec', n: 'FC Salento', a: 'SAL', p: 62, c: '#dc2626', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 70, morale: 70, fatigue: 10, coachTrust: 10, squadRole: 'riserva', contractExpired: true, contract: { duration: 0, wage: 9000, expiresAtSeason: 2 } });
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function apri(age) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
  await page.addInitScript(([pl, rosso]) => { window.__CPM_GLB = false; if (rosso) window.__CPM_NO_G2433 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [save(age), ROSSO]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 40000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 40000 });
  await sleep(1200); try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 25000 }); await sleep(1500);
  return { page, errors };
}
{ const { page, errors } = await apri(35); ok(!(await page.$('[data-cpm="svincolato2433-ritiro"]')), 'eta 35: nessun tasto di ritiro'); ok(!!(await page.$('[data-cpm="svincolato198-home"]')), 'eta 35: il riquadro «Sei svincolato» c\'e\''); ok(!errors.length, 'eta 35: nessun errore ' + errors.join('|')); await page.close(); }
{ const { page, errors } = await apri(37); { const h = await page.$('[data-cpm="svincolato198-casa"]'); const m = await page.$('[data-cpm="svincolato2433-ritiro-modale"]'); ok(!!m !== ROSSO, 'eta 37: il tasto c\'e\' anche nella finestra «Sei svincolato»'); if (h) { await h.click(); await sleep(700); } }
  const b = await page.$('[data-cpm="svincolato2433-ritiro"]');
  ok(!!b, 'eta 37: «Ritirati dal calcio» accanto a «Cerca una squadra»' + (ROSSO ? ' (rosso: atteso NO)' : ''));
  if (b) { ok(!!(await page.$('[data-cpm="svincolato198-home-agente"]')), 'eta 37: «Cerca una squadra» resta');
    await b.click(); await sleep(900);
    const c = page.locator('[data-cpm="svincolato2433-ritiro-ok"]'); ok(await c.isVisible().catch(() => false), 'clic: compare la conferma «Ritirati con onore» sulla Home');
    ok(!(await page.evaluate(() => window.__CPM_CAREER.snapshot().retired)), 'la carriera NON si chiude da sola');
    await c.click(); await sleep(2500);
    const tx = await page.evaluate(() => document.body.innerText); ok(/carriera|addio|ritir/i.test(tx) && !(await page.evaluate(() => !!document.querySelector('[data-cpm="svincolato198-home"]'))), 'dopo la conferma: schermata di fine carriera'); }
  ok(!errors.length, 'eta 37: nessun errore ' + errors.join('|')); await page.close(); }
await browser.close(); srv.close();
console.log(`ritiro-svincolato-2433: ${oks.length} ok, ${fails.length} ko`); process.exit(ROSSO ? (fails.length ? 0 : 1) : (fails.length ? 1 : 0));
