#!/usr/bin/env node
/* [giro 2081 / PO-2308, misura del thread degli schermi] GUARDIANO — COL TELEFONO GIRATO IL TABELLONE DEI RIGORI NON COPRE LA PORTA.
   Finale di coppa ai rigori (via di rigori-2008), in orizzontale 740x360 e 915x412 e in verticale 360x740.
   verde: in orizzontale il tabellone copre al massimo il 25% della tela 3D (a 740x360 la tela e' alta 259 px: titolo + pallini + stato sono 63 px), i pallini e lo stato restano dentro lo schermo; in verticale il
          risultato grande della serie c'e' ancora. rosso (FL=__CPM_NO_G2081): a 740x360 copre piu' del 35% (misurato prima: 48%). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G2081');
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
  await pg.addInitScript(([sv, r, g]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G2081 = 1; localStorage.setItem('cpm-v3', JSON.stringify(sv)); if (g) localStorage.setItem('cpm-testo-grande', '30'); }, [sv, ROSSO, GRANDE]);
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
      const tr = t.getBoundingClientRect(); const cv = [...document.querySelectorAll('canvas')].map(c => c.getBoundingClientRect()).sort((a, b) => b.width * b.height - a.width * a.height)[0];
      const ix = cv ? Math.max(0, Math.min(tr.right, cv.right) - Math.max(tr.left, cv.left)) * Math.max(0, Math.min(tr.bottom, cv.bottom) - Math.max(tr.top, cv.top)) : 0;
      const pal = t.querySelector('[data-cpm="pallini1374"]').getBoundingClientRect(); const ris = t.querySelector('[data-cpm="rigori2081-ris"]');
      return { W, H: window.innerHeight, quota: cv ? +(ix / (cv.width * cv.height)).toFixed(3) : null, tela: cv ? Math.round(cv.width) + 'x' + Math.round(cv.height) : '', palDentro: pal.left >= -0.5 && pal.right <= W + 0.5 && pal.bottom <= window.innerHeight, ris: !!(ris && ris.getBoundingClientRect().height > 0) };}).catch(() => null); if (!R) await sleep(700); }
  await sleep(600); fs.writeFileSync(`out/rigori-2081-${TAG.replace(/\s/g, '')}-${ROSSO ? 'rosso' : 'verde'}.png`, await pg.screenshot());
  console.log(`[${ROSSO ? 'rosso' : 'verde'} ${TAG}] ${JSON.stringify(R)} · errori ${errs.length}`);
  const oriz = W > H; if (!R) { esiti.push(null); } else if (ROSSO) esiti.push(oriz ? (W === 740 ? R.quota > 0.35 : true) : true);
  else esiti.push(oriz ? (R.quota != null && R.quota <= 0.25 && R.palDentro && errs.length === 0) : (R.ris && errs.length === 0));
  await ctx.close();
}
try { for (const c of [[740, 360, '740x360', false, false], [915, 412, '915x412', true, false], [360, 740, '360 verticale', false, false]]) await caso(c); } finally { await b.close(); srv.close(); }
if (esiti.some(x => x === null)) { console.log('NON GIUDICATO: la serie dei rigori non e\' partita'); process.exit(1); }
const ok = esiti.every(Boolean);
console.log(ROSSO ? (ok ? 'rosso visto: in orizzontale il tabellone copre la scena' : 'ROSSO NON VISTO') : (ok ? 'VERDE: in orizzontale una riga sola sopra la scena, in verticale il risultato grande' : 'ROSSO: il tabellone copre la scena col telefono girato'));
process.exit(ok ? 0 : 1);
