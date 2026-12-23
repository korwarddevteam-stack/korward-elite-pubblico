#!/usr/bin/env node
/* [giro 1481 · PO-1710/1711] GUARDIANO testi-1481 — l'infortunio lungo raccontato per quello che e' (sonda misura-racconti-1480 INFORT).
   A · riabilitazione (rehab1481, src/03): distorsione di 14 settimane → alla 14ª mancante la diagnosi con «14 settimane», a 10 «mancano 10
       settimane», a 3 «il peggio è alle spalle» (prima: «Inizia il protocollo RICE… Tre settimane e sei a posto» all'undicesima di stop e
       «Ancora qualche giorno di stop» all'inizio). Infortunio breve (3 settimane): il testo di prima, invariato.
   B · Coppa delle Nazioni d'estate (natTournamentPatch vero): eroe infortunato alla W.38 → nessuna convocazione, una riga nel registro
       (prima: 3 gare simulate coi suoi gol e la zona mista «Oggi l'assist l'hai fatto tu»). Sano: convocato come prima.
   Verde: tutto giusto. Rosso window.__CPM_NO_G1481: A e B tornano sbagliati. Esce 0 solo se il verde e' giusto E il rosso vede. */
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
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1481 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && typeof window.rehab1481 === 'function', null, { timeout: 60000 }); await sleep(500);
  const r = await page.evaluate(() => {
    const t = (ty, w, o) => window.rehab1481(ty, w, o).txt;
    const A = { d14: t('distorsione', 14, 14), d10: t('distorsione', 10, 14), d3: t('distorsione', 3, 14), corta: t('distorsione', 3, 3), fb5: t('ignoto', 5, 8) };
    const C = window.__CPM_CAREER; const base = C.snapshot();
    let sn = 0; for (let s = 1; s <= 10 && !sn; s++) if (C.natTorneo706(s, 'Italia') === 'Coppa delle Nazioni') sn = s;
    const mk = inj => ({ ...base, season: sn, week: 38, nation: 'Italia', nationalCaps: 6, proStatus: 'pro', contractExpired: false, addioNaz441: false, worldMemory: [], nationsCupQueue: null, euroMondiale: null, nc1481: null,
      ...(inj ? { injured: true, injuryWeeks: 3, originalInjuryWeeks: 12, injuryType: 'distorsione' } : { injured: false, injuryWeeks: 0 }) });
    const pi = C.natTournamentPatch(mk(true)), ps = C.natTournamentPatch(mk(false));
    return { A, sn, infQ: !!(pi && pi.patch && pi.patch.nationsCupQueue), infLog: pi && pi.patch && pi.patch.log ? pi.patch.log[0] : null, sanoQ: !!(ps && ps.patch && ps.patch.nationsCupQueue) };
  });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const CORTA = /Inizia il protocollo RICE/;
const fa = x => /14 settimane/.test(x.A.d14) && /mancano 10 settimane/i.test(x.A.d10) && /peggio è alle spalle/.test(x.A.d3) && !CORTA.test(x.A.d3) && CORTA.test(x.A.corta) && /mancano 5 settimane/i.test(x.A.fb5);
const fb = x => x.sn > 0 && !x.infQ && /infortunato/.test(x.infLog || '') && x.sanoQ;
console.log('  verde: A', fa(V.r), '· B', fb(V.r), '· errori', V.err.length, '· stagione della Coppa delle Nazioni', V.r.sn);
for (const k in V.r.A) console.log('    ' + k + ':', V.r.A[k].slice(0, 130));
console.log('    infortunato: convocato', V.r.infQ, '·', V.r.infLog, '· sano: convocato', V.r.sanoQ);
console.log('  rosso __CPM_NO_G1481: A', fa(R.r), '· B', fb(R.r), '· d3', R.r.A.d3.slice(0, 80), '· infortunato convocato', R.r.infQ);
const ok = fa(V.r) && fb(V.r) && !V.err.length && !fa(R.r) && !fb(R.r);
console.log(ok ? '✅ testi-1481 VERDE (e il rosso vede le due famiglie)' : '❌ testi-1481 ROSSO'); process.exit(ok ? 0 : 1);
