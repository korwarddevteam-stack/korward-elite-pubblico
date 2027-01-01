/* sonda foto per «Vai al prossimo momento» a 8 settimane (grafica del filo): Home, conferma, riepilogo a 360 e 412 px. Uscita in CPM_OUT. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = process.env.CPM_OUT || 'out/foto-8sett';
import fs from 'fs'; fs.mkdirSync(OUT, { recursive: true });
const save = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 10, weekLived: false, age: 24, ovr: 66, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 45, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'mid8', n: 'Riviera Calcio', a: 'RIV', p: 62, c: '#1d4ed8', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
for (const W of [360, 412]) {
  const ctx = await b.newContext({ viewport: { width: W, height: 800 }, deviceScaleFactor: 2, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage();
  await page.addInitScript(o => { if (!sessionStorage.getItem('gsp')) { localStorage.setItem('cpm-v3', JSON.stringify(o)); sessionStorage.setItem('gsp', '1'); } localStorage.setItem('cpm-intro-seen', '1'); window.__CPM_GLB = false; window.__CPM_AUTOGRAFI883 = 1; window.__CPM_G8SETT = 1; window.__CPM_G2794 = 1; window.__CPM_G2760 = 1; }, save);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
  await page.evaluate(() => window.__CPM_CAREER.dismiss && window.__CPM_CAREER.dismiss()); await sleep(1500);
  await page.screenshot({ path: `${OUT}/${W}-1-home.png` });
  const f = await page.$('[data-cpm="freccia2794"]') || await page.$('[data-cpm="salta163-tasto"]');
  console.log(W, 'freccia', f ? (await f.innerText()).replace(/\s+/g, ' ') : 'assente');
  if (f) { await f.click(); await sleep(1200); await page.screenshot({ path: `${OUT}/${W}-2-conferma.png` });
    const v = await page.$('[data-cpm="salta163-vai"]'); console.log(W, 'vai', v ? (await v.innerText()).replace(/\s+/g, ' ') : 'assente');
    const pr = await page.evaluate(() => ((document.querySelector('[data-cpm="salta163-prossima"]') || {}).innerText || '').trim()); console.log(W, 'prossima', pr);
    if (v) { await v.click(); for (let i = 0; i < 600; i++) { const n = await page.evaluate(() => (window.__CPM_SALTA153 || []).length); if (n) break;
        if (i % 20 === 19) { const t = await page.evaluate(() => { const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent && !b.disabled && !b.closest('[data-cpm="barra2794"]') && !b.closest('nav'));
          const r = bs.filter(b => { const z = b.getBoundingClientRect(); return z.width > 200 && !/rimanda|ferma|annulla|chiudi|opzioni/i.test(b.innerText); }); const x = r[0]; if (x) { x.click(); return x.innerText.slice(0, 40); } return null; }); if (t) console.log(W, 'tocco', t); }
        await sleep(150); }
      await sleep(1500); const st = await page.evaluate(() => (window.__CPM_SALTA153 || []).slice(-1)[0]); console.log(W, 'fermata', JSON.stringify(st));
      await page.screenshot({ path: `${OUT}/${W}-3-riepilogo.png` }); } }
  await ctx.close(); }
await b.close(); srv.close();
