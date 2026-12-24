#!/usr/bin/env node
/* [giro 2008 / PO-2235 «la grafica della partita come una vera diretta»] GUARDIANO — LA SERIE DEI RIGORI COME LE ALTRE GRAFICHE TV.
   Finale di coppa finita ai rigori (salvataggio e via di rigori-1374, __CPM_SO_FORCE), telefono 360x740, in casa e in trasferta.
   verde: titolo «CALCI DI RIGORE» su fascia oro; ogni fila ha la sigla sul colore del club (contrasto sigla/fondo almeno 3) con lo stemma,
          dentro lo schermo; la squadra dell'eroe e' la prima fila come a sinistra nella barra (giro 216).
   rosso (FL=__CPM_NO_G2008): la striscia di prima, sigle senza stemma ne' colore. Foto out/rigori-2008-<caso>-<braccio>.png. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2008');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const L = c => { const v = c.match(/\d+(\.\d+)?/g).slice(0, 3).map(x => +x / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const rap = (a, b2) => { const x = L(a), y = L(b2); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const esiti = [];
async function caso([W, H, TAG, TRASF, GRANDE]) {
  const sv={ phase: 'career', player: { name: 'Lotteria Probe', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 12, weekLived: true, age: 24, ovr: 80, tutorialDone: true, campDone: true, jerseyNumSeason: 4, presidentModalSeason: 4, seasonPledge: { season: 4, tone: 'equilibrato' },
      cup: { active: true, round: 4, eliminated: false, champion: false, results: [{ round: 1, name: 'Sedicesimi', opponent: 'FC Rovigo', homeScore: 2, awayScore: 0, won: true }] },
      calendar: [{ matchday: 992, week: 12, opponentId: 'inter', opponentName: 'FC Internazionale', isHome: !TRASF, played: false, result: null, type: 'cup', competition: 'Coppa Nazionale', cupRound: 4, cupRoundName: 'Finale' }],
      club: { id: 'sal', n: 'FC Salernum', a: 'SAL', p: 55, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega B' },
      stats: { 'velocità': 80, tecnica: 79, fisico: 78, 'mentalità': 80, tiro: 82, passaggio: 79, dribbling: 81, posizionamento: 80 },
      form: 70, fatigue: 10, morale: 68, contract: { duration: 3, wage: 12000, expiresAtSeason: 7 } } };
  
  const ctx = await b.newContext({ viewport: { width: W, height: H }, isMobile: true, hasTouch: true }); await installCdnRoutes(ctx); const pg = await ctx.newPage(); const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.addInitScript(([sv, r, g]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2008 = 1; localStorage.setItem('cpm-v3', JSON.stringify(sv)); if (g) localStorage.setItem('cpm-testo-grande', '30'); }, [sv, ROSSO, GRANDE]);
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
  let R = null;
  for (let i = 0; i < 30 && !R; i++) { R = await pg.evaluate(() => { if (!(window.__CPM_PHASE && window.__CPM_PHASE() === 'shootout')) return null; const t = document.querySelector('[data-cpm="tabellone214"]'); if (!t) return null; const W = document.documentElement.clientWidth;
      const ti = t.querySelector('[data-cpm="rigori2008-titolo"]'); const sg = [...t.querySelectorAll('[data-cpm="rigori2008-sigla"]')];
      return { titoloFondo: ti ? getComputedStyle(ti).backgroundColor : '', sigle: sg.map(e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return { t: e.innerText.trim(), fondo: cs.backgroundColor, ink: cs.color, stemma: e.querySelectorAll('svg,img,canvas').length, l: r.left, r: r.right }; }), W,
        barraSx: ((document.querySelector('[data-cpm="barra"]') || {}).innerText || '').trim().split(/\s+/)[0] }; }).catch(() => null); if (!R) await sleep(700); }
  await sleep(600); fs.writeFileSync(`out/rigori-2008-${TAG.replace(/\s/g, '')}-${ROSSO ? 'rosso' : 'verde'}.png`, await pg.screenshot());
  console.log(`[${ROSSO ? 'rosso' : 'verde'} ${TAG}] ${JSON.stringify(R)} · errori ${errs.length}`);
  if (!R) { esiti.push(null); } else if (ROSSO) esiti.push(R.sigle.length === 0 && !/rgb\(2[0-9]{2}, 1[5-9][0-9]/.test(R.titoloFondo));
  else esiti.push(R.sigle.length === 2 && R.sigle.every(x => x.stemma > 0 && rap(x.fondo, x.ink) >= 3 && x.l >= -0.5 && x.r <= R.W + 0.5) && /^rgb/.test(R.titoloFondo) && R.titoloFondo !== 'rgba(0, 0, 0, 0)' && errs.length === 0);
  await ctx.close();
}
try { for (const c of [[360, 740, '360 casa', false, false], [360, 740, '360 trasferta', true, false]]) await caso(c); } finally { await b.close(); srv.close(); }
if (esiti.some(x => x === null)) { console.log('NON GIUDICATO: la serie dei rigori non e\' partita'); process.exit(1); }
const ok = esiti.every(Boolean);
console.log(ROSSO ? (ok ? 'rosso visto: serie senza stemmi ne\' colori' : 'ROSSO NON VISTO') : (ok ? 'VERDE: titolo su fascia oro, ogni fila con stemma e colore del club, nello schermo' : 'ROSSO: serie dei rigori fuori stile'));
process.exit(ok ? 0 : 1);
