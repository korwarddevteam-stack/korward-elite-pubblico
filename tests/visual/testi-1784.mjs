#!/usr/bin/env node
/* [giro 1784] GUARDIANO testi-1784 — la storia dell'allievo («X ti aspetta a bordo campo… ti guardo da quando ero nelle giovanili»,
   poi «L'esordio di X») parla del ragazzo della rosa. Misurato: era Fabio Pisani, mediano titolare dalla stagione 1. Sul gestore vero
   (__CPM_CAREER.serial1483) con la serie «giovane» accesa: il nome deve essere l'Under-21 della rosa del club (generateTeamRoster) e
   nessuno dei tre compagni del legame. Rosso window.__CPM_NO_G1784: torna un compagno del legame. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1784 = 1; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  const r = await page.evaluate(() => { const p0 = window.__CPM_CAREER.snapshot(); const out = [];
    for (const sn of [3, 4, 5, 6]) {
      const p = { ...p0, season: sn, week: 10, serial: { k: 'giovane', s: sn, club: (p0.club && p0.club.id) || '', ep: 0, w: 1, ch: [] } };
      const v = window.__CPM_CAREER.serial1483(p); const ros = generateTeamRoster(p.club, sn) || []; const u = ros.find(x => x && /under/i.test(x.role || ''));
      out.push({ sn, t: v && v.t, who: v && v.ctx && v.ctx.who, u: u && u.name, legame: (p.teammates || []).map(x => x.name), titolari: ros.slice(0, 11).map(x => x.name) }); }
    return out; });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) for (const c of x.r) console.log(`${n} S${c.sn}: «${c.t}» · Under-21 ${c.u} · legame ${c.legame.join('/')}`);
if (V.r.some(c => !c.t || !c.u)) dif.push('la storia non si e\' aperta (non giudicato)');
if (V.r.some(c => c.who !== c.u)) dif.push('verde: l\'allievo non e\' l\'Under-21 della rosa');
if (V.r.some(c => c.legame.includes(c.who) || c.titolari.includes(c.who))) dif.push('verde: l\'allievo e\' un compagno del legame o un titolare');
if (!R.r.some(c => c.legame.includes(c.who))) dif.push('rosso: il guardiano non vede');
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await browser.close(); srv.close();
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1784'); process.exit(1); }
console.log('✅ testi-1784 VERDE (e il rosso torna a un compagno del legame)'); process.exit(0);
