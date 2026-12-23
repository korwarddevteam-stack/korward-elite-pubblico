#!/usr/bin/env node
/* [giro 1488] GUARDIANO testi-1488 — «Quella Notte» (l'ex club in TV) non racconta un trionfo mai avvenuto (sonda misura-racconti-1480,
   carriere con trasferimento all'estero: «Rimarrà nella storia: "Guardasti il trionfo dell'ex club senza rimpianti."» senza nessun titolo
   dell'ex club). Momento vero di CAREER_MOMENTS: verde nessuna scelta ne' ricordo con trionfo/vince/titolo/felice per loro; rosso
   window.__CPM_NO_G1488: le parole di prima.
   B · «è arrivata la notizia del tuo primo trofeo» (VITA_EVENTS vero, carriera H: trofeo a fine stagione 1, festa alla 20ª della 2):
   verde si' nella stagione del trofeo e alla 5ª della successiva, no alla 20ª della successiva e due stagioni dopo; rosso: si' sempre. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CLUB = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#dc2626', c2: '#1d4ed8', nat: '🇮🇹', lg: 'Lega A' };
const save = { phase: 'career', player: { name: 'Collaudo Infortunio', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 30, age: 23, ovr: 80,
  tutorialDone: true, club: CLUB, coachTrust: 70, stats: { 'velocità': 80, tecnica: 80, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 78, dribbling: 80, posizionamento: 80 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, matches: 25, totalMatches: 25, goals: 12, totalGoals: 12, assists: 4,
  matchHistory: [], bankBalance: 50000, sessionsThisWeek: 3, yellAccum: 0, seasonCards: { y: 0, r: 0 }, popularity: 50, value: 12, nationalCaps: 6, history: [] } };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1488 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  await page.waitForFunction(() => typeof CAREER_MOMENTS !== 'undefined' && true, null, { timeout: 60000 });
  const r = await page.evaluate(() => {
    const m = CAREER_MOMENTS.find(x => x.id === 'cm_ex_club_finale');
    const v = VITA_EVENTS.find(x => x.id === 'vita_paese_festa_titolo');
    const tr = [{ season: 1, club: 'Italia', league: 'Coppa delle Nazioni', isNational: true }];
    const c = (s, w) => !!v.cond({ season: s, week: w, trophies: tr });
    return { testi: [m.txt, ...m.choices.flatMap(c => [c.txt, c.mem])], festa: [c(1, 39), c(2, 5), c(2, 20), c(3, 10)] };
  });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const RX = /trionf|vince|vinto|titolo|felice per loro/i;
const fv = V.r.testi.length === 5 && !V.r.testi.some(t => RX.test(t)) && JSON.stringify(V.r.festa) === '[true,true,false,false]' && !V.err.length;
const fr = R.r.testi.some(t => RX.test(t)) && JSON.stringify(R.r.festa) === '[true,true,true,true]';
console.log('  verde:', fv, V.r.testi.slice(1).join(' | '), '· festa', JSON.stringify(V.r.festa), V.err.join(' | '));
console.log('  rosso __CPM_NO_G1488:', fr, R.r.testi.slice(1).join(' | '), '· festa', JSON.stringify(R.r.festa));
const ok = fv && fr;
console.log(ok ? '✅ testi-1488 VERDE (e il rosso vede)' : '❌ testi-1488 ROSSO'); process.exit(ok ? 0 : 1);
