#!/usr/bin/env node
/* [rigori dischetto, correzione dal PC di Antonio] Serie vera di Coppa 412x915 (__CPM_SO_FORCE), testimone __CPM_SO_BD (pallone DISEGNATO).
   VERDE: nei fotogrammi fermi (0,30<=u<0,55) il pallone sta sul dischetto disegnato (x 37,6 +-0,3) e l'eroe e' in campo solo
   sul rigore che la serie gli assegna, su >=3 rigori. ROSSO __CPM_NO_GRIG: pallone a 35 (fuori dal dischetto). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
const mkSave = (patch) => ({ phase: 'career', player: { name: 'Rigori Probe', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 12, weekLived: true, age: 24, ovr: 80, tutorialDone: true, campDone: true, jerseyNumSeason: 4, presidentModalSeason: 4, seasonPledge: { season: 4, tone: 'equilibrato' }, drawSeen: 4, coachPactSeason: 4, bondEv: { s: 4, w: 11 }, sponsorDecl: { tier: 'tecnico', season: 4 }, matches: 8, goals: 5,
  cup: { active: true, round: 2, eliminated: false, champion: false, results: [{ round: 1, name: 'Sedicesimi', opponent: 'FC Rovigo', homeScore: 2, awayScore: 0, won: true }] },
  calendar: [{ matchday: 992, week: 12, opponentId: 'inter', opponentName: 'FC Internazionale', isHome: true, played: false, result: null, type: 'cup', competition: 'Coppa Nazionale', cupRound: 2, cupRoundName: 'Ottavi' }],
  club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 55, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega B' },
  stats: { 'velocità': 80, tecnica: 79, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 79, dribbling: 81, posizionamento: 80 },
  form: 70, fatigue: 10, morale: 68, contract: { duration: 3, wage: 12000, expiresAtSeason: 7 }, ...patch } });
async function braccio(rosso) {
  const pg = await browser.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(pg);
  await pg.addInitScript(([sv, r]) => { window.__CPM_GLB = true; window.__CPM_SO_FERMO = 1; if (r) window.__CPM_NO_GRIG = 1; localStorage.setItem('cpm-v3', JSON.stringify(sv)); }, [mkSave({}), rosso]);
  await pg.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  try { await pg.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await pg.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 });
  for (let a = 0; a < 16; a++) { if (await pg.evaluate(() => typeof window.__CPM_PHASE === 'function')) break;
    await pg.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); if (C.playMatch() === true) return; C.step(); }); await sleep(1500); }
  await pg.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 8080, policy: 'seeded', tickMs: 300 }));
  await pg.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 60000 }).catch(() => {});
  await pg.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false));
  await pg.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
  await pg.evaluate(() => window.__CPM_SO_FORCE && window.__CPM_SO_FORCE());
  /* [giro 1238 PO-1465] SI ATTENDE L'EVENTO, NON 14 s DI PARETE: sul runner (piu lento) in 14 s la serie arrivava a 2 rigori su 3 («verde fallito» del treno
     22/12; col Chromium del runner anche in locale: rigori 2). Si aspetta che almeno 3 rigori diversi abbiano un fotogramma fermo, tetto 100 s; scaduto il tetto
     il giudizio resta quello di sempre (rigori < 3 = rosso: non si abbassa la soglia). */
  { const t0 = Date.now(); while (Date.now() - t0 < 100000) { const n = await pg.evaluate(() => new Set((window.__CPM_SO_BD || []).filter(w => w.u >= 0.30 && w.u < 0.55).map(w => w.key)).size).catch(() => 0); if (n >= 3) break; await sleep(1000); } await sleep(500); }
  const W = await pg.evaluate(() => (window.__CPM_SO_BD || []).filter(w => w.u >= 0.30 && w.u < 0.55));
  await pg.close();
  const keys = [...new Set(W.map(w => w.key))];
  const fuori = W.filter(w => Math.abs(w.bx - 37.6) > 0.3).length, eroeSbagliato = W.filter(w => w.hero !== w.hk).length;
  return { fermi: W.length, rigori: keys.length, fuoriDischetto: fuori, eroeSbagliato };
}
const v = await braccio(false); console.log('VERDE', JSON.stringify(v));
const r = await braccio(true); console.log('ROSSO', JSON.stringify(r));
await browser.close(); srv.close();
const okV = v.fermi >= 3 && v.rigori >= 3 && v.fuoriDischetto === 0 && v.eroeSbagliato === 0;
const okR = r.fermi >= 3 && r.fuoriDischetto > 0;
console.log(okV ? '✅ rigori-dischetto: pallone sul dischetto, eroe solo sul suo rigore' : '❌ rigori-dischetto verde fallito');
console.log(okR ? '✅ il rosso __CPM_NO_GRIG riproduce il difetto' : '❌ il rosso non si distingue');
process.exit(okV && okR ? 0 : 1);
