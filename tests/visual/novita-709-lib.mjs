/* [giro 2436] banco comune delle sonde sulle novita' della 7.999.709: pagina vera (?cpmtest=1 solo per leggere lo stato), tasti premuti con clic veri,
   confronto del salvataggio PRIMA e DOPO ogni scelta (stato vivo e localStorage). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
export const BAD = /undefined|\bNaN\b|\[object Object\]|Infinity/;
export function eroe(over = {}) {
  const s = 80;
  return { name: 'Novita Settecentonove', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 6, week: 2, age: 33, ovr: 83, tutorialDone: true, position: 'Attaccante', popularity: 60, morale: 70, form: 72, fatigue: 10, coachTrust: 70,
    club: { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' }, contract: { duration: 3, wage: 30000, expiresAtSeason: 8 }, bankBalance: 900000,
    stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s }, campDone: true, ...over };
}
export async function apri(player, { w = 412, h = 915, srv0, browser0 } = {}) {
  const srv = srv0 || await startServer(); const port = srv.address().port; const browser = browser0 || await launchBrowser();
  const page = await browser.newPage({ viewport: { width: w, height: h } }); await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
  await page.addInitScript(pl => { window.__CPM_GLB = false; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, player);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 60000 });
  await sleep(1200); try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(1500);
  return { page, browser, srv, errors };
}
export const stato = (page) => page.evaluate(() => JSON.parse(JSON.stringify(window.__CPM_CAREER.snapshot())));
export const salvato = (page) => page.evaluate(() => { try { const r = JSON.parse(localStorage.getItem('cpm-v3') || 'null'); return r && r.player; } catch (e) { return null; } });
export function diff(a, b, pre = '', out = []) {
  const ks = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  for (const k of ks) { const x = a ? a[k] : undefined, y = b ? b[k] : undefined;
    if (JSON.stringify(x) === JSON.stringify(y)) continue;
    if (x && y && typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && !Array.isArray(y)) diff(x, y, pre + k + '.', out);
    else out.push(pre + k + ': ' + JSON.stringify(x === undefined ? '∅' : x).slice(0, 60) + ' → ' + JSON.stringify(y === undefined ? '∅' : y).slice(0, 80)); }
  return out; }
export const testo = (page) => page.evaluate(() => document.body.innerText.replace(/\s+/g, ' '));
export const tasti = (page) => page.evaluate(() => [...document.querySelectorAll('button,[role=button]')].filter(b => b.offsetParent).map(b => (b.getAttribute('data-cpm') ? '[' + b.getAttribute('data-cpm') + '] ' : '') + (b.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 50)).filter(Boolean));
