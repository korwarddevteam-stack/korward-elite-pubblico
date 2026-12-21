import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const [,, out='/tmp/foto', ...ids]=process.argv;
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } });
await installCdnRoutes(page);
await page.addInitScript(() => {
  window.__CPM_GLB = false;
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: {
    name: 'Vita Reale', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 12, age: 31, ovr: 78, totalGoals: 104, trophies: [{}],
    matchHistory: [{ season: 4, week: 11, opponent: 'Real Costa', won: true, drew: false, goals: 2, homeScore: 3, awayScore: 1 }],
    teammates: [{ name: 'Marco Verdi', archetype: 'capitano' }],
    club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' },
    stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 77, tiro: 79, passaggio: 77, dribbling: 78, posizionamento: 77 },
    form: 72, morale: 70, fatigue: 10, popularity: 55, value: 12, bankBalance: 60000, contract: { duration: 3, wage: 4000, expiresAtSeason: 7, years: 3 } } }));
});
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 30000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 40000 });
await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 20000 }); await sleep(1200);
for (const id of ids) {
  const r = await page.evaluate(i => window.__CPM_CAREER.vita395(i), id); await sleep(700);
  await page.screenshot({ path: `${out}-${id}.png` }); console.log(id, r);
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);
}
await b.close(); srv.close();
