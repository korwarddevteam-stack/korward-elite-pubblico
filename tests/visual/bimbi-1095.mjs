#!/usr/bin/env node
/* [giro 1095 · PO-1325, Antonio 20/12 «Le scene con i bambini devono essere credibili!»] SONDA FOTOGRAFICA dei bambini negli impegni
   (reparto pediatrico e scuola calcio), corpi accesi, telefono 412x915. Per ogni scena: la foto della scena a meta' carrellata e il primo
   piano di ogni corpo (camera davanti alla testa, testimone __CPM_IMP863._teste1095). Nessun giudizio: le foto vanno in out/bimbi-1095/.
   Uso: node bimbi-1095.mjs [suffisso] · CPM_SOLO=ospedale,scuola · CPM_W=window-json (es. '{"__CPM_NO_G1095":true}') */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const SUF = process.argv[2] || 'ora', OUT = 'out/bimbi-1095'; fs.mkdirSync(OUT, { recursive: true });
const CASI = [['wi_ospedale', 'ospedale'], ['wi_giovani_accademia', 'scuola']].filter(c => !process.env.CPM_SOLO || process.env.CPM_SOLO.split(',').includes(c[1]));
const SAVE = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 9,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 55, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } } };
const W = Object.assign({ __CPM_GLB: true, __CPM_IMPEGNI863: 1, __CPM_G1234W: 1, __CPM_TIENI1095: 1 }, process.env.CPM_W ? JSON.parse(process.env.CPM_W) : {});
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
await Promise.all(CASI.map(async ([id, tipo]) => {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 2, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: SAVE, w: W });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
  await page.evaluate(i => window.__CPM_CAREER.apriImpulso(i), id); await sleep(1500);
  await page.evaluate(() => { const c = [...document.querySelectorAll('button')].find(x => x.offsetParent && /Firmo|Ci vado con|Vado —|Lo pago io/.test(x.textContent || '')); if (c) c.click(); });
  await page.waitForFunction(() => window.__CPM_IMP863 && window.__CPM_IMP863.pronta, null, { timeout: 90000 });
  await page.waitForFunction(() => { const s = window.__CPM_IMP863; return s && s.pulito1234 && s.pulito1234.length >= 2; }, null, { timeout: 30000 }).catch(() => {});
  await page.evaluate(() => { const s = window.__CPM_IMP863; s.t0 = performance.now() - 4500; });/* fase fissa: meta' carrellata */
  await sleep(1500);
  await page.screenshot({ path: `${OUT}/${tipo}-scena-${SUF}.jpg`, quality: 85, type: 'jpeg' });
  await page.evaluate(() => { window.__CPM_IMP863.t0 = performance.now() - 9500; });/* fine carrellata */
  await sleep(1500);
  await page.screenshot({ path: `${OUT}/${tipo}-fine-${SUF}.jpg`, quality: 85, type: 'jpeg' });
  console.log(tipo, 'cam1095', JSON.stringify(await page.evaluate(() => window.__CPM_IMP863.cam1095)));
  const T = await page.evaluate(() => window.__CPM_IMP863._teste1095 ? window.__CPM_IMP863._teste1095() : []);
  let k = 0;
  for (const t of T) {
    const f = [Math.sin(t.ry), Math.cos(t.ry)], d = t.bimbo ? 0.62 : 0.8, c = [t.p[0], t.p[1] + (t.bimbo ? 0.05 : 0.07), t.p[2]];
    await page.evaluate(q => { window.__CPM_CAM1234 = q; }, { p: [c[0] + f[0] * d, c[1] + 0.02, c[2] + f[1] * d], g: c });
    await sleep(1200);
    await page.screenshot({ path: `${OUT}/${tipo}-viso${k}-${t.bimbo ? 'bimbo' : 'eroe'}-${SUF}.jpg`, quality: 85, type: 'jpeg', clip: { x: 56, y: 230, width: 300, height: 400 } });
    k++;
  }
  await page.evaluate(() => { window.__CPM_CAM1234 = null; });
  console.log(tipo, JSON.stringify({ teste: T, prop: await page.evaluate(() => window.__CPM_IMP863.prop1234), errori: err }));
  await ctx.close();
}));
await b.close(); srv.close();
