/* [giro 1335 · PO-1562] Guardiano «aprire una carriera con giornate da recuperare gioca quelle partite UNA volta».
   Salvataggio S.12 (fixtures/save-190-s12-ovr93.json): 7 giornate di campionato (19-25) da recuperare. Due pagine nuove:
   verde (gioco com'e') e rosso (__CPM_NO_G1335: il recupero si rifaceva 4 volte, la migrazione buttava via il primo).
   Si contano le partite simulate col motore (simulateMatch) dall'apertura alla quiete e si legge il salvataggio scritto.
   Verde se: verde = 7 partite (una per giornata), rosso >= 14, e calendario + classifica salvati IDENTICI nei due bracci
   (stessi risultati, stessi punti). Misurato al giro: verde 7, rosso 28; col processore normale 910 contro 2.100-2.200 ms.
   CPM_ROSSO1335=1: il braccio verde gira col rosso acceso e il guardiano deve uscire rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const ROSSO = !!process.env.CPM_ROSSO1335;
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(({ s, r }) => { localStorage.setItem('cpm-v3', s); if (r) window.__CPM_NO_G1335 = 1; window.__CPM_NO_G1418 = 1;/* [giro 1418] qui si giudica il recupero fatto una volta (1335): a pezzi un cambio di stato a meta' lo fa ripartire (recupero-1418) */ window.__SIM1335 = 0;
    const iv = setInterval(() => { if (typeof simulateMatch !== 'function') return; clearInterval(iv); const SM = simulateMatch; window.simulateMatch = function (...a) { window.__SIM1335++; return SM.apply(this, a); }; }, 1); }, { s: SAVE, r: rosso });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 });
  await page.evaluate(() => [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click());
  await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.goTab, null, { timeout: 90000 });
  await page.waitForFunction(() => window.__CPM_RECUPERO103, null, { timeout: 60000 }).catch(() => {}); await sleep(6000);
  const r = await page.evaluate(() => { let p = null; try { p = JSON.parse(localStorage.getItem("cpm-v3")); p = (p && p.player) || p; } catch (e) {}
    const cal = p && (p.calendar || []).filter(m => m && !m.type && m.matchday >= 19 && m.matchday <= 25).map(m => [m.matchday, m.result ? m.result.homeScore + '-' + m.result.awayScore : null]);
    const cl = p && (p.standings || []).map(x => [x.id || x.n, x.played, x.pts != null ? x.pts : x.points]).sort((a, b) => String(a[0]) < String(b[0]) ? -1 : 1);
    return { sim: window.__SIM1335, rec: window.__CPM_RECUPERO103 || null, impronta: JSON.stringify({ cal, cl }) }; });
  await ctx.close(); return r;
}
const V = await braccio(ROSSO), R = await braccio(true);
await b.close(); srv.close();
const uguale = V.impronta === R.impronta && V.impronta.includes('"cal":[[');
const n = V.rec ? V.rec.n : 0;
const ok = n === 7 && V.sim === 7 && R.sim >= 14 && uguale;
console.log(`recupero-1335${ROSSO ? ' [braccio rosso]' : ''}: giornate recuperate ${n} · partite simulate verde ${V.sim} (devono essere 7) · rosso ${R.sim} (almeno 14) · calendario e classifica uguali ${uguale}`);
console.log(ok ? '✅ VERDE' : '❌ ROSSO'); process.exit(ok ? 0 : 1);
