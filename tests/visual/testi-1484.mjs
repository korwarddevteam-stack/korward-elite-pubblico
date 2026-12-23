#!/usr/bin/env node
/* [giro 1484 · PO-1714] GUARDIANO testi-1484 — il riquadro Seguaci del Profilo non ripete la stessa riga (sonda misura-racconti-1480:
   a fine stagione «Se ne parla: la tua popolarita' sale» tre-cinque volte di fila, stessa settimana, le partite spinte fuori).
   allinea853 vero, quattro rialzi di popolarita' nella stessa settimana dopo una partita: verde una riga «Se ne parla» coi seguaci
   sommati (stesso totale del rosso) e la partita ancora nelle ultime tre; rosso window.__CPM_NO_G1484: quattro righe uguali. */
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
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1484 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && typeof allinea853 === 'function' && typeof unisci1484 === 'function', null, { timeout: 60000 }); await sleep(500);
  const r = await page.evaluate(() => {
    const base = window.__CPM_CAREER.snapshot();
    let p = { ...base, season: 2, week: 38, popularity: 60, social: null, matchHistory: [] };
    p = allinea853(p);
    p = { ...p, matchHistory: [{ week: 38, opponent: 'FC Salento', won: true, goals: 2, assists: 0, rating: 7.8 }] }; p = allinea853(p);
    for (const pop of [64, 69, 73, 78]) { p = { ...p, week: 39, popularity: pop }; p = allinea853(p); }
    const ult = (p.social && p.social.ult) || [];
    return { ult: ult.map(u => `${u.wk}:${u.t}:${u.d}`), n: p.social && p.social.n };
  });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const pop = x => x.r.ult.filter(u => /Se ne parla/.test(u)).length;
const partita = x => x.r.ult.slice(0, 3).some(u => /Vittoria con FC Salento/.test(u));
const fv = pop(V) === 1 && partita(V) && V.r.n === R.r.n && !V.err.length;
const fr = pop(R) >= 3 && !partita(R);
console.log('  verde:', fv, '·', V.r.ult.join(' | '), '· seguaci', V.r.n);
console.log('  rosso __CPM_NO_G1484:', fr, '·', R.r.ult.join(' | '), '· seguaci', R.r.n);
const ok = fv && fr;
console.log(ok ? '✅ testi-1484 VERDE (e il rosso vede)' : '❌ testi-1484 ROSSO'); process.exit(ok ? 0 : 1);
