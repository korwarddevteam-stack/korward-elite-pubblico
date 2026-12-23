#!/usr/bin/env node
/* [giro 1504 · PO-1744] GUARDIANO stagione-1504 — due scelte di Antonio del 23/12.
   A MORALE (15:44 «Recupero solo fino a 55»): l'allenamento automatico con tre sessioni di recupero (fatica oltre 72) rialza il
     morale solo fino a 55. Si chiama la funzione vera della settimana (weeklyGrowthFields, src/18) da tre morali di partenza:
     30 deve salire (recupero vivo), 50 non deve passare 58, 80 non deve salire. Rosso __CPM_NO_G1504: +6 a sessione, 80 sale a 95+.
   B TITOLO DEI PREMI (15:45 «Non col solo Giovane dell'Anno»): la schermata vera dei premi (SeasonAwardsScreen) con il solo premio
     Giovane dell'Anno mostra «Stagione da promessa» e non «Stagione straordinaria»; col Giovane piu' un altro premio individuale
     (MVP) o con la Squadra dell'anno resta «Stagione straordinaria». Rosso __CPM_NO_G1504B: «Stagione straordinaria» col solo Giovane.
   Foto a 412 px in docs/sviluppo/giro1504/ (fuori dal commit: la foto prima/dopo e' premi-prima-dopo-412.jpg). «Non giudicato» (pagina in errore, funzione assente) = rosso.
   Uso: cd tests/visual && node stagione-1504.mjs */
import fs from 'node:fs'; import path from 'node:path';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep, ROOT } = await import('./lib/harness.mjs');
const CLUB = { id: 'cre', n: 'FC Cremona', a: 'CRE', p: 60, c: '#c8102e', c2: '#ffffff', nat: '🇮🇹', lg: 'Lega B' };
const P = { name: 'Dario Ferrante', nation: 'Italia', avatarId: 3, proStatus: 'pro', proSeason: 1, season: 2, week: 38, age: 20, ovr: 70, tutorialDone: true,
  club: CLUB, goals: 8, assists: 3, matches: 30, form: 65, morale: 50, fatigue: 10, popularity: 40, coachTrust: 60,
  stats: { 'velocità': 70, tecnica: 69, fisico: 68, 'mentalità': 70, tiro: 72, passaggio: 69, dribbling: 71, posizionamento: 70 },
  contract: { duration: 3, wage: 20000, expiresAtSeason: 4 }, matchHistory: [] };
const FOTO = path.join(ROOT, 'docs/sviluppo/giro1504'); fs.mkdirSync(FOTO, { recursive: true });
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  const page = await ctx.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; window.__CPM_FIS_APERTE = true; if (r) { window.__CPM_NO_G1504 = 1; window.__CPM_NO_G1504B = 1; }
    localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: P, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => typeof SeasonAwardsScreen === 'function' && typeof generateSeasonAwards === 'function', null, { timeout: 90000 });
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  /* A — morale */
  const mor = await page.evaluate(() => { const C = window.__CPM_CAREER, out = {};
    for (const m0 of [30, 50, 80]) { const p = { ...C.snapshot(), morale: m0, fatigue: 90, sessionsThisWeek: 0 };
      const g = C.weeklyGrowthFields(p, { stats: p.stats, morale: m0, fatigue: 90, form: p.form, matchHistory: [] }); out[m0] = typeof g === 'string' ? g : g.morale; }
    return out; });
  /* B — titolo dei premi */
  const casi = { solo: { young: true }, conMvp: { young: true, mvp: true }, conXI: { young: true, xi: true } };
  const tit = {};
  for (const [k, c] of Object.entries(casi)) {
    tit[k] = await page.evaluate(async ({ B, c, k, foto }) => {
      const st = initStandings([B.club, { id: 'ank', n: 'FC Ankara', p: 60 }]); const aw = generateSeasonAwards(B, st);
      const top3 = [0, 1, 2].map(i => ({ name: ['Leo Marra', 'Ivo Barbieri', 'Remo Fontana'][i], goals: 20 - i * 3, assists: 4, club: 'FC Ankara', ovr: 80 - i }));
      const io = { name: B.name, goals: 8, assists: 3, club: B.club.n, ovr: 70, isPlayer: true };
      const no = (x) => ({ ...(x || {}), top3, playerWins: false, playerPos: 6 });
      const awards = { ...aw, leagueTopScorer: no(aw.leagueTopScorer), scarpaOro: no(aw.scarpaOro), palloneOro: no(aw.palloneOro),
        leagueMvp: c.mvp ? { ...(aw.leagueMvp || {}), top3: [io, ...top3.slice(0, 2)], playerWins: true, playerPos: 1, winner: io } : no(aw.leagueMvp),
        leagueYoung: { ...(aw.leagueYoung || {}), isYoungEligible: true, playerWins: !!c.young, winner: io, top3: [io, ...top3.slice(0, 2)] },
        leagueTeamOfYear: c.xi ? (aw.leagueTeamOfYear || { players: [io] }) : null };
      const d = document.createElement('div'); d.id = 'p1504'; d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0d0f14;overflow:auto'; document.body.appendChild(d);
      const r = ReactDOM.createRoot(d); r.render(React.createElement(SeasonAwardsScreen, { awards, player: B, season: B.season, club: B.club, onContinue() {} }));
      await new Promise(x => setTimeout(x, 1500));
      try { [...d.querySelectorAll('button')].find(b => /Salta il gal/i.test(b.textContent))?.click(); } catch (e) {}
      await new Promise(x => setTimeout(x, 800));
      const h = d.querySelector('h1'); const testa = h ? h.parentElement.textContent : '';
      window.__p1504 = { r, d }; return { straord: /STAGIONE STRAORDINARIA/i.test(testa), promessa: /Stagione da promessa/i.test(testa), testa: testa.slice(0, 120) };
    }, { B: P, c, k });
    if (k === 'solo') await page.screenshot({ path: path.join(FOTO, `premi-solo-giovane-412-${rosso ? 'rosso' : 'verde'}.png`) });
    await page.evaluate(() => { try { window.__p1504.r.unmount(); window.__p1504.d.remove(); } catch (e) {} });
  }
  await ctx.close();
  return { mor, tit, err };
}
const vede = (x) => JSON.stringify(x);
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const giudicato = (b) => !b.err.length && [30, 50, 80].every(m => typeof b.mor[m] === 'number');
const okV = giudicato(V) && V.mor[30] > 34 && V.mor[50] <= 58 && V.mor[80] <= 80
  && V.tit.solo.promessa && !V.tit.solo.straord && V.tit.conMvp.straord && V.tit.conXI.straord;
const okR = giudicato(R) && R.mor[80] >= 90 && R.tit.solo.straord && !R.tit.solo.promessa;
console.log('verde', vede({ mor: V.mor, tit: Object.fromEntries(Object.entries(V.tit).map(([k, t]) => [k, t.promessa ? 'promessa' : t.straord ? 'straordinaria' : '-'])), err: V.err }));
console.log('rosso', vede({ mor: R.mor, tit: Object.fromEntries(Object.entries(R.tit).map(([k, t]) => [k, t.promessa ? 'promessa' : t.straord ? 'straordinaria' : '-'])), err: R.err }));
console.log(`braccio verde ${okV ? 'VERDE' : 'ROSSO'} · braccio rosso ${okR ? 'ritrova i difetti' : 'NON li ritrova'}`);
console.log(okV && okR ? 'stagione-1504 VERDE' : 'stagione-1504 ROSSO');
process.exit(okV && okR ? 0 : 1);
