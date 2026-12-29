#!/usr/bin/env node
/* [giro 3492 · PO-3719, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] IL COLLOQUIO COL MISTER E' PRONTO QUANDO SI APRE. L'ufficio si monta di nascosto quando un colloquio e' in arrivo.
   COME MISURA, carriera vera, processore CPU volte piu' lento, orologio della pagina: dal momento in cui l'ufficio compare al primo fotogramma senza velo (massimo TETTO secondi).
     V · verifica trimestrale (settimana 8, forma bassa): si tocca «Vivi la Settimana» dopo aver letto la Home
     E · esonero: si tocca «Conosci il nuovo mister»; nella stanza c'e' quello nuovo
     C · «Vai al prossimo momento» parte alla settimana 5, dopo LEGGE ms di conferma letta, e si ferma sul colloquio (mister che ti cerca o verifica della 8): la
         preparazione non deve tenere ferma la corsa
     M · settimana 8 con forma media: la verifica resta nella finestra normale, nessuna stanza preparata
   Dopo la risposta non resta nessuna scena. I fermi della Home mentre si prepara hanno un tetto (MASSIMO ms); il mister si veste a pezzi (__CPM_W1521.ufficio).
   Uso: npm run pronta-3492 [-- --solo=V|E|C|M] · CPM_ROSSO=1 (__CPM_NO_G3492) deve bocciare i tempi, e solo quelli */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 2.5), FOTO = process.env.CPM_FOTO || '';
const LEGGE = +(process.env.CPM_LEGGE || 3000), SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7), ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const P0 = { name: 'Giro Presidente', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 10, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista', coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 }, form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3 };
async function apri(week, dati) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([p, rosso]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_UFFICIO862: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 }); if (rosso) window.__CPM_NO_G3492 = 1;
    try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    /* la scena si vede: tela grande senza velo e senza schermata d'attesa, fuori dalla preparazione (come pronta-3442) */
    window.__SI41 = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 180), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]')); return cv.length > 0 && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')); }; }, [P0, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(900);
  await page.evaluate(([week, dati]) => { const C = window.__CPM_CAREER, P = C.snapshot(), cal = (P.calendar || []).map(m => ({ ...m })); for (const m of cal) if ((!m.type || m.type === 'league') && m.week < week) { m.played = true; m.result = { won: true, drew: false, homeScore: 1, awayScore: 0 }; }
    const g = cal.filter(m => m.played).length; C.patch({ week, calendar: cal, standings: P.standings.map((r, k) => ({ ...r, played: g, pts: r.id === P.club.id ? (dati.ultimo ? 1 : 30) : 34 - k, wins: 8, draws: 2, losses: 3, gf: 20, ga: 14, gd: 6 })), ...dati.p }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); }, [week, dati]);
  await sleep(900); for (let k = 0, liberi = 0; k < 12 && liberi < 2; k++) { const c = await page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0).pop(); if (!d) return 0; const q = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (q) q.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(500); }
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return { ctx, page, err };
}
const orologio = page => page.evaluate(() => { const g = () => { const u = document.querySelector('[data-cpm="ufficio862"]'); if (u && !window.__C41) window.__C41 = performance.now(); if (u && window.__SI41()) { window.__O41 = window.__CPM_UFF862 && window.__CPM_UFF862.t; window.__V41 = performance.now(); } else requestAnimationFrame(g); }; g(); });
const pronta = page => page.waitForFunction(() => { const W = window.__CPM_W3441 && window.__CPM_W3441.ufficio; return W && W.pronta; }, null, { timeout: 90000, polling: 200 }).catch(() => {});
async function giudica(l, page, err, nome) {
  await page.waitForFunction(() => window.__V41, null, { timeout: 150000, polling: 100 });
  const R = await page.evaluate(() => { const W = window.__CPM_W3441 && window.__CPM_W3441.ufficio || null; return { s: (window.__V41 - window.__C41) / 1000, t: window.__O41, W, mx: W ? Math.max(0, ...window.__L41.filter(x => x[0] >= W.t0 && x[0] < Math.min(W.pronta || 1e12, window.__C41)).map(x => x[1])) : 0, pezzi: (window.__CPM_W1521 || {}).ufficio || null, u: window.__CPM_UFF862 && { corpi: window.__CPM_UFF862.corpi, tema: window.__CPM_UFF862.tema, abito: window.__CPM_UFF862.abito, clip: window.__CPM_UFF862.clip }, testa: (document.querySelector('[data-cpm="ufficio862"]') || {}).innerText || '' }; });
  const testa = R.testa; delete R.testa; console.log('  dati', l, JSON.stringify(R)); if (FOTO) { await sleep(900); await page.screenshot({ path: `${FOTO}/ufficio-${l}-${ROSSO ? 'rosso' : 'verde'}.png` }); }
  ok(l + ' tempo', R.s <= TETTO, `dall'ufficio che si apre alla scena ${R.s.toFixed(2)} s (tetto ${TETTO})`);
  ok(l + ' mister', !!R.u && R.u.corpi === 1 && R.u.clip === 'seduto' && !!R.u.abito && testa.includes(nome), JSON.stringify(R.u) + ' ' + nome);
  if (!ROSSO) { ok(l + ' fermi', !!R.W && R.mx <= MASSIMO, `Home ferma al massimo ${R.mx} ms mentre si prepara (tetto ${MASSIMO})`); ok(l + ' inizio', R.t != null && R.t < 1.5, `comincia dall'inizio (orologio ${R.t} s)`); ok(l + ' pezzi', !!R.pezzi && R.pezzi.pezzi > 1, JSON.stringify(R.pezzi)); }
  await page.evaluate(() => document.querySelectorAll('[data-cpm="ufficio862"] canvas').forEach(c => { c.dataset.g3492 = '1'; }));/* la tela di QUESTO colloquio: nella corsa se ne puo' aprire subito un altro (visto 2 volte su 5), e non e' questo rimasto aperto */
  await page.evaluate(() => [...document.querySelectorAll('[data-cpm="ufficio862"] button')].filter(x => !/Salta|Annulla|Rimanda/.test(x.textContent))[0].click());
  await page.waitForFunction(() => !document.querySelector('canvas[data-g3492]'), null, { timeout: 12000, polling: 50 }).catch(() => {});/* la chiusura si aspetta, non si conta a tempo: nella corsa dopo il mister che ti cerca puo' aprirsi anche la verifica */
  const D = await page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]').length, uff: document.querySelectorAll('canvas[data-g3492]').length })); ok(l + ' chiusa', D.el <= 1 && D.uff === 0, `dopo la risposta ${JSON.stringify(D)}`); if (err.length) ok(l + ' errori', false, err.slice(0, 3).join(' | '));
}
const PERSE = Array.from({ length: 8 }, (_, i) => ({ season: 3, week: 6 + i, won: false, drew: false, rating: 6, goals: 0, assists: 0, opponent: 'FC Test' }));
async function verifica() { const { ctx, page, err } = await apri(8, { p: { form: 50, lastMonthlyReview: 0, weekLived: false } }); if (ROSSO) await sleep(15000); else await pronta(page); await orologio(page);
  await page.locator('button:visible').filter({ hasText: /Vivi la Settimana/i }).first().click({ timeout: 20000 }); await giudica('V', page, err, 'Bruni'); await ctx.close(); }
