#!/usr/bin/env node
/* [giro 1483 · PO-1713] GUARDIANO testi-1483 — «La corsa al capocannoniere» ha UN rivale per tutta la serie (sonda misura-racconti-1480,
   tre carriere da quattro stagioni: «accanto a Marko Novak (13)» alla 18ª e «Tomas Costa è a 20» alla 28ª, ogni stagione) e parte solo
   se la corsa c'e' («Sei nella corsa» con 8 gol contro 23).
   A · rivale1483 dalla 18ª alla 39ª: stesso nome in ogni settimana, in quattro stagioni, ed e' il primo dei marcatori della W.38.
   B · serial1483 (serialView vero): con 8 gol alla 32ª (rivale oltre 20) la serie del capocannoniere non parte; a 2 gol dal rivale si.
   Rosso window.__CPM_NO_G1483: il primo della settimana (nomi diversi) e la serie che parte anche a 15 gol di distanza. */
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
  await page.addInitScript(({ s, r }) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1483 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s)); }, { s: save, r: rosso });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1000);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && typeof window.rivale1483 === 'function' && !!window.__CPM_CAREER.serial1483, null, { timeout: 60000 }); await sleep(500);
  const r = await page.evaluate(() => {
    const C = window.__CPM_CAREER; const base = C.snapshot(); const A = [];
    for (let s = 1; s <= 4; s++) { const nomi = new Set(); let fin = null;
      for (const w of [18, 22, 26, 28, 32, 36, 39]) nomi.add(window.rivale1483({ ...base, season: s, week: w, matchHistory: [], goals: 10 }).n);
      fin = (generateLeagueScorers({ ...base, season: s, week: 38, matchHistory: [], goals: 0 }, { week: 38, all: true }) || []).filter(x => !x.isPlayer)[0];
      A.push({ s, nomi: [...nomi], fin: fin && fin.name }); }
    const mk = (w, g) => ({ ...base, season: 2, week: w, goals: g, matchHistory: [], serial: null, serialSeenSeason: 0, serialDone: {} });
    const B = { lontano: [], vicino: [] };
    for (let w = 24; w <= 32; w++) { const v = C.serial1483(mk(w, 8)); B.lontano.push({ w, rv: window.rivale1483(mk(w, 8)).g, k: v && v.k }); }
    for (let w = 18; w <= 32; w++) { const rv = window.rivale1483(mk(w, 8)).g; const g = Math.max(8, rv - 2); const v = C.serial1483(mk(w, g)); B.vicino.push({ w, rv, g, k: v && v.k }); }
    return { A, B };
  });
  await page.close(); return { r, err };
}
const V = await braccio(false), R = await braccio(true);
await browser.close(); srv.close();
const fa = x => x.A.every(a => a.nomi.length === 1 && a.nomi[0] === a.fin);
const lontaniVeri = x => x.B.lontano.filter(b => b.rv - 8 > 5);
const fb = x => lontaniVeri(x).length > 0 && lontaniVeri(x).every(b => b.k !== 'bomber') && x.B.vicino.some(b => b.k === 'bomber');
console.log('  verde: A', fa(V.r), '· B', fb(V.r), '· errori', V.err.length);
for (const a of V.r.A) console.log('    S.' + a.s + ' rivale', a.nomi.join(' / '), '· primo alla W.38', a.fin);
console.log('    8 gol lontani:', V.r.B.lontano.map(b => `W${b.w}:${b.rv}→${b.k || '-'}`).join(' '));
console.log('    vicini:', V.r.B.vicino.map(b => `W${b.w}:${b.g}/${b.rv}→${b.k || '-'}`).join(' '));
console.log('  rosso __CPM_NO_G1483: A', fa(R.r), '· B', fb(R.r), '·', R.r.A.map(a => a.nomi.join('/')).join(' | '), '· lontani', R.r.B.lontano.map(b => b.k || '-').join(' '));
const ok = fa(V.r) && fb(V.r) && !V.err.length && !fa(R.r) && !fb(R.r);
console.log(ok ? '✅ testi-1483 VERDE (e il rosso vede)' : '❌ testi-1483 ROSSO'); process.exit(ok ? 0 : 1);
