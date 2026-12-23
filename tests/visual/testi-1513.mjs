#!/usr/bin/env node
/* [giro 1513 · PO-1735] GUARDIANO testi-1513 — il tasto di gioco della Home per una gara della Nazionale dice la competizione vera.
   Sonda misura-racconti-1480 (stagione 3, settimana 9): la card diceva «PROSSIMA · QUALIFICAZIONI MONDIALE · GIORNATA 1 DI 8» e il tasto
   sotto «Nazionale · Amichevole internazionale». Pagina: gara di qualificazione (q440) in calendario alla settimana corrente → il tasto dice
   «Qualif. Mondiale»; un'amichevole vera resta «Amichevole internazionale». Rosso window.__CPM_NO_G1513: «Amichevole» sempre. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CLUB = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#dc2626', c2: '#1d4ed8', nat: '🇮🇹', lg: 'Lega A' };
const save = { phase: 'career', player: { name: 'Collaudo Nazionale', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 30, age: 23, ovr: 80,
  tutorialDone: true, club: CLUB, coachTrust: 70, stats: { 'velocità': 80, tecnica: 80, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 78, dribbling: 80, posizionamento: 80 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, matches: 25, totalMatches: 25, goals: 12, totalGoals: 12, assists: 4,
  matchHistory: [], bankBalance: 50000, sessionsThisWeek: 3, yellAccum: 0, seasonCards: { y: 0, r: 0 }, popularity: 50, value: 12, history: [] } };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso, q) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1513 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(800);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  await page.evaluate((q) => { const C = window.__CPM_CAREER; const p = C.snapshot(); const w = p.week || 30;
    const m = { type: 'national', week: w, played: false, opponentName: 'Francia', opponentId: 'nat_fra', isHome: true, matchday: 99 };
    if (q) Object.assign(m, { q440: true, competition: 'Qualificazioni Mondiale · giornata 1 di 8' });
    C.patch({ weekLived: true, nationalCaps: 5, calendar: [...(p.calendar || []).filter(x => x.week !== w), m] }); C.dismiss && C.dismiss(); }, q);
  await sleep(1500);
  const t = await page.evaluate(() => document.body.innerText);
  if (process.env.CPM_FOTO1513 && q && !rosso) { const el = page.getByText(/Qualif\. Mondiale/).first(); try { await el.scrollIntoViewIfNeeded(); await sleep(300); const b = await el.boundingBox(); await page.screenshot({ path: process.env.CPM_FOTO1513, clip: { x: 0, y: Math.max(0, b.y - 120), width: 412, height: 260 } }); } catch (e) {} }
  await page.close(); return { q: /Qualif\. Mondiale/.test(t), a: /Nazionale · Amichevole internazionale/.test(t), err };
}
const V = await braccio(false, true), A = await braccio(false, false), R = await braccio(true, true);
await browser.close(); srv.close();
const fv = V.q && !V.a && !V.err.length && A.a && !A.q;
const fr = R.a && !R.q;
console.log('  verde qualificazione:', JSON.stringify(V), ' amichevole vera:', JSON.stringify(A));
console.log('  rosso __CPM_NO_G1513:', fr, JSON.stringify(R));
const ok = fv && fr;
console.log(ok ? '✅ testi-1513 VERDE (e il rosso vede)' : '❌ testi-1513 ROSSO'); process.exit(ok ? 0 : 1);