async function esonero() { const { ctx, page, err } = await apri(15, { ultimo: 1, p: { matchHistory: PERSE, coachSackSeason: 0, form: 65 } }); const vai = page.locator('button').filter({ hasText: /Conosci il nuovo mister/ }).first(); await vai.waitFor({ state: 'attached', timeout: 20000 });
  if (ROSSO) await sleep(15000); else await pronta(page); await orologio(page); await vai.evaluate(e => e.click()); await sleep(300); const nome = await page.evaluate(() => window.__CPM_CAREER.snapshot().coach.name); ok('E nuovo', !/Bruni/.test(nome), nome); await giudica('E', page, err, nome); await ctx.close(); }
async function corsa(n = 1) { const { ctx, page, err } = await apri(5, { p: { form: 30, morale: 30, lastMonthlyReview: 0 } }); await orologio(page); await page.locator('[data-cpm="salta163-tasto"]').first().evaluate(e => e.click()); const via = page.locator('[data-cpm="salta163-vai"]').first(); await via.waitFor({ timeout: 10000 }); await sleep(LEGGE); await via.click({ timeout: 10000 });
  /* [giro 3526] la corsa puo' fermarsi prima del colloquio su un fatto a caso (offerta di sponsor da decidere, 1 volta su 3 circa, anche col giro 3526 spento): li' non c'e' niente da giudicare e si riparte da capo, al massimo 4 volte; mai arrivati al colloquio = rosso */
  if (!await page.waitForFunction(() => window.__C41, null, { timeout: 40000, polling: 200 }).then(() => 1, () => 0)) { console.log(`  · C corsa ferma prima del colloquio (prova ${n})`); await ctx.close(); if (n < 4) return corsa(n + 1); ok('C tempo', false, 'il colloquio non si e\' mai aperto in 4 corse'); return; }
  await giudica('C', page, err, 'Bruni'); await ctx.close(); }
async function media() { const { ctx, page, err } = await apri(8, { p: { form: 62, lastMonthlyReview: 0, weekLived: false } }); await sleep(8000); const n = await page.evaluate(() => (window.__CPM_W3441 && window.__CPM_W3441.ufficio) ? 1 : 0); ok('M niente stanza', n === 0, `stanze preparate ${n}`); if (err.length) ok('M errori', false, err.slice(0, 3).join(' | ')); await ctx.close(); }
try { for (const [k, f] of [['V', verifica], ['E', esonero], ['C', corsa], ['M', media]]) if (!SOLO || SOLO.includes(k)) await f();
  if (ROSSO) { const at = ['V', 'E', 'C'].filter(k => !SOLO || SOLO.includes(k)).map(k => k + ' tempo').join(); ec = ko.join() === at ? 0 : 1; console.log(ec ? `FAIL [rosso] attesi ${at}, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il giro 3492 si aspetta a ufficio aperto'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] mister pronto quando il colloquio si apre'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
