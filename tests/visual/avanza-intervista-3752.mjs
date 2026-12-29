#!/usr/bin/env node
/* [giro 3752 · PO-3979, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] L'INTERVISTA SUBITO DOPO «AVANZA SETTIMANA». La settimana nuova si vive da sola nello stesso
   tocco (giro 2391): la zona mista ora si monta gia' dalla settimana prima, a settimana vissuta e gara giocata. Carriera vera, processore CPU volte piu' lento.
     V · dall'intervista che compare al primo fotogramma senza velo: massimo TETTO s · e' la stessa stanza (un montaggio solo) · comincia dall'inizio · la domanda e' del sorteggiato
     N · se il sorteggio dice no, nessuna stanza e nessuna intervista
   Uso: npm run avanza-intervista-3752 · CPM_ROSSO=1 (__CPM_NO_G3752) deve bocciare «V tempo» */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TETTO = +(process.env.CPM_TETTO || 1.2);
const ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const P0 = { name: 'Giro Presidente', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 10, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista', coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 }, form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3, journalists: [] };
async function apri(week, dati, sorte) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([p, rosso]) => { window.__CPM_SORTE3524 = false; Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_UFFICIO862: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 }); if (rosso) window.__CPM_NO_G3752 = 1;
    try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    /* la scena si vede: tela grande senza velo e senza schermata d'attesa, fuori dalla preparazione (come pronta-3442) */
    window.__SI41 = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 180), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]')); return cv.length > 0 && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')); }; }, [P0, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(900);
  await page.evaluate(([week, dati, sorte]) => { window.__CPM_SORTE3524 = sorte;/* la settimana 10 e' uscita senza intervista, dalla prossima vale il caso della prova */ const C = window.__CPM_CAREER, P = C.snapshot(), cal = (P.calendar || []).map(m => ({ ...m })); for (const m of cal) if ((!m.type || m.type === 'league') && m.week <= week) { m.played = true; m.result = { won: true, drew: false, homeScore: 1, awayScore: 0 }; }
    const g = cal.filter(m => m.played).length; C.patch({ week, calendar: cal, standings: P.standings.map((r, k) => ({ ...r, played: g, pts: r.id === P.club.id ? (dati.ultimo ? 1 : 30) : 34 - k, wins: 8, draws: 2, losses: 3, gf: 20, ga: 14, gd: 6 })), ...dati.p }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); }, [week, dati, sorte]);
  await sleep(900); for (let k = 0, liberi = 0; k < 12 && liberi < 2; k++) { const c = await page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0).pop(); if (!d) return 0; const q = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (q) q.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(500); }
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return { ctx, page, err };
}
/* un evento a caso (vita, spogliatoio) prenderebbe il posto dell'intervista: per i secondi del tocco i dadi valgono 0,5 */
const avanza = async page => { await page.evaluate(() => { const r = Math.random; Math.random = () => .5; setTimeout(() => { Math.random = r; }, 4000);
  const g = () => { const D = document.querySelector('[data-cpm="intervista231"]'); if (D && !window.__C41) window.__C41 = performance.now(); if (D && window.__SI41() && (window.__CPM_ZM2048 || {}).pronta) { window.__V41 = performance.now(); window.__O41 = window.__CPM_ZM2048.t; } else requestAnimationFrame(g); }; g(); });
  await page.locator('button:visible').filter({ hasText: /Avanza (la )?Settimana/i }).first().click({ timeout: 20000 }); };
const VISSUTA = { p: { weekLived: true, lastMonthlyReview: 10 } };
async function si() {
  const { ctx, page, err } = await apri(10, VISSUTA, true);
  if (ROSSO) await sleep(15000); else await page.waitForFunction(() => { const W = (window.__CPM_W3441 || {}).zona; return W && W.pronta; }, null, { timeout: 60000, polling: 200 }).catch(() => {});
  const w0 = await page.evaluate(() => ((window.__CPM_W3441 || {}).zona || {}).t0 || 0);
  await avanza(page); await page.waitForFunction(() => window.__V41, null, { timeout: 45000, polling: 100 }).catch(() => {});
  const R = await page.evaluate(() => { const W = (window.__CPM_W3441 || {}).zona || null, S = window.__CPM_ZM2048 || {}, D = document.querySelector('[data-cpm="intervista231"]'); return { s: window.__V41 ? (window.__V41 - window.__C41) / 1000 : 99, t: window.__O41, W, week: window.__CPM_CAREER.snapshot().week, corpi: S.corpi, errore: S.errore, testo: D ? D.innerText.replace(/\s+/g, ' ').slice(0, 160) : '' }; });
  console.log('  dati V', JSON.stringify(R));
  ok('V tempo', R.s <= TETTO, `dall'intervista che compare alla zona mista ${R.s.toFixed(2)} s (tetto ${TETTO})`);
  ok('V stanza', R.week === 11 && R.corpi === 2 && !R.errore && /domanda di \S/i.test(R.testo), JSON.stringify([R.week, R.corpi, R.errore, R.testo.slice(0, 90)]));
  if (!ROSSO) { ok('V una sola', !!R.W && R.W.t0 === w0 && !!w0, `montata una volta (${w0} / ${R.W && R.W.t0})`); ok('V inizio', R.t != null && R.t < 1.5, `comincia dall'inizio (orologio ${R.t} s)`); }
  if (err.length) ok('V errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
async function no() {
  const { ctx, page, err } = await apri(10, VISSUTA, false); await sleep(8000); await avanza(page); await sleep(4000);
  const A = await page.evaluate(() => ({ zona: !!(window.__CPM_W3441 || {}).zona, iv: !!document.querySelector('[data-cpm="intervista231"]'), week: window.__CPM_CAREER.snapshot().week })); ok('N niente', !A.zona && !A.iv && A.week === 11, JSON.stringify(A)); if (err.length) ok('N errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
try { await Promise.all([si(), ROSSO ? null : no()]); if (ROSSO) { const giusto = ko.length === 1 && ko[0] === 'V tempo'; console.log(giusto ? 'ROSSO GIUSTO' : 'ROSSO SBAGLIATO ' + ko); ec = giusto ? 0 : 1; } else { console.log(ko.length ? 'ROSSO ' + ko : 'VERDE'); ec = ko.length ? 1 : 0; } }
catch (e) { console.log('ERRORE', e.message); } finally { await b.close(); srv.close(); process.exit(ec); }
