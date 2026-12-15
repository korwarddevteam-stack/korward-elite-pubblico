#!/usr/bin/env node
// [giro 985 · PO-1098] SONDA FOTO (non guardiano): salvataggio a W21 con lo scontro dello spogliatoio chiuso e il perdente in rosa; un passo di
// settimana porta a W22 e l'avviso deve comparire. Foto a 412x915 in $CPM_OUT (default /mnt/project-files/giri/giro985). CPM_NO_G985=1: niente avviso.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = process.env.CPM_OUT || '/mnt/project-files/giri/giro985'; const rosso = process.env.CPM_NO_G985 === '1';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const AP = { campDone: true, presidentModalSeason: 99, jerseyNumSeason: 99, drawSeen: 99, mercatoSeen: 99, presentSeason: 99 };
const url = `http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
const p0 = await browser.newPage(); await installCdnRoutes(p0); await p0.goto(url, { waitUntil: 'load', timeout: 60000 });
await p0.waitForFunction(() => typeof CLUBS !== 'undefined' && typeof generateTeamRoster !== 'undefined', null, { timeout: 30000 });
const info = await p0.evaluate(() => { const c = CLUBS.filter(x => x && x.id && !x.isU18)[3]; const r = generateTeamRoster(c, 2);
  return { club: { id: c.id, n: c.n, a: c.a, p: c.p, c: c.c, c2: c.c2, nat: c.nat, lg: c.lg }, a: r[3].name, b: r[5].name, ra: r[3].pos || 'CEN', rb: r[5].pos || 'ATT' }; });
await p0.close();
const s = 78;
const pl = { name: 'Foto Novantacinque', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 21, weekLived: false, age: 24, ovr: s, tutorialDone: true, position: 'CEN',
  club: info.club, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 70, morale: 70, fatigue: 10, coachTrust: 70, teamChemistry: 60, popularity: 40, contract: { duration: 30, wage: 9000, expiresAtSeason: 40 }, matchHistory: [], matches: 0, goals: 0, assists: 0,
  history: [], worldMemory: [], rival: null, totalMatches: 120, totalGoals: 20, log: [], diary: [], ...AP,
  sagas: { spogliatoio: { s: 2, st: 3, w: 10, ch: ['a', 'x', 'parlo'], done: true, d: { a: info.a, b: info.b, ra: info.ra, rb: info.rb, ya: 4, yb: 4, tema: 'rigori', cl: info.club.id } } } };
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
await page.addInitScript(([pl, rosso]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (rosso) window.__CPM_NO_G985 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [pl, rosso]);
await page.goto(url, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER && !!window.__CPM_SENATORE878, null, { timeout: 25000 }); await sleep(900);
await page.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ momentsFired: (typeof CAREER_MOMENTS !== 'undefined' ? CAREER_MOMENTS : []).map(m => m && m.id).filter(Boolean) }); C.goTab('dashboard'); });
const prima = await page.evaluate(() => ({ w: window.__CPM_CAREER.snapshot().week, dati: !!window.__CPM_SENATORE878.dati(window.__CPM_CAREER.snapshot()) }));
for (let i = 0; i < 8; i++) { const r = await page.evaluate(() => { const C = window.__CPM_CAREER; const x = C.step(); C.dismiss(); return [x, C.snapshot().week]; }); if (r[1] >= 22) break; if (/^blocked/.test(r[0])) await page.evaluate(() => window.__CPM_CAREER.clearTournaments()); await sleep(300); }
for (let i = 0; i < 4; i++) { await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(700); }
for (let i = 0; i < 60 && !rosso; i++) { if (await page.evaluate(() => /ha chiesto la cessione/.test(document.body.innerText))) break; await sleep(250); }
const dopo = await page.evaluate(() => { const q = window.__CPM_CAREER.snapshot(); return { w: q.week, avviso: window.__CPM_SENATORE878.avviso(q), coda: (window.__CPM_NOTIFQ223 || []).filter(m => /cessione/.test(m)).length, mostrato: (window.__CPM_TOAST223 || []).filter(m => /cessione/.test(m)).length, testo: ((document.body.innerText.match(/.{0,40}ha chiesto la cessione.{0,60}/g)) || [null])[0] }; });
console.log(JSON.stringify({ rosso, prima, dopo }));
await page.screenshot({ path: `${OUT}/avviso-${rosso ? 'rosso' : 'verde'}-412.png` });
await browser.close(); srv.close(); process.exit(0);
