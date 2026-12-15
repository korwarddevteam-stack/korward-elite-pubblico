#!/usr/bin/env node
/* Sonda (non guardiano): fotografa l'eroe nelle scene «fuori dal campo» (impegni 863) a 390x844 e DSF 2, intera e ritagliata sul corpo.
   CPM_SOLO=spot,beneficenza,ospedale,scuola · CPM_W='{"__CPM_NO_...":true}' flag extra · CPM_TAG=prima|dopo (nome dei file) · CPM_ATTESA ms dopo «pronta». */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const CASI = [['wi_sponsor_pers', 'spot'], ['wi_beneficenza', 'beneficenza'], ['wi_ospedale', 'ospedale'], ['wi_giovani_accademia', 'scuola']]
  .filter(c => !process.env.CPM_SOLO || process.env.CPM_SOLO.split(',').includes(c[1]));
const TAG = process.env.CPM_TAG || 'prova', WX = process.env.CPM_W ? JSON.parse(process.env.CPM_W) : {}, ATT = +(process.env.CPM_ATTESA || 3500);
const SAVE = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 9,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 55, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: JSON.parse(process.env.CPM_CLUB || '{"id":"juve","n":"Torino Athletic","a":"TAT","p":95,"c":"#f5f5f5","c2":"#0f0f0f","nat":"🇮🇹","lg":"Lega A"}'),
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } } };
fs.mkdirSync('out/vestito-eroe', { recursive: true });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
for (const [id, tipo] of CASI) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: SAVE, w: { __CPM_GLB: true, __CPM_IMPEGNI863: 1, ...WX } });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
  await page.evaluate(i => window.__CPM_CAREER.apriImpulso(i), id); await sleep(800);
  await page.evaluate(() => { const c = [...document.querySelectorAll('button')].find(x => x.offsetParent && /Firmo|Ci vado con|Vado —|Lo pago io/.test(x.textContent || '')); if (c) c.click(); });
  await page.waitForFunction(() => window.__CPM_IMP863 && window.__CPM_IMP863.pronta, null, { timeout: 60000 }).catch(() => {});
  await sleep(ATT);
  const info = await page.evaluate(() => { const s = window.__CPM_IMP863; return s ? { abito: s.abito || null, vestito: s.vestito || null } : null; });
  await page.screenshot({ path: `out/vestito-eroe/${tipo}-${TAG}.png` });
  await page.screenshot({ path: `out/vestito-eroe/${tipo}-${TAG}-corpo.png`, clip: { x: 95, y: 230, width: 200, height: 400 } });
  console.log(tipo, JSON.stringify(info), err.length ? 'ERRORI ' + err.join(' | ') : '');
  await ctx.close();
}
await b.close(); srv.close();
