#!/usr/bin/env node
/* [giro 1487] GUARDIANO testi-1487 — «Il Volto della Lega» e «La Campagna Mondiale» solo a chi ha i numeri da stella (sonda
   misura-racconti-1480, carriera E: Lega B, 16° posto, 1 gol, «La Lega ti sceglie come immagine ufficiale della stagione»).
   trigger veri di CAREER_MOMENTS, fase «stella» (popolarita' 90, 25 anni, titolare), stagione 4:
   verde: migliore stagione 12 gol → nessuno dei due; 15 gol in una stagione chiusa → entrambi; 16 nella stagione in corso → entrambi.
   Rosso window.__CPM_NO_G1487: entrambi anche a 12 gol. */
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
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1487 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  await page.waitForFunction(() => typeof CAREER_MOMENTS !== 'undefined' && typeof stellaVera1487 === 'function', null, { timeout: 60000 });
  const r = await page.evaluate(() => {
    const ids = ['cm_stella_volto_lega', 'cm_stella_brand_globale'], M = ids.map(id => CAREER_MOMENTS.find(x => x.id === id));
    const base = { proStatus: 'pro', nation: 'Italia', age: 25, popularity: 90, squadRole: 'titolare', coachTrust: 70, season: 4, week: 7, goals: 1,
      club: { id: 'cre', n: 'FC Cremona', lg: 'Lega B' } };
    const t = p => M.map(m => !!m.trigger(p));
    return { poco: t({ ...base, history: [{ goals: 10 }, { goals: 12 }, { goals: 11 }] }), chiusa: t({ ...base, history: [{ goals: 15 }, { goals: 9 }] }),
      corso: t({ ...base, goals: 16, history: [{ goals: 9 }] }), fase: typeof careerPhase === 'function' ? careerPhase(base) : null };
  });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const tutti = (a, v) => a.every(x => x === v);
const fv = V.r.fase === 'stella' && tutti(V.r.poco, false) && tutti(V.r.chiusa, true) && tutti(V.r.corso, true) && !V.err.length;
const fr = tutti(R.r.poco, true);
console.log('  verde:', fv, JSON.stringify(V.r), V.err.join(' | '));
console.log('  rosso __CPM_NO_G1487:', fr, JSON.stringify(R.r));
const ok = fv && fr;
console.log(ok ? '✅ testi-1487 VERDE (e il rosso vede)' : '❌ testi-1487 ROSSO'); process.exit(ok ? 0 : 1);
