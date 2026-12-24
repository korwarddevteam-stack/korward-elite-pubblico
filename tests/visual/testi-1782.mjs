#!/usr/bin/env node
/* [giro 1782] GUARDIANO testi-1782 — nella saga «La fascia» il capitano che «si ferma» e' fuori anche per la rosa (misurato: la saga
   diceva «Crociato» e la settimana dopo il diario lo dava fuori «per una contusione: 2 settimane»). Sulla card vera della Home:
   episodio 1 acceso via patch, clic su «Me la prendo io» → il capitano ha l'infortunio della saga nello stato della rosa (5 settimane),
   il testo non dice «Crociato». Rosso window.__CPM_NO_G1782: nessun infortunio, testo di prima. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-c177-s5w20.json', import.meta.url)));
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(([S, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1782 = 1; for (const k of Object.keys(S)) { try { localStorage.setItem(k, S[k]); } catch (e) {} } }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(900);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(1500);
  const cap = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const g = (p.statoRosa911 || {}).g || {};
    const n = Object.keys(g).find(k => k !== p.name && !(g[k].i)); if (!n) return null;
    window.__CPM_CAREER.patch({ sagas: { ...(p.sagas || {}), capitano: { s: p.season || 1, st: 0, w: p.week || 1, ch: [], d: { cap: n }, done: false } } }); return n; });
  await sleep(1500);
  try { await page.getByText('🎖️ La fascia', { exact: false }).first().click({ timeout: 5000 }); await sleep(1000); } catch (e) {}/* nel blocco «Da decidere» la card si apre col tocco */
  const testo = await page.evaluate(() => document.body.innerText); if (process.env.DBG) { fs.writeFileSync("/tmp/t1782.txt", testo); await page.screenshot({ path: "/tmp/t1782.png" }); }
  let clic = false; try { await page.getByText('Me la prendo io', { exact: false }).first().click({ timeout: 6000 }); clic = true; } catch (e) {}
  await sleep(1200);
  const r = await page.evaluate((n) => { const p = window.__CPM_CAREER.snapshot(); const v = ((p.statoRosa911 || {}).g || {})[n]; return { i: v && v.i, saga: (p.sagas || {}).capitano }; }, cap);
  await page.close();
  return { cap, clic, crociato: /Crociato, si teme/.test(testo), distorsione: /Distorsione al ginocchio/.test(testo), i: r.i, st: r.saga && r.saga.st, err };
}
const V = await braccio(false), R = await braccio(true); const dif = [];
for (const [n, x] of [['verde', V], ['rosso', R]]) console.log(`${n}: capitano ${x.cap} · clic ${x.clic} · episodio ${x.st} · testo ${x.crociato ? 'Crociato' : x.distorsione ? 'Distorsione' : '?'} · infortunio ${x.i ? x.i.tipo + ' ' + x.i.sett + ' sett.' : 'nessuno'} · errori ${x.err.length}`);
if (!V.cap || !V.clic || V.st !== 1 || !R.clic) dif.push('la saga non si e\' giocata (non giudicato)');
if (!V.i || V.i.sett !== 5 || !V.i.saga1782) dif.push('verde: il capitano non risulta fuori per la rosa');
if (!V.distorsione || V.crociato) dif.push('verde: il testo dice ancora «Crociato»');
if (R.i || !R.crociato) dif.push('rosso: il guardiano non vede');
if (V.err.length || R.err.length) dif.push('errori ' + (V.err[0] || R.err[0]));
await browser.close(); srv.close();
if (dif.length) { for (const d of dif) console.log('✗ ' + d); console.log('❌ testi-1782'); process.exit(1); }
console.log('✅ testi-1782 VERDE (e il rosso lascia il capitano in campo)'); process.exit(0);
