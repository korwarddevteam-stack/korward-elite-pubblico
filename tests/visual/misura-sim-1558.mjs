import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = process.env.CLUB || '{"id":"bol","n":"FC Felsineo","a":"FEL","p":74,"c":"#1e3a8a","c2":"#b91c1c","nat":"🇮🇹","lg":"Lega A"}';
const OVR = +(process.env.OVR || 74);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
await page.addInitScript(([C, O]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; const st = {}; ['velocità','tecnica','fisico','mentalità','tiro','passaggio','dribbling','posizionamento'].forEach(k => st[k] = O);
  if (!sessionStorage.getItem('s58')) { sessionStorage.setItem('s58', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Sim Pari', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 24, ovr: O, position: 'Attaccante', tutorialDone: true, popularity: 40, club: JSON.parse(C), stats: st, form: 70, morale: 70, coachTrust: 70, fatigue: 10, contract: { duration: 4, wage: 5000, expiresAtSeason: 5 } } })); } }, [CLUB, OVR]);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
for (let i = 0; i < 90; i++) { const w = await page.evaluate(() => { window.__CPM_CAREER.patch({ injured: false, injury: null, isSuspended: false }); return window.__CPM_CAREER.snapshot().week; }); if (w >= 38) break;
  await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(200); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(80); }
const r = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const mh = (p.matchHistory || []).filter(m => (m.season || 1) === 1 && (!m.context || m.context === 'career' || m.context === 'league'));
  const st = p.standings || []; const pl = st.reduce((a, t) => a + (t.played || t.p || 0), 0), dr = st.reduce((a, t) => a + (t.d || t.draws || t.drawn || 0), 0);
  return { mio: mh.length, V: mh.filter(m => m.won).length, N: mh.filter(m => m.drew).length, P: mh.filter(m => !m.won && !m.drew).length, sim: mh.filter(m => m.simulated).length, lega: { partite: pl / 2, pareggi: dr / 2 }, keys: Object.keys(st[0] || {}) }; });
console.log(JSON.stringify(r)); await b.close(); srv.close();
