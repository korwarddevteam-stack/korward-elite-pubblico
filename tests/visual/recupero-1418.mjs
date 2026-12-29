/* [giro 1418 · PO-1645] Guardiano «il recupero delle giornate si fa a pezzi: pagina viva, salvataggio identico».
   Salvataggio S.12 (fixtures/save-190-s12-ovr93.json): 7 giornate di campionato da recuperare all'apertura. Due pagine nuove, CPU x4:
   verde (gioco com'e') e rosso (__CPM_NO_G1418: tutte le partite nello stesso compito, come al giro 1335).
   Si conta quante partite simulate col motore stanno nello STESSO compito del filo principale (contatore azzerato da un setTimeout
   armato alla prima partita di ogni compito) e si legge il salvataggio scritto.
   Verde se: verde al massimo 1 partita per compito e fra 7 e 14 in tutto (se lo stato cambia a meta' il calcolo si scarta e riparte: misurato 8), rosso >= 4 in un compito, e calendario + classifica salvati
   IDENTICI nei due bracci. [giro 3621] Terzo braccio (__CPM_NO_G3621): la partita stessa va a fette. Verde = nessuna partita intera in un colpo e almeno 7 trovate pronte;
   terzo braccio = almeno 7 intere; stessa impronta. La cattura dell'ingresso (_catt1520) non e' una partita e non si conta.
   CPM_ROSSO1418=1: il braccio verde gira col rosso acceso e il guardiano deve uscire rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SAVE = fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url), 'utf8');
const ROSSO = !!process.env.CPM_ROSSO1418;
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso, r3621) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(({ s, r, f }) => { localStorage.setItem('cpm-v3', s); if (r) window.__CPM_NO_G1418 = 1; if (f) window.__CPM_NO_G3621 = 1; window.__SIM1418 = { n: 0, max: 0, lt: [] }; let inTask = 0;
    try { new PerformanceObserver(l => { for (const e of l.getEntries()) window.__SIM1418.lt.push(Math.round(e.duration)); }).observe({ type: 'longtask' }); } catch (_e) {}
    const iv = setInterval(() => { if (typeof simulateMatch !== 'function') return; clearInterval(iv); const SM = simulateMatch; window.simulateMatch = function (...a) {
      if (typeof _catt1520 !== 'undefined' && _catt1520) return SM.apply(this, a); const S = window.__SIM1418; S.n++; if (!inTask) setTimeout(() => { inTask = 0; }, 0); inTask++; S.max = Math.max(S.max, inTask); return SM.apply(this, a); }; }, 1); }, { s: SAVE, r: rosso, f: r3621 });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => [...document.querySelectorAll('button')].some(x => /Continua/i.test(x.textContent || '')), null, { timeout: 90000 });
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await page.evaluate(() => { window.__SIM1418.lt = []; [...document.querySelectorAll('button')].find(x => /Continua/i.test(x.textContent || '')).click(); });
  await page.waitForFunction(() => window.__CPM_CAREER && window.__CPM_CAREER.goTab, null, { timeout: 120000 });
  await page.waitForFunction(() => window.__CPM_RECUPERO103, null, { timeout: 90000 }).catch(() => {}); await sleep(6000);
  const r = await page.evaluate(() => { let p = null; try { p = JSON.parse(localStorage.getItem("cpm-v3")); p = (p && p.player) || p; } catch (e) {}
    const cal = p && (p.calendar || []).filter(m => m && !m.type && m.matchday >= 19 && m.matchday <= 25).map(m => [m.matchday, m.result ? m.result.homeScore + '-' + m.result.awayScore : null]);
    const cl = p && (p.standings || []).map(x => [x.id || x.n, x.played, x.pts != null ? x.pts : x.points]).sort((a, b) => String(a[0]) < String(b[0]) ? -1 : 1);
    const S = window.__SIM1418; return { intere: window.__CPM_I1520 || 0, pronte: window.__CPM_P1520 || 0, sim: S.n, max: S.max, lt: S.lt.slice().sort((a, b) => b - a).slice(0, 4), rec: window.__CPM_RECUPERO103 || null, impronta: JSON.stringify({ cal, cl }) }; });
  await ctx.close(); return r;
}
const V = await braccio(ROSSO, false), R = await braccio(true, false), F = await braccio(false, true);
await b.close(); srv.close();
const uguale = V.impronta === R.impronta && V.impronta === F.impronta && V.impronta.includes('"cal":[[') && !V.impronta.includes(',null]');
const ok = V.sim >= 7 && V.sim <= 14 && V.max <= 1 && R.max >= 4 && uguale && V.rec && V.rec.n === 7 && V.intere === 0 && V.pronte >= 7 && F.intere >= 7;
console.log(`verde: ${V.sim} partite, al massimo ${V.max} per compito, compiti lunghi ${V.lt.join('/')} ms · rosso: ${R.sim} partite, ${R.max} per compito, compiti lunghi ${R.lt.join('/')} ms · calendario e classifica uguali ${uguale}`);
console.log(`partite intere in un colpo: verde ${V.intere} (pronte ${V.pronte}) · senza il 3621 ${F.intere}, compiti lunghi ${F.lt.join('/')} ms`);
console.log(`recupero-1418${ROSSO ? ' [braccio rosso]' : ''}: ${ok ? '✅ VERDE' : '❌ ROSSO'}`); process.exit(ok ? 0 : 1);
