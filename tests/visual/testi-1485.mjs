#!/usr/bin/env node
/* [giro 1485 · PO-1715] GUARDIANO testi-1485 — «La Telefonata del CT» («Non sei nella lista per il prossimo torneo») solo a chi e'
   davvero fuori dalla lista (sonda misura-racconti-1480, carriera C stagione 3: telefonata alla 3ª settimana, qualificazione giocata alla 9ª).
   trigger vero di CAREER_MOMENTS: Italia (soglia OVR 78) con 6 presenze, nessuna convocazione in calendario.
   verde: OVR 84 → niente telefonata; OVR 74 → telefonata. Rosso window.__CPM_NO_G1485: telefonata anche a OVR 84. */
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
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1485 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  await page.waitForFunction(() => typeof CAREER_MOMENTS !== 'undefined' && typeof fuoriCT1485 === 'function', null, { timeout: 60000 });
  const r = await page.evaluate(() => {
    const m = CAREER_MOMENTS.find(x => x.id === 'cm_nazionale_escluso');
    const base = { proStatus: 'pro', nation: 'Italia', nationalCaps: 6, season: 3, week: 4, calendar: [], euroMondiale: null };
    return { alto: !!m.trigger({ ...base, ovr: 84 }), basso: !!m.trigger({ ...base, ovr: 74 }), spagna: !!m.trigger({ ...base, nation: 'Spagna', ovr: 80 }) };
  });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const fv = !V.r.alto && V.r.basso && V.r.spagna && !V.err.length;
const fr = R.r.alto;
console.log('  verde:', fv, JSON.stringify(V.r), V.err.join(' | '));
console.log('  rosso __CPM_NO_G1485:', fr, JSON.stringify(R.r));
const ok = fv && fr;
console.log(ok ? '✅ testi-1485 VERDE (e il rosso vede)' : '❌ testi-1485 ROSSO'); process.exit(ok ? 0 : 1);
