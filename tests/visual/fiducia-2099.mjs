/* [giro 2099] guardiano: la fiducia del mister sale con le risposte solo fino al tetto dei risultati (tettoFid2099/frenoFid2099, src/17).
   A  tetto: 55 senza voti; riserva con voti 6,2 e 0 gol = 55; titolare con 7,2 e 4 gol in 6 gare = 100.
   B  freno: un rialzo oltre il tetto si ferma al tetto (o al valore di prima se era gia' piu' alto); un calo passa sempre; sopra il tetto
      scende di 1 a settimana, una volta sola per settimana; la Primavera non e' toccata.
   C  pagina vera: senza voti la fiducia portata da 40 a 95 (dal banco, come una risposta) si ferma a 55.
   Rosso window.__CPM_NO_G2099: nessun freno. */
import fs from 'fs';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const fail = []; const srv = await startServer(); const port = srv.address().port; const br = await launchBrowser();
const CLUB = { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
async function braccio(rosso) {
  const page = await br.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([r, C]) => { window.__CPM_GLB = false; window.__CPM_POP224 = 1; if (r) window.__CPM_NO_G2099 = 1;
    const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 50);
    if (!sessionStorage.getItem('g2099')) { sessionStorage.setItem('g2099', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Prova Fiducia', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 22, ovr: 50, position: 'Attaccante', tutorialDone: true,
      club: C, stats: st, form: 70, morale: 60, coachTrust: 40, fatigue: 10, squadRole: 'riserva', contract: { duration: 3, wage: 5000, expiresAtSeason: 4 } } })); } }, [rosso, CLUB]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER && typeof frenoFid2099 === 'function', null, { timeout: 30000 }); await sleep(1000);
  const U = await page.evaluate(() => { const mh = (r, g) => Array.from({ length: 6 }, (_, i) => ({ rating: r, goals: i < g ? 1 : 0 }));
    const base = { proStatus: 'pro', season: 1, week: 10 };
    const T0 = tettoFid2099({ ...base, matchHistory: [] }), T1 = tettoFid2099({ ...base, matchHistory: mh(6.2, 0) }), T2 = tettoFid2099({ ...base, matchHistory: mh(7.2, 4) });
    const sale = frenoFid2099({ ...base, matchHistory: [], coachTrust: 80, fidRif2099: 50 }).coachTrust;
    const giaAlto = frenoFid2099({ ...base, matchHistory: [], coachTrust: 75, fidRif2099: 70 }).coachTrust;
    const cala = frenoFid2099({ ...base, matchHistory: [], coachTrust: 40, fidRif2099: 50 }).coachTrust;
    const s1 = frenoFid2099({ ...base, matchHistory: [], coachTrust: 70, fidRif2099: 70 }); const s2 = frenoFid2099(s1);
    const prim = frenoFid2099({ ...base, proStatus: 'u18', matchHistory: [], coachTrust: 90, fidRif2099: 40 }).coachTrust;
    return { T0, T1, T2, sale, giaAlto, cala, sett1: s1.coachTrust, stessaSett: s2.coachTrust, prim }; });
  const PRE = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return [p.coachTrust, p.fidRif2099, p.proStatus, p.popRif1511, p.week, typeof frenoFid2099(p).fidRif2099]; }); if (process.env.DBG) console.log('prima', PRE);
  await page.evaluate(() => window.__CPM_CAREER.patch({ coachTrust: 95 })); await sleep(1200);
  const P = await page.evaluate(() => window.__CPM_CAREER.snapshot().coachTrust);
  await page.close(); return { U, P };
}
const V = await braccio(false), R = await braccio(true);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const u = V.U;
if (u.T0 !== 55 || u.T1 !== 55 || u.T2 !== 100) fail.push(`A: tetti ${u.T0}/${u.T1}/${u.T2} (attesi 55/55/100)`);
if (u.sale !== 55) fail.push(`B: rialzo 50→80 senza voti deve fermarsi a 55 (${u.sale})`);
if (u.giaAlto !== 69) fail.push(`B: rialzo 70→75 gia' sopra il tetto: resta 70 e scende di 1 (${u.giaAlto})`);
if (u.cala !== 40) fail.push(`B: un calo passa sempre (${u.cala})`);
if (u.sett1 !== 69 || u.stessaSett !== 69) fail.push(`B: sopra il tetto -1 a settimana una volta sola (${u.sett1}, ${u.stessaSett})`);
if (u.prim !== 90) fail.push(`B: la Primavera non e' toccata (${u.prim})`);
if (V.P !== 55) fail.push(`C: pagina vera, fiducia a 95 senza voti deve fermarsi a 55 (${V.P})`);
if (R.P !== 95 || R.U.sale !== 80) fail.push('rosso: senza il giro 2099 la fiducia sale libera');
await br.close(); srv.close();
if (fail.length) { console.log('ROSSO\n' + fail.join('\n')); process.exit(1); } console.log('VERDE fiducia-2099');
