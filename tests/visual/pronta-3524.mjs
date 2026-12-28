#!/usr/bin/env node
/* [giro 3524 · PO-3751, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] L'INTERVISTA DELLA SETTIMANA E' PRONTA QUANDO SI APRE. Il sorteggio e' fatto a inizio settimana
   (stesse probabilita') e la zona mista si monta di nascosto mentre si guarda la Home. Carriera vera, processore CPU volte piu' lento, orologio della pagina.
     S · settimana con intervista: dall'intervista che compare al primo fotogramma senza velo, massimo TETTO secondi; chi fa la domanda e' quello sorteggiato, i due corpi ci sono,
         si comincia dall'inizio, la Home non resta ferma piu' di MASSIMO ms mentre si prepara, dopo la risposta non resta nessuna tela
     N · settimana senza intervista: nessuna stanza preparata, nessuna intervista
     P · il sorteggio: 6000 estrazioni a testa, 15% da professionista e 4% in Primavera (± 2 punti)
   Uso: npm run pronta-3524 [-- --solo=S|N|P] · CPM_ROSSO=1 (__CPM_NO_G3524) deve bocciare «S tempo», e solo quello */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 2), FOTO = process.env.CPM_FOTO || '';
const LEGGE = +(process.env.CPM_LEGGE || 3000), SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7), ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const P0 = { name: 'Giro Presidente', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 10, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista', coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 }, form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3, journalists: [] };
async function apri(week, dati, sorte) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([p, rosso, sorte]) => { window.__CPM_SORTE3524 = sorte; Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_UFFICIO862: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 }); if (rosso) window.__CPM_NO_G3524 = 1;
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
async function settimana() {
  const { ctx, page, err } = await apri(10, { p: { weekLived: false, lastMonthlyReview: 10 } }, true);
  if (ROSSO) await sleep(15000); else await page.waitForFunction(() => { const W = (window.__CPM_W3441 || {}).zona; return W && W.pronta; }, null, { timeout: 60000, polling: 200 }).catch(() => {});
  await page.evaluate(() => { const g = () => { const D = document.querySelector('[data-cpm="intervista231"]'); if (D && !window.__C41) window.__C41 = performance.now(); if (D && window.__SI41() && (window.__CPM_ZM2048 || {}).pronta) { window.__V41 = performance.now(); window.__O41 = window.__CPM_ZM2048.t; } else requestAnimationFrame(g); }; g(); });
  await vivi(page); await page.waitForFunction(() => window.__V41, null, { timeout: 60000, polling: 100 }).catch(() => {});
  const R = await page.evaluate(() => { const W = (window.__CPM_W3441 || {}).zona || null, S = window.__CPM_ZM2048 || {}, D = document.querySelector('[data-cpm="intervista231"]'); return { s: window.__V41 ? (window.__V41 - window.__C41) / 1000 : 99, t: window.__O41, W, mx: W ? Math.max(0, ...window.__L41.filter(x => x[0] >= W.t0 && x[0] < Math.min(W.pronta || 1e12, window.__C41)).map(x => x[1])) : 0, pezzi: (window.__CPM_W1521 || {}).zona2048 || null, corpi: S.corpi, errore: S.errore, club: S.club, testo: D ? D.innerText.replace(/\s+/g, ' ').slice(0, 160) : '' }; });
  console.log('  dati S', JSON.stringify(R)); if (FOTO) { await sleep(900); await page.screenshot({ path: `${FOTO}/zona-S-${ROSSO ? 'rosso' : 'verde'}.png` }); }
  ok('S tempo', R.s <= TETTO, `dall'intervista che compare alla zona mista ${R.s.toFixed(2)} s (tetto ${TETTO})`);
  ok('S stanza', R.corpi === 2 && !R.errore && R.club === 'FC Bergamo' && /ZONA MISTA/i.test(R.testo) && /domanda di \S/i.test(R.testo), JSON.stringify([R.corpi, R.errore, R.club, R.testo.slice(0, 90)]));
  if (!ROSSO) { ok('S fermi', !!R.W && R.mx <= MASSIMO, `Home ferma al massimo ${R.mx} ms mentre si prepara (tetto ${MASSIMO})`); ok('S inizio', R.t != null && R.t < 1.5, `comincia dall'inizio (orologio ${R.t} s)`); ok('S pezzi', !!R.pezzi && R.pezzi.pezzi > 1, JSON.stringify(R.pezzi)); }
  for (let k = 0; k < 14 && await page.evaluate(() => !!document.querySelector('[data-cpm="intervista231"]')); k++) { await page.evaluate(() => { const D = document.querySelector('[data-cpm="intervista231"]'), q = D && (D.querySelector('[data-cpm="risposta24"]') || [...D.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth).pop()); if (q) q.click(); }); await sleep(900); }
  await page.waitForFunction(() => !document.querySelector('[data-pronta3441],[data-cpm-scena="zonamista2048"]'), null, { timeout: 12000 }).catch(() => {});
  const D = await page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]').length, zona: document.querySelectorAll('[data-cpm-scena="zonamista2048"]').length })); ok('S chiusa', !D.el && !D.zona, `dopo la risposta ${JSON.stringify(D)}`); if (err.length) ok('S errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
async function niente() {
  const { ctx, page, err } = await apri(10, { p: { weekLived: false, lastMonthlyReview: 10 } }, false); await sleep(8000); await vivi(page); await sleep(2500);
  const A = await page.evaluate(() => ({ zona: !!(window.__CPM_W3441 || {}).zona, iv: !!document.querySelector('[data-cpm="intervista231"]'), vissuta: !!window.__CPM_CAREER.snapshot().weekLived })); ok('N niente', !A.zona && !A.iv && A.vissuta, JSON.stringify(A)); if (err.length) ok('N errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
async function sorteggio() {
  const { ctx, page } = await apri(10, { p: {} }, null); const R = await page.evaluate(() => { const f = st => { let n = 0; for (let i = 0; i < 6000; i++) if (sorte3524({ proStatus: st })) n++; return n / 60; }; return { pro: f('pro'), u18: f('u18') }; });
  ok('P sorteggio', Math.abs(R.pro - 15) < 2 && Math.abs(R.u18 - 4) < 2, `professionista ${R.pro.toFixed(1)}%, Primavera ${R.u18.toFixed(1)}%`); await ctx.close();
}
try { for (const [k, f] of [['S', settimana], ['N', niente], ['P', sorteggio]]) if (!SOLO || SOLO.includes(k)) await f();
  if (ROSSO) { ec = ko.join() === 'S tempo' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso S tempo, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il giro 3524 si aspetta a intervista aperta'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? 'FAIL [verde] ' + ko.join() : "PASS [verde] zona mista pronta quando si apre l'intervista"); } } catch (e) { console.log('FAIL', String(e && e.message).slice(0, 300)); } finally { await b.close(); srv.close(); process.exit(ec); }
