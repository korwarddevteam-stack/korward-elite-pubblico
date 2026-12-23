#!/usr/bin/env node
/* [giro 1374 · PO-1601] GUARDIANO «nella serie di rigori le file di pallini stanno intere nello schermo».
   Misura 1374: finale di coppa finita ai rigori (salvataggio di sonda-214, __CPM_SO_FORCE), telefono 360x740 col testo +30%: la riga
   «SLR ✗●●●●●● NRZ ✗●●●●●●» era larga piu' dello schermo, la sigla di casa diventava «LR» e gli ultimi pallini ospiti sparivano.
   Quattro casi (360 grande in casa e in trasferta, 412 grande, 360 normale): durante tutta la serie ogni fila (sigla + pallini) deve
   stare fra 0 e la larghezza dello schermo. Rosso (--rosso, __CPM_NO_G1374): deve cadere. Uso: node rigori-1374.mjs [--rosso] */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const CASI = [[360, 740, '360g casa', false, true], [360, 740, '360g trasferta', true, true], [412, 915, '412g casa', false, true], [360, 740, '360n casa', false, false]];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function caso([W, H, TAG, TRASF, GRANDE]) {
  const sv={ phase: 'career', player: { name: 'Lotteria Probe', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 12, weekLived: true, age: 24, ovr: 80, tutorialDone: true, campDone: true, jerseyNumSeason: 4, presidentModalSeason: 4, seasonPledge: { season: 4, tone: 'equilibrato' },
      cup: { active: true, round: 4, eliminated: false, champion: false, results: [{ round: 1, name: 'Sedicesimi', opponent: 'FC Rovigo', homeScore: 2, awayScore: 0, won: true }] },
      calendar: [{ matchday: 992, week: 12, opponentId: 'inter', opponentName: 'FC Internazionale', isHome: !TRASF, played: false, result: null, type: 'cup', competition: 'Coppa Nazionale', cupRound: 4, cupRoundName: 'Finale' }],
      club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 55, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega B' },
      stats: { 'velocità': 80, tecnica: 79, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 79, dribbling: 81, posizionamento: 80 },
      form: 70, fatigue: 10, morale: 68, contract: { duration: 3, wage: 12000, expiresAtSeason: 7 } } };
  
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.addInitScript(([sv, r, g]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1374 = 1; localStorage.setItem('cpm-v3', JSON.stringify(sv)); if (g) localStorage.setItem('cpm-testo-grande', '30'); }, [sv, ROSSO, GRANDE]);
  await pg.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  try { await pg.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await pg.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 });
  for (let a = 0; a < 16; a++) { if (await pg.evaluate(() => typeof window.__CPM_PHASE === 'function')) break; await pg.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); if (C.playMatch() === true) return; C.step(); }); await sleep(1500); }
  await pg.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 8080, policy: 'seeded', tickMs: 300 }));
  await pg.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 60000 }).catch(() => {});
  await pg.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false));
  await pg.evaluate(() => window.__CPM_SO_FORCE && window.__CPM_SO_FORCE());
  await pg.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'shootout', null, { timeout: 20000 }).catch(() => {});
  let campioni = 0, fuori = 0, ese = ''; const t0 = Date.now();
  while (Date.now() - t0 < 120000) {
    const r = await pg.evaluate(() => { if (!(window.__CPM_PHASE && window.__CPM_PHASE() === 'shootout')) return null; const c = document.querySelector('[data-cpm="pallini1374"]') || [...document.querySelectorAll('[data-cpm="tabellone214"] > div')].find(d => d.children.length === 2 && d.querySelectorAll('span').length > 6);
      if (!c) return { nessuno: true }; const w = document.documentElement.clientWidth; const bad = [];
      for (const g of c.children) { for (const e of g.children) { const q = e.getBoundingClientRect(); if (q.left < -0.5 || q.right > w + 0.5) bad.push((g.children[0].textContent || '') + ' ' + Math.round(q.left) + '..' + Math.round(q.right)); } }
      return { bad }; }).catch(() => null);
    if (!r) break; if (!r.nessuno) { campioni++; if (r.bad.length) { fuori++; ese = ese || r.bad[0]; } }
    await sleep(900);
  }
  await ctx.close();
  console.log(`${TAG}: ${campioni} campioni della serie · file fuori schermo in ${fuori}${ese ? ' (es. ' + ese + ' su ' + W + ')' : ''}${errs.length ? ' · errori ' + errs[0].slice(0, 90) : ''}`);
  return { ok: campioni >= 5 && !fuori && !errs.length, cade: fuori > 0 };
}
const esiti = await Promise.all(CASI.map(caso)); await b.close(); srv.close();
if (ROSSO) { const c = esiti.some(e => e.cade); console.log(c ? 'ROSSO: CADE (come deve)' : 'ROSSO: PASSA — il guardiano non vede il difetto'); process.exit(c ? 0 : 1); }
const n = esiti.filter(e => e.ok).length; console.log(n === CASI.length ? `VERDE: PASSA (${n}/${CASI.length})` : `VERDE: CADE (${n}/${CASI.length})`); process.exit(n === CASI.length ? 0 : 1);
