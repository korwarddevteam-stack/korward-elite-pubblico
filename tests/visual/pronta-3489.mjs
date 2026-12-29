#!/usr/bin/env node
/* [giro 3489 · PO-3716, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] LA FIRMA DEL CONTRATTO E IL
   DISCORSO DEL PRESIDENTE SONO PRONTI QUANDO SI TOCCA. Le due scene si montano di nascosto mentre si legge la proposta (o mentre la card del presidente sta sulla Home).
   COME MISURA, carriera vera, processore CPU volte piu' lento, tocchi veri, orologio della pagina.
     N · brindisi di Natale: dal tocco alla scena senza velo al massimo TETTO secondi; il discorso comincia dall'inizio; «Salta» chiude e non resta nessuna tela
     C · [giro 3491 · PO-3718] i corpi del discorso si vestono uno alla volta (testimone __CPM_W1521.discorso), non tutti nello stesso compito
     F · firma con un altro club: come sopra; le fasi arrivano a chi guarda (la frase del presidente si vede)
     K · [giro 3526 · PO-3753] conforto nei momenti neri: il presidente entra nello spogliatoio (Spogliatoio854, non la sala del discorso). Come N
     R · proposta letta e rimandata: la scena preparata si smonta, nessuna tela resta
   Mentre si prepara, il fermo piu' lungo della schermata davanti e' stampato e ha un tetto (MASSIMO ms).
   Uso: npm run pronta-3489 [-- --solo=N|K|F|R] · CPM_ROSSO=1 (__CPM_NO_G3489) deve bocciare i due tempi, e solo quelli · CPM_ROSSO=3491 --solo=N (__CPM_NO_G3491) deve bocciare C (N fermi puo' cadere con lui)
        · CPM_ROSSO=3526 --solo=K (__CPM_NO_G3526) deve bocciare il tempo di K. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', R91 = process.env.CPM_ROSSO === '3491', R26 = process.env.CPM_ROSSO === '3526', CPU = +(process.env.CPM_CPU || 2), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 2.5), FOTO = process.env.CPM_FOTO || '';
const SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7), ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const P0 = { name: 'Giro Presidente', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 10, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista', coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 }, form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3 };
async function apri(sorte = false) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([p, rosso, r91, r26, sorte]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_G2588_ON: 1, __CPM_FIRMA1019: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 }); if (rosso) window.__CPM_NO_G3489 = 1; if (r91) window.__CPM_NO_G3491 = 1; if (r26) window.__CPM_NO_G3526 = 1; window.__CPM_SORTE3524 = sorte;
    try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    /* la scena si vede: tela grande senza velo e senza schermata d'attesa, fuori dalla preparazione (come pronta-3442) */
    window.__SI41 = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 300), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden'/* [giro 3562] i puntini di una scena pronta e nascosta non si vedono */ && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]')); return cv.length > 0 && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')); }; }, [P0, ROSSO, R91, R26, sorte]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(900);
  await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(), week = 18, cal = (P.calendar || []).map(m => ({ ...m })); for (const m of cal) if ((!m.type || m.type === 'league') && m.week < week) { m.played = true; m.result = { won: true, drew: false, homeScore: 1, awayScore: 0 }; }
    const g = cal.filter(m => m.played).length; C.patch({ week, calendar: cal, standings: P.standings.map((r, k) => ({ ...r, played: g, pts: r.id === P.club.id ? 30 : 34 - k, wins: 8, draws: 2, losses: 3, gf: 20, ga: 14, gd: 6 })) }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); });
  await sleep(900); for (let k = 0, liberi = 0; k < 12 && liberi < 2; k++) { const c = await page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0).pop(); if (!d) return 0; const q = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (q) q.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(500); }
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return { ctx, page, err };
}
const tele = page => page.evaluate(() => ({ el: document.querySelectorAll('[data-pronta3441]').length, tele: [...document.querySelectorAll('canvas')].filter(c => c.getBoundingClientRect().height > 300).length }));
/* aspetta che la preparazione sia finita (nel rosso: lo stesso tempo di lettura, 20 s), poi tocca e conta fino alla scena visibile */
async function tocca(page, k, tasto) {
  if (ROSSO || R26) await sleep(20000); else await page.waitForFunction(k => { const W = window.__CPM_W3441 && window.__CPM_W3441[k]; return W && W.pronta; }, k, { timeout: 90000, polling: 200 }).catch(() => {});
  const W = await page.evaluate(k => window.__CPM_W3441 && window.__CPM_W3441[k], k), mx = W ? await page.evaluate(([da, a]) => Math.max(0, ...window.__L41.filter(x => x[0] >= da && x[0] < a).map(x => x[1])), [W.t0, W.pronta || 1e12]) : 0; await sleep(600);
  if (FOTO) await page.screenshot({ path: `${FOTO}/${k}-prima-${ROSSO ? 'rosso' : 'verde'}.png` });
  await page.evaluate(() => { addEventListener('click', () => { if (window.__C41) return; window.__C41 = performance.now(); const g = () => { if (window.__SI41()) { window.__O41 = [window.__CPM_G2588 && window.__CPM_G2588.tScena, window.__CPM_F1019 && window.__CPM_F1019.t, window.__CPM_G854 && window.__CPM_G854.tScena];/* l'orologio della scena nel fotogramma in cui si vede, non quando la sonda arriva a leggerlo */ window.__V41 = performance.now(); } else requestAnimationFrame(g); }; requestAnimationFrame(g); }, true); });
  await tasto.scrollIntoViewIfNeeded().catch(() => {}); await tasto.click({ timeout: 20000 }); await page.waitForFunction(() => window.__V41, null, { timeout: 90000, polling: 100 });
  const R = await page.evaluate(() => ({ s: (window.__V41 - window.__C41) / 1000, d: window.__O41[0], f: window.__O41[1], k: window.__O41[2] })); console.log('  dati', k, JSON.stringify({ W, mx, R })); return { W, mx, R };
}
const comuni = (l, { W, mx, R }, t0) => { ok(l + ' tempo', R.s <= TETTO, `dal tocco alla scena ${R.s.toFixed(2)} s (tetto ${TETTO})`); if (!ROSSO && !R26) { ok(l + ' fermi', !!W && mx <= MASSIMO, `mentre si prepara, fermo piu' lungo ${mx} ms (tetto ${MASSIMO})`); ok(l + ' inizio', t0 != null && t0 < 1.5, `comincia dall'inizio (orologio ${t0} s)`); } };
async function natale() {
  const { ctx, page, err } = await apri(), vai = page.locator('[data-cpm="pres2588-vai"]').first(); await vai.waitFor({ timeout: 20000 }); const r = await tocca(page, 'presidente', vai); comuni('N', r, r.R.d); const C = await page.evaluate(() => (window.__CPM_W1521 || {}).discorso || null), corpi = await page.evaluate(() => window.__CPM_G2588.corpi); ok('C', !!C && C.pezzi >= corpi && corpi >= 6, `corpi ${corpi}, vestiti in ${C ? C.pezzi : 0} pezzi, il piu' lungo ${C ? C.mx : '-'} ms`);
  await page.waitForFunction(() => window.__CPM_G2588.beat >= 1, null, { timeout: 30000 }); await sleep(400); if (FOTO) await page.screenshot({ path: `${FOTO}/presidente-${ROSSO ? 'rosso' : 'verde'}.png` });
  const t = await page.evaluate(() => (document.querySelector('[data-cpm="testo2588"]') || {}).textContent || ''); ok('N frase', t.length > 10, t.slice(0, 60));
  await page.locator('[data-cpm="salta2588"]').first().click({ timeout: 20000 }); await sleep(2500); const D = await tele(page); ok('N chiusa', D.el === 0 && D.tele === 0, `dopo il brindisi ${JSON.stringify(D)}`); if (err.length) ok('N errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
/* squadra a meta' classifica, tre sconfitte e un pareggio nelle ultime quattro, alla 12ª settimana */
async function conforto() {
  const { ctx, page, err } = await apri(true); await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(), week = 12, cal = (P.calendar || []).map(m => ({ ...m, played: false, result: null })), fatte = cal.filter(m => (!m.type || m.type === 'league') && m.week < week).sort((a, b) => a.week - b.week);
    fatte.forEach((m, i) => { const k = fatte.length - i, won = k > 4, drew = k === 2; m.played = true; m.result = { won, drew, homeScore: drew ? 1 : won === !!m.isHome ? 2 : 0, awayScore: drew ? 1 : won === !!m.isHome ? 0 : 2 }; });
    const n = fatte.length, altri = P.standings.filter(r => r.id !== P.club.id), io = P.standings.find(r => r.id === P.club.id), st = [...altri.slice(0, 11), io, ...altri.slice(11)].map((r, i) => ({ ...r, played: n, pts: 24 - i, wins: 4, draws: 2, losses: 4, gf: 10, ga: 10, gd: 0 })); C.patch({ week, calendar: cal, standings: st, pres2588: undefined, regia2593: undefined }); });
  const vai = page.locator('[data-cpm="pres2588-vai"]').first(); await vai.waitFor({ timeout: 20000 }); const r = await tocca(page, 'presidente', vai); comuni('K', r, r.R.k); ok('K stanza', await page.evaluate(() => (window.__CPM_G854 || {}).scena === 'sconfitta' && (window.__CPM_G854 || {}).corpi >= 5), 'il conforto e\' nello spogliatoio');
  await page.waitForFunction(() => window.__CPM_G854.beat >= 1, null, { timeout: 30000 }); await sleep(400); if (FOTO) await page.screenshot({ path: `${FOTO}/conforto-${ROSSO || R26 ? 'rosso' : 'verde'}.png` });
  const t = await page.waitForFunction(() => { const e = document.querySelector('[data-cpm^="parole"]'); return e && e.textContent.length > 10 && e.textContent; }, null, { timeout: 30000 }).then(h => h.jsonValue()).catch(() => ''); ok('K frase', t.length > 10, t.slice(0, 60)); /* in questa settimana c'e' anche l'intervista: aspetta che il conforto finisca, poi si prepara (nel rosso rinuncia o parte insieme) */
  const Z = await page.evaluate(() => new Promise(fine => { let insieme = 0; const iv = setInterval(() => { if (window.__CPM_FINE2588) { clearInterval(iv); fine({ insieme, t: performance.now() }); } else if (document.querySelector('[data-pronta3441="attesa"]')) insieme++; }, 100); }));
  if (!ROSSO && !R26) { /* l'intervista puo' essere partita gia' prima e aver ceduto il posto: si aspetta la preparazione rifatta dopo la fine */await page.waitForFunction((t) => window.__CPM_W3441 && window.__CPM_W3441.zona && (window.__CPM_W3441.zona.t0 > t || statoScelta3437('zona') === 'pronta'), Z.t - 1000, { timeout: 20000 }).catch(() => {}); const zt = await page.evaluate(() => ((window.__CPM_W3441 || {}).zona || {}).t0), giaPronta = await page.evaluate(() => statoScelta3437('zona') === 'pronta'); ok('K fila', (Z.insieme === 0 && zt > Z.t - 1000) || giaPronta/* [giro 3561] parte prima e puo' essere pronta accanto (giro 3559: due da 6 GB) *//* la sonda guarda ogni 100 ms: puo' accorgersi della fine un attimo dopo il gioco */, `una scena alla volta: insieme ${Z.insieme} volte, intervista preparata ${zt ? ((zt - Z.t) / 1000).toFixed(1) + ' s dopo' : 'mai'}`); } if (err.length) ok('K errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
const offerta = page => page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(), q = C.patch({ week: 20, pres2588: { u: [], v: [{ t: 'natale', s: P.season }] } }); return C.forceOffer(); });
async function firma() {
  const { ctx, page, err } = await apri(); await offerta(page); const si = page.locator('button:visible').filter({ hasText: /Accett|Firma/ }).last(); await si.waitFor({ timeout: 20000 });
  const r = await tocca(page, 'firma', si); comuni('F', r, r.R.f); await page.waitForFunction(() => window.__CPM_F1019 && window.__CPM_F1019.t > 1, null, { timeout: 30000 }); await sleep(500); if (FOTO) await page.screenshot({ path: `${FOTO}/firma-${ROSSO ? 'rosso' : 'verde'}.png` });
  const o = await page.evaluate(() => { const e = document.querySelector('[data-cpm="frase1019"]'); return e ? +getComputedStyle(e).opacity : -1; }); ok('F frase', o > 0.5, `la frase del presidente si vede (opacita' ${o})`);
  await page.locator('[data-cpm="salta1019"]').first().click({ timeout: 20000 }); await sleep(2000); const n = await page.evaluate(() => document.querySelectorAll('[data-k3441="firma"]').length); ok('F chiusa', n === 0, `scene preparate rimaste ${n}`); if (err.length) ok('F errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
async function rimandata() {
  const { ctx, page, err } = await apri(); await offerta(page); if (!ROSSO) await page.waitForFunction(() => document.querySelector('[data-pronta3441="attesa"] canvas'), null, { timeout: 40000 });
  await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(2500); const D = await tele(page); ok('R smontata', D.el === 0 && D.tele === 0, `proposta chiusa senza firmare: ${JSON.stringify(D)}`); if (err.length) ok('R errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
try { for (const [k, f] of [['N', natale], ['K', conforto], ['F', firma], ['R', rimandata]]) if (!SOLO || SOLO === k) await f();
  if (ROSSO) { const at = ['N', 'K', 'F'].filter(k => !SOLO || SOLO === k).map(k => k + ' tempo').join(); ec = ko.join() === at ? 0 : 1; console.log(ec ? `FAIL [rosso] attesi ${at}, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il giro 3489 si aspetta a scena aperta'); }
  else if (R26) { ec = ko.join() === 'K tempo' ? 0 : 1; console.log(ec ? `FAIL [rosso 3526] atteso K tempo, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso 3526] senza il giro si aspetta a conforto aperto'); }
  else if (R91) { const v = ko.filter(x => x !== 'N fermi').join(); ec = v === 'C' ? 0 : 1; console.log(ec ? `FAIL [rosso 3491] atteso C, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso 3491] senza il giro i corpi si vestono tutti insieme'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] firma e discorso sono pronti quando si aprono'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
