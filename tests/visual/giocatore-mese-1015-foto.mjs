#!/usr/bin/env node
// [giro 1015 · PO-1204] SONDA FOTO (non guardiano): salvataggio a W6 con 4 gol nelle ultime 6; un passo di settimana chiude il mese e compare la card del Giocatore del mese. Foto a 412x915 in $CPM_OUT (default /mnt/project-files/giri/giro1015). CPM_NO_G1015=1: niente avviso.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = process.env.CPM_OUT || '/mnt/project-files/giri/giro1015'; const rosso = process.env.CPM_NO_G1015 === '1';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const AP = { campDone: true, presidentModalSeason: 99, jerseyNumSeason: 99, drawSeen: 99, mercatoSeen: 99, presentSeason: 99 };
const url = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
const p0 = await browser.newPage(); await installCdnRoutes(p0); await p0.goto(url, { waitUntil: 'load', timeout: 60000 });
await p0.waitForFunction(() => typeof CLUBS !== 'undefined' && typeof generateTeamRoster !== 'undefined', null, { timeout: 30000 });
const info = await p0.evaluate(() => { const c = CLUBS.filter(x => x && x.id && !x.isU18)[3]; const r = generateTeamRoster(c, 2);
  return { club: { id: c.id, n: c.n, a: c.a, p: c.p, c: c.c, c2: c.c2, nat: c.nat, lg: c.lg }, a: r[3].name, b: r[5].name, ra: r[3].pos || 'CEN', rb: r[5].pos || 'ATT' }; });
await p0.close();
const s = 78;
const mh = Array.from({ length: 6 }, (_, i) => ({ season: 2, week: i + 1, opponent: 'X', goals: i < 4 ? 1 : 0, assists: 0, rating: 7.6, won: true }));
const pl = { name: 'Foto Novantacinque', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 6, weekLived: false, age: 24, ovr: s, tutorialDone: true, position: 'ATT',
  club: info.club, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 78, morale: 70, fatigue: 10, coachTrust: 70, teamChemistry: 60, popularity: 40, contract: { duration: 30, wage: 9000, expiresAtSeason: 40 }, matchHistory: mh, matches: 6, goals: 4, assists: 0,
  history: [], worldMemory: [], rival: null, totalMatches: 120, totalGoals: 20, log: [], diary: [], ...AP };
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
await page.addInitScript(([pl, rosso]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (rosso) window.__CPM_NO_G1015 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [pl, rosso]);
await page.goto(url, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(900);
await page.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ momentsFired: (typeof CAREER_MOMENTS !== 'undefined' ? CAREER_MOMENTS : []).map(m => m && m.id).filter(Boolean) }); C.goTab('dashboard'); });
let w = 6;
for (let i = 0; i < 6; i++) { const r = await page.evaluate(() => { const C = window.__CPM_CAREER; const x = C.step(); return [x, C.snapshot().week]; }); w = r[1]; await sleep(1600); const c = await page.evaluate(() => !!document.querySelector('[data-cpm="giocatore-mese1015"]')); if (c) break; if (w >= 8) break; await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
await sleep(1200);
const dopo = await page.evaluate(() => { const q = window.__CPM_CAREER.snapshot(); return { w: q.week, voti: q.giocatoreMese1015 || null, premi: (q.mvpMonthAwards || []).length, pop: q.popularity, card: !!document.querySelector('[data-cpm="giocatore-mese1015"]') }; });
console.log(JSON.stringify({ rosso, dopo }));
await page.screenshot({ path: `${OUT}/giocatore-mese-${rosso ? 'rosso' : 'verde'}-412.png` });
await browser.close(); srv.close(); process.exit(0);
