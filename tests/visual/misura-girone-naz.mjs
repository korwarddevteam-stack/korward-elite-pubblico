/* Sonda: carriera vera, settimana per settimana, girone di qualificazione Europeo/Mondiale (cammino440) e fase finale.
   Stampa la classifica dopo ogni giornata (partite giocate per squadra) e se la card esce in Home. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SEASON = +(process.env.S || 0), CAPS = +(process.env.CAPS ?? 6), WEEKS = +(process.env.W || 80);
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
await page.addInitScript(([S, CAPS]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1;
  localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sonda Girone', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: S || 3, week: 1, age: 24, ovr: 80, tutorialDone: true, nationalCaps: CAPS,
    club: { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' },
    stats: { 'velocità': 80, tecnica: 80, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 79, dribbling: 80, posizionamento: 80 },
    form: 70, morale: 72, fatigue: 10, contract: { duration: 4, wage: 9000, expiresAtSeason: 9 } } })); }, [SEASON, CAPS]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, { timeout: 90000 });
await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, { timeout: 30000 }); await sleep(1200);
if (!SEASON) console.log('stagioni', JSON.stringify(await page.evaluate(() => [1,2,3,4,5,6,7,8].map(s => [s, torneo440(s, 'Italia')]))));
let last = '';
for (let i = 0; i < WEEKS; i++) {
  const r = await page.evaluate(() => { const C = window.__CPM_CAREER; const res = C.step(); C.dismiss(); return res + ':' + C.screen(); });
  if (String(r).startsWith('seasonEnd')) { await page.evaluate(() => window.__CPM_CAREER.startNewSeason()); await sleep(900); await page.evaluate(() => window.__CPM_CAREER.dismiss()); }
  if (r && String(r).startsWith('blocked:')) await page.evaluate(() => window.__CPM_CAREER.clearTournaments && 0);
  await sleep(250);
  const o = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const c = p.cammino440;
    const card = !!document.querySelector('[data-cpm="cammino-440"]');
    const t = c ? classifica440(c).map(x => `${x.n.slice(0, 3)} G${x.g} ${x.pt}pt ${x.gf}-${x.gs}`).join(' | ') : '-';
    const em = p.euroMondiale; const gt = em && em.phase === 'group' || (em && (em.groupMatches || []).length) ? natGroupTable(p.nation, em.groupOpponents, em.groupMatches, (em.type || 'Euro') + '|' + (em.season || 1)).map(x => `${x.name.slice(0, 3)} G${x.w + x.d + x.l} ${x.pts}pt ${x.gf}-${x.ga}`).join(' | ') : '';
    return { k: `S${p.season}W${p.week}`, card, t, em: em ? `${em.type} ${em.phase}` : '', gt }; });
  const key = o.t + o.card + o.gt + o.em;
  if (process.env.TUTTO || key !== last) { console.log(r, o.k, o.card ? '[HOME]' : '      ', o.t, o.em ? ' · ' + o.em : '', o.gt ? ' · FINALE: ' + o.gt : ''); last = key; }
}
console.log("turni", JSON.stringify(await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return (p.cammino440||{}).turni; })));
console.log('errori', errors.length ? errors.join(' | ') : 0);
await browser.close(); srv.close();
