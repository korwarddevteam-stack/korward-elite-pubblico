#!/usr/bin/env node
/* [giro 3658 · PO-3885, Antonio 28/12 «Mi raccomando, all'ottimizzazione 3D, altrimenti i player si annoiano»] GUARDIANO — CON POCA MEMORIA LA SCENA E' PRONTA, E VIVA CE N'E' UNA SOLA.
   Il telefono finto dichiara 2 GB (navigator.deviceMemory). Carriera vera, processore CPU volte piu' lento.
     A · la verifica col mister (settimana 8) si apre entro TETTO secondi: l'ufficio era pronto dietro la Home
     B · mai due scene vive: con l'ufficio pronto si apre un'altra scena e l'ufficio si smonta (torna in fila); chiusa lei, riparte da solo
     C · con l'app dietro la scena in attesa si libera; al ritorno torna   D · in partita non se ne prepara nessuna   E · sotto i 2 GB niente, come prima
   Uso: npm run poca-memoria-3658 · CPM_ROSSO=1 (__CPM_NO_G3658 = niente sotto i 4 GB) deve bocciare A, B e C */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 2.5), FOTO = process.env.CPM_FOTO || '';
const ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const P0 = { name: 'Giro Presidente', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 10, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista', coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 }, form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3 };
async function apri(week, dati) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([p, rosso]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_UFFICIO862: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1, __CPM_IMPEGNI863: 1, __CPM_SORTE3524: false }); window.__RAM = 2; Object.defineProperty(Navigator.prototype, 'deviceMemory', { configurable: true, get: () => window.__RAM }); if (rosso) window.__CPM_NO_G3658 = 1;
    try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    /* la scena si vede: tela grande senza velo e senza schermata d'attesa, fuori dalla preparazione (come pronta-3442) */
    window.__SI41 = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 180), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]')); return cv.length > 0 && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')); }; }, [P0, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(900);
  await page.evaluate(([week, dati]) => { const C = window.__CPM_CAREER, P = C.snapshot(), cal = (P.calendar || []).map(m => ({ ...m })); for (const m of cal) if ((!m.type || m.type === 'league') && m.week < week) { m.played = true; m.result = { won: true, drew: false, homeScore: 1, awayScore: 0 }; }
    const g = cal.filter(m => m.played).length; C.patch({ week, calendar: cal, standings: P.standings.map((r, k) => ({ ...r, played: g, pts: r.id === P.club.id ? (dati.ultimo ? 1 : 30) : 34 - k, wins: 8, draws: 2, losses: 3, gf: 20, ga: 14, gd: 6 })), ...dati.p }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); }, [week, dati]);
  await sleep(900); for (let k = 0, liberi = 0; k < 12 && liberi < 2; k++) { const c = await page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0).pop(); if (!d) return 0; const q = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (q) q.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(500); }
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return { ctx, page, err };
}

const attesa = page => page.evaluate(() => document.querySelectorAll('[data-pronta3441="attesa"]').length);
const pronta = (page, ms = 60000) => page.waitForFunction(() => { const W = window.__CPM_W3441 && window.__CPM_W3441.ufficio, P = _PR3441.get('ufficio'); return P && !P.preso && W && W.pronta; }, null, { timeout: ms, polling: 200 }).then(() => true, () => false);
async function tempo() { const { ctx, page, err } = await apri(8, { p: { form: 50, lastMonthlyReview: 0, weekLived: false } }); if (ROSSO) await sleep(15000); else await pronta(page);
  await page.evaluate(() => { const g = () => { const u = document.querySelector('[data-cpm="ufficio862"]:not([data-pronta3441] *)') || [...document.querySelectorAll('[data-cpm="ufficio862"]')].find(e => !e.closest('[data-pronta3441="attesa"]')); if (u && !window.__C41) window.__C41 = performance.now(); if (u && window.__SI41()) window.__V41 = performance.now(); else requestAnimationFrame(g); }; g(); });
  await page.locator('button:visible').filter({ hasText: /Vivi la Settimana/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__V41, null, { timeout: 60000, polling: 100 });
  const s = await page.evaluate(() => (window.__V41 - window.__C41) / 1000); ok('A', s <= TETTO, `dall'ufficio che si apre alla scena ${s.toFixed(2)} s (tetto ${TETTO})`); if (err.length) ok('errori', false, err.slice(0, 3).join(' | ')); await ctx.close(); }
async function sola() { const { ctx, page, err } = await apri(5, { p: { lastMonthlyReview: 0 } });
  const metti = () => page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); for (const q of [..._PR3441.keys()]) buttaScena3441(q); _CODA3559.clear(); return preparaScena3441('ufficio', React.createElement(UfficioStage862, { club: P.club, coachName: P.coach.name, tema: 'fiducia' }), 'x'); });
  await metti(); const p1 = await pronta(page, ROSSO ? 8000 : 60000);
  /* apertura fredda come nella corsa: la scena davanti non passa dalla preparazione */
  await page.evaluate(() => { window.__CPM_NO_G3438 = 1; window.__CPM_CAREER.apri3438('impegno', { tipo: 'scuola' }); }); await page.waitForFunction(() => document.querySelector('[data-cpm="impegno863"]') && window.__SI41(), null, { timeout: 60000, polling: 50 });
  const vive = await attesa(page), fila = await page.evaluate(() => _CODA3559.has('ufficio')); await page.evaluate(() => { const x = document.querySelector('[data-cpm="salta863"]'); if (x) x.click(); }); const torna = await pronta(page, ROSSO ? 8000 : 60000);
  ok('B', p1 && vive === 0 && fila && torna, `pronto prima ${p1} · scene nascoste mentre se ne guarda una ${vive} · in fila ${fila} · tornato da solo ${torna}`);
  const nasc = v => page.evaluate(v => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => v }); document.dispatchEvent(new Event('visibilitychange')); }, v);
  await nasc(true); await sleep(2500); const via = await attesa(page); await nasc(false); const c = await pronta(page, ROSSO ? 5000 : 60000); ok('C', via === 0 && c, `con l'app dietro ${via} scene in attesa · tornata al ritorno ${c}`);
  const d = await page.evaluate(() => { for (const q of [..._PR3441.keys()]) buttaScena3441(q); _CODA3559.clear(); window.__CPM_IN_PARTITA923 = true; const r = preparaScena3441('prova', React.createElement('i'), 'x'); window.__CPM_IN_PARTITA923 = false; return [r, _PR3441.size]; }); ok('D', !d[0] && !d[1], `in partita preparata ${d[0]}`);
  const e = await page.evaluate(() => { window.__RAM = 1; const r = preparaScena3441('prova', React.createElement('i'), 'x'); return [r, _PR3441.size]; }); ok('E', !e[0] && !e[1], `con 1 GB preparata ${e[0]}`);
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | ')); await ctx.close(); }
try { const R = await Promise.allSettled([tempo(), sola()]); for (const r of R) if (r.status === 'rejected') ok('sonda', false, String(r.reason).slice(0, 250)); } finally { await b.close(); srv.close(); }
const K = ko.sort().join(), buono = ROSSO ? K === 'A,B,C' : !K; ec = buono ? 0 : 1; console.log(`${buono ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] ${ROSSO ? 'attesi A,B,C, ' : ''}falliti: ${K || 'nessuno'}`); process.exit(ec);
