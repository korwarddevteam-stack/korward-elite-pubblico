#!/usr/bin/env node
/* [giro 1510 · PO-1732] GUARDIANO testi-1510 — il «record di gol con il <club>» (memoria record_club, mostrata nello studio
   dell'avversario prima della gara contro quel club) conta solo i gol segnati con quella maglia. Nella stagione del trasferimento
   a gennaio prima contava anche quelli col club lasciato (p.goals e' la stagione intera, giro 7.293).
   Statico: la memoria ex_club scritta al trasferimento porta gPrima1510; la chiusura di stagione usa golColClub1510.
   Pagina: 14 gol in stagione, 9 col club lasciato → 5; senza trasferimento → 14; salvataggio vecchio senza dato → 0 (nessun record).
   Rosso window.__CPM_NO_G1510: 14 anche dopo il trasferimento. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const SRC = fs.readFileSync(new URL('../../src/18-career-app.jsx', import.meta.url), 'utf8');
const statico = /type:"ex_club",[^}]*gPrima1510:p\.goals/.test(SRC) && /const _gc1510=golColClub1510\(p\)/.test(SRC);
const CLUB = { id: 'bol', n: 'FC Felsineo', a: 'FEL', p: 74, c: '#dc2626', c2: '#1d4ed8', nat: '🇮🇹', lg: 'Lega A' };
const save = { phase: 'career', player: { name: 'Collaudo Record', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 30, age: 23, ovr: 80,
  tutorialDone: true, club: CLUB, coachTrust: 70, stats: { 'velocità': 80, tecnica: 80, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 78, dribbling: 80, posizionamento: 80 },
  form: 70, morale: 72, fatigue: 10, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, matches: 25, totalMatches: 25, goals: 12, totalGoals: 12, assists: 4,
  matchHistory: [], bankBalance: 50000, sessionsThisWeek: 3, yellAccum: 0, seasonCards: { y: 0, r: 0 }, popularity: 50, value: 12, history: [] } };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function braccio(rosso) {
  const page = await browser.newPage(); await installCdnRoutes(page); const err = [];
  page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1510 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(800);
  await page.waitForFunction(() => typeof golColClub1510 === 'function' && typeof generateLocalScoutReport === 'function', null, { timeout: 60000 });
  const r = await page.evaluate(() => {
    const ex = { type: 'ex_club', clubId: 'vec', club: 'FC Vecchio', season: 4, lg: 'Lega A' };
    const base = { season: 4, goals: 14 };
    const dopo = golColClub1510({ ...base, worldMemory: [{ ...ex, gPrima1510: 9 }] });
    const senza = golColClub1510({ ...base, worldMemory: [{ ...ex, season: 3, gPrima1510: 9 }] });
    const vecchio = golColClub1510({ ...base, worldMemory: [ex] });
    const opp = { id: 'nuo', n: 'FC Nuovo', a: 'NUO', p: 70, c: '#111', c2: '#eee', lg: 'Lega A' };
    let nota = ''; try { const rep = generateLocalScoutReport(opp, {}, [], { worldMemory: [{ type: 'record_club', stat: 'gol_stagione', value: dopo, club: 'FC Nuovo', clubId: 'nuo', season: 4 }] }); nota = JSON.stringify(rep).match(/Hai segnato il record[^"]*/)?.[0] || ''; } catch (e) { nota = 'errore ' + e.message; }
    return { dopo, senza, vecchio, nota };
  });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const fv = statico && V.r.dopo === 5 && V.r.senza === 14 && V.r.vecchio === 0 && /\(5 in S\.4\)/.test(V.r.nota) && !V.err.length;
const fr = R.r.dopo === 14;
console.log('  statico:', statico);
console.log('  verde:', fv, JSON.stringify(V.r), V.err.join(' | '));
console.log('  rosso __CPM_NO_G1510:', fr, JSON.stringify(R.r));
const ok = fv && fr;
console.log(ok ? '✅ testi-1510 VERDE (e il rosso vede)' : '❌ testi-1510 ROSSO'); process.exit(ok ? 0 : 1);
