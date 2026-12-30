#!/usr/bin/env node
/* LA CENA COL PRESIDENTE SI PREPARA A PEZZI DIETRO LA HOME, SI APRE SUBITO E POI LASCIA LA MEMORIA.
   Carriera vera, processore CPU volte piu' lento, card del presidente sulla Home, tocchi veri.
     T · dal tocco alla scena senza velo al massimo TETTO secondi, orologio dall'inizio
     P · il passo piu' lungo nel costruire la sala al massimo QUOTA del braccio rosso __CPM_NO_G3739, che la costruisce in un colpo
     S · la sala e' identica nei due bracci: stessi pezzi, punti e colori
     X · scena buttata a meta' costruzione: finita e smontata, nessun errore, e quella dopo arriva pronta
     M · preparata, vista e chiusa tre volte: nessuna scena piena resta e la memoria non cresce dalla prima chiusura alla terza (tetto MB)
   Uso: npm run cena-dietro */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const CPU = +(process.env.CPM_CPU || 2), TETTO = 2.5, QUOTA = 0.6, MB = 15, ko = [], srv = await startServer(), b = await launchBrowser();
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const P0 = { name: 'Giro Presidente', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 10, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista', coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 }, form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3 };
async function apri(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([p, rosso]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_G2588_ON: 1, __CPM_FIRMA1019: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 }); if (rosso) window.__CPM_NO_G3739 = 1; window.__CPM_SORTE3524 = false;
    try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    /* la scena si vede: tela grande senza velo e senza schermata d'attesa, fuori dalla preparazione (come pronta-3442) */
    window.__SI41 = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 300), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden'/* [giro 3562] i puntini di una scena pronta e nascosta non si vedono */ && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]')); return cv.length > 0 && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')); }; }, [P0, rosso]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(900);
  await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(), week = 18, cal = (P.calendar || []).map(m => ({ ...m })); for (const m of cal) if ((!m.type || m.type === 'league') && m.week < week) { m.played = true; m.result = { won: true, drew: false, homeScore: 1, awayScore: 0 }; }
    const g = cal.filter(m => m.played).length; C.patch({ week, calendar: cal, standings: P.standings.map((r, k) => ({ ...r, played: g, pts: r.id === P.club.id ? 30 : 34 - k, wins: 8, draws: 2, losses: 3, gf: 20, ga: 14, gd: 6 })) }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); });
  await page.evaluate(ROSSO39 => { window.__P = { mx: 0, n: 0, fine: 0 }; window.__X = ROSSO39 ? 0 : 1; window.__V = []; const m0 = _monta3739, a0 = apparecchia3900, w0 = _drena720; let fiato = 0; _drena720 = g => { fiato++; try { return w0(g); } finally { fiato--; } };
    _monta3739 = (g, h, t) => { if (!h.closest('[data-cpm="discorso2588"]')) return m0(g, h, t); const W = window.__P; let ora = 0; W.mx = W.n = 0; return m0({ next() { const t0 = performance.now(), r = g.next(); W.n++; if (window.__X && W.n === 12) { window.__X = 0; window.__XM = !r.done; setTimeout(() => { buttaScena3441('presidente'); delete window.__CPM_W3441.presidente; }, 0); } ora += performance.now() - t0; if (!fiato || r.done) { W.mx = Math.max(W.mx, ora); ora = 0; } if (r.done) W.fine++; return r; } }, h, t); };
    apparecchia3900 = o => { window.__S = o.scene; window.__V.push(new WeakRef(o.scene)); return a0(o); }; }, rosso);
  await sleep(900); for (let k = 0, liberi = 0; k < 12 && liberi < 2; k++) { const c = await page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0).pop(); if (!d) return 0; const q = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (q) q.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(500); }
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return { ctx, page, err, cdp };
}
const pronta = page => page.waitForFunction(() => { const W = window.__CPM_W3441 && window.__CPM_W3441.presidente; return W && W.pronta; }, null, { timeout: 90000, polling: 200 }).then(() => true).catch(() => false);
async function heap(cdp) { for (let i = 0; i < 3; i++) { await cdp.send('HeapProfiler.collectGarbage'); await sleep(400); } return (await cdp.send('Runtime.getHeapUsage')).usedSize / 1048576; }
async function braccio(rosso) {
  const { ctx, page, err, cdp } = await apri(rosso); const vai = page.locator('[data-cpm="pres2588-vai"]').first(); await vai.waitFor({ timeout: 20000 });
  if (!rosso) { await page.waitForFunction(() => window.__XM != null && window.__P.fine >= 1, null, { timeout: 60000, polling: 50 }).catch(() => {}); }/* buttata al dodicesimo pezzo: la Home la rimette in preparazione da sola */
  const arriva = await pronta(page), S = await page.evaluate(() => { const H = a => { let h = 7; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ Math.round(a[i] * 1000), 16777619); return (h >>> 0).toString(36); }, L = []; if (window.__S) window.__S.traverse(o => { if (!(o.isMesh || o.isPoints) || o.isSkinnedMesh) return; for (let p = o; p; p = p.parent) if (p.isBone || (p.userData && p.userData.chi240)) return; const A = o.geometry.attributes; if (A.position) L.push([o.type, o.name, A.position.count, H(A.position.array), A.color ? H(A.color.array) : ''].join(':')); }); return L.sort(); });
  const R = { P: await page.evaluate(() => ({ mx: Math.round(window.__P.mx), n: window.__P.n })), S, arriva, x: rosso ? null : await page.evaluate(() => ({ meta: window.__XM, fine: window.__P.fine, piene: window.__V.filter(r => { const s = r.deref(); return s && s.children.length > 0; }).length })), err, giri: [] };
  if (!rosso) for (let k = 0; k < 3; k++) {
    if (k) { await page.evaluate(() => { delete window.__CPM_W3441.presidente; window.__C41 = window.__V41 = 0; window.__CPM_CAREER.patch({ pres2588: undefined, regia2593: undefined }); }); await vai.waitFor({ timeout: 20000 }); if (!await pronta(page)) R.arriva = false; await sleep(500); }
    await page.evaluate(() => { addEventListener('click', () => { window.__C41 = performance.now(); const g = () => { if (window.__SI41()) { window.__O41 = window.__CPM_G2588.tScena; window.__V41 = performance.now(); } else requestAnimationFrame(g); }; requestAnimationFrame(g); }, { capture: true, once: true }); });
    await vai.scrollIntoViewIfNeeded().catch(() => {}); await vai.click({ timeout: 20000 }); await page.waitForFunction(() => window.__V41, null, { timeout: 90000, polling: 100 }); const g = await page.evaluate(() => ({ s: (window.__V41 - window.__C41) / 1000, o: window.__O41 }));
    await sleep(3000); await page.locator('[data-cpm="salta2588"]').first().click({ timeout: 20000 }); await page.evaluate(() => { window.__S = null; }); await sleep(4000); await page.waitForFunction(() => typeof _TURNO496 === 'undefined' || !_TURNO496.vivo, null, { timeout: 40000 }).catch(() => {});
    g.mb = await heap(cdp); g.piene = await page.evaluate(() => window.__V.filter(r => { const s = r.deref(); return s && s.children.length > 0; }).length); R.giri.push(g); }
  await ctx.close(); return R;
}
try { const v = await braccio(false), r = await braccio(true), err = [...v.err, ...r.err], G = v.giri;
  ok('T', v.arriva && r.arriva && !err.length && G.every(g => g.s <= TETTO && g.o < 1.5), `dal tocco alla scena ${G.map(g => g.s.toFixed(2)).join(' / ')} s (tetto ${TETTO}), orologio ${G.map(g => g.o).join(' / ')}${err.length ? ' · ' + err[0] : ''}`);
  ok('P', v.P.n > 15 && v.P.mx <= QUOTA * r.P.mx, `passo piu' lungo ${v.P.mx} ms su ${v.P.n} pezzi, in un colpo ${r.P.mx} ms`);
  ok('S', v.S.length > 15 && v.S.join() === r.S.join(), `sala: ${v.S.length}/${r.S.length} pezzi, diversi ${v.S.filter(q => !r.S.includes(q)).length} ${v.S.filter(q => !r.S.includes(q)).slice(0, 4).join(' ')}`);
  ok('X', v.x && v.x.meta && v.x.fine === 2 && v.x.piene === 1 && v.arriva, `buttata a meta' ${v.x && v.x.meta}, costruzioni finite ${v.x && v.x.fine}, sale piene ${v.x && v.x.piene} (solo quella nuova)`);
  ok('M', G.length === 3 && G.every(g => !g.piene) && G[2].mb - G[0].mb <= MB, `scene piene rimaste ${G.map(g => g.piene).join(' / ')}, memoria dopo ogni chiusura ${G.map(g => g.mb.toFixed(0)).join(' / ')} MB (crescita massima ${MB})`);
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS la cena si prepara a pezzi, si apre subito e lascia la memoria'); process.exit(ko.length ? 1 : 0);
