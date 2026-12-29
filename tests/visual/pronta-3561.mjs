#!/usr/bin/env node
/* [giro 3561 · PO-3788, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] CHI TOCCA SUBITO «VIVI LA SETTIMANA» NON ASPETTA L'INTERVISTA.
   Carriera vera, la settimana nuova comincia nella Home e si tocca dopo 2 secondi, processore CPU volte più lento:
     A · l'intervista che si apre trova la scena già in preparazione da almeno un secondo
     B · dall'intervista che compare alla scena senza velo al massimo TETTO secondi
     C · a intervista aperta non se ne prepara mai una seconda copia, nemmeno se si tocca prima che la preparazione parta; nessun errore
   Uso: npm run pronta-3561 · CPM_ROSSO=1 (__CPM_NO_G3561) deve bocciare A. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 1.2), FOTO = process.env.CPM_FOTO || '';
const LEGGE = +(process.env.CPM_LEGGE || 3000), SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7), ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const P0 = { name: 'Giro Presidente', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 10, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista', coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 }, form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3, journalists: [] };
async function apri(week, dati, sorte) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([p, rosso, sorte]) => { window.__CPM_SORTE3524 = sorte; Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_UFFICIO862: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 }); if (rosso) window.__CPM_NO_G3561 = 1;
    try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    /* la scena si vede: tela grande senza velo e senza schermata d'attesa, fuori dalla preparazione (come pronta-3442) */
    window.__SI41 = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 180), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]')); return cv.length > 0 && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')); }; }, [P0, ROSSO, sorte]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(900);
  await page.evaluate(([week, dati]) => { const C = window.__CPM_CAREER, P = C.snapshot(), cal = (P.calendar || []).map(m => ({ ...m })); for (const m of cal) if ((!m.type || m.type === 'league') && m.week < week) { m.played = true; m.result = { won: true, drew: false, homeScore: 1, awayScore: 0 }; }
    const g = cal.filter(m => m.played).length; C.patch({ week, calendar: cal, standings: P.standings.map((r, k) => ({ ...r, played: g, pts: r.id === P.club.id ? (dati.ultimo ? 1 : 30) : 34 - k, wins: 8, draws: 2, losses: 3, gf: 20, ga: 14, gd: 6 })), ...dati.p }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); }, [week, dati]);
  await sleep(900); for (let k = 0, liberi = 0; k < 12 && liberi < 2; k++) { const c = await page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0).pop(); if (!d) return 0; const q = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (q) q.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(500); }
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return { ctx, page, err };
}
/* prima dell'intervista la settimana puo' prendere a caso un'altra strada (evento di vita 15%, spogliatoio 12%): per il tempo del tocco i dadi valgono 0,5 e non esce */
const vivi = async page => { await page.evaluate(() => { const r = Math.random; Math.random = () => .5; setTimeout(() => { Math.random = r; }, 1500); }); await page.locator('button:visible').filter({ hasText: /Vivi la Settimana/i }).first().click({ timeout: 20000 }); };
async function prova(dopo) {
  const { ctx, page, err } = await apri(10, { p: { weekLived: true, lastMonthlyReview: 11 } }, true); await sleep(8000);
  await page.evaluate(() => { window.__CPM_W3441 = {}; window.__COPIE = 0; window.__CPM_CAREER.patch({ week: 11, weekLived: false, lastMonthlyReview: 11 }); window.__T0 = performance.now();
    const g = () => { const D = document.querySelector('[data-cpm="intervista231"]'); if (D && !window.__C41) window.__C41 = performance.now(); if (D && document.querySelector('[data-pronta3441="attesa"][data-k3441="zona"]')) window.__COPIE++; if (D && !window.__V41 && window.__SI41() && (window.__CPM_ZM2048 || {}).pronta) window.__V41 = performance.now(); requestAnimationFrame(g); }; g(); });
  await sleep(dopo); await vivi(page); await page.waitForFunction(() => window.__V41, null, { timeout: 25000, polling: 100 }).catch(() => {}); await sleep(3000);
  const R = await page.evaluate(() => { const W = (window.__CPM_W3441 || {}).zona; return { s: window.__V41 ? (window.__V41 - window.__C41) / 1000 : 99, prima: W && W.presa ? (window.__C41 - W.t0) / 1000 : 0, copie: window.__COPIE }; }); await ctx.close(); return { ...R, err }; }
const X = await prova(2000), Y = await prova(0);
ok('A', X.prima >= 1, `preparazione cominciata ${X.prima.toFixed(2)} s prima dell'apertura`); ok('B', X.s <= TETTO, `dall'intervista alla scena ${X.s.toFixed(2)} s (tetto ${TETTO})`);
ok('C', X.copie <= 1 && Y.copie <= 1 && Y.s < 30 && !X.err.length && !Y.err.length, `fotogrammi con una copia dietro ${X.copie} e ${Y.copie}, tocco immediato visibile dopo ${Y.s.toFixed(2)} s, errori ${JSON.stringify([...X.err, ...Y.err])}`);
await b.close(); srv.close();
if (ROSSO) { ec = ko.includes('A') ? 0 : 1; console.log(`${ec ? 'FAIL' : 'PASS'} [rosso] senza il 3561 chi tocca subito trova l'intervista da montare (caduti ${ko})`); }
else { ec = ko.length ? 1 : 0; console.log(`${ec ? 'FAIL ' + ko : 'PASS'} [verde] chi tocca subito trova l'intervista già avanti`); } process.exit(ec);
