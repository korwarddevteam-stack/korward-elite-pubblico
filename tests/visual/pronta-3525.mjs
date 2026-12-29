#!/usr/bin/env node
/* [giro 3525 · PO-3752, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] LA FESTA CON LA SQUADRA (titolo, promozione,
   salvezza) E' PRONTA QUANDO SI TOCCA «Festeggia». Il riquadro resta sulla Home: lo spogliatoio in festa si monta intanto dietro.
   COME MISURA, carriera vera, processore CPU volte piu' lento, tocco vero, orologio della pagina.
     F · dal tocco alla scena senza velo al massimo TETTO secondi · la festa comincia dall'inizio · muta finche' si prepara, musica al tocco · le scritte e la foto del diario arrivano ·
         a festa finita non resta nessuna tela · la Home mentre si prepara resta ferma al massimo MASSIMO ms
     R · girare fra le schede non la smonta (giro 3692); quando la festa non e' piu' dovuta si smonta
   Uso: npm run pronta-3525 [-- --solo=F|R] · CPM_ROSSO=1 (__CPM_NO_G3525) deve bocciare il tempo, e solo quello. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), MASSIMO = +(process.env.CPM_MASSIMO || 1500), TETTO = +(process.env.CPM_TETTO || 1.5), FOTO = process.env.CPM_FOTO || '';
const SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7), ko = [], srv = await startServer(), b = await launchBrowser(); let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const P0 = { name: 'Giro Festa', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 3, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista', coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 }, form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3 };
async function apri() {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(), err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([p, rosso]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_FESTA387: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1 }); if (rosso) window.__CPM_NO_G3525 = 1;
    try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: p })); } catch (e) {}
    window.__L41 = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L41.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    /* la scena si vede: tela grande senza velo e senza schermata d'attesa, fuori dalla preparazione (come pronta-3442) */
    window.__SI41 = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 300), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > .5 && !e.closest('[data-pronta3441="attesa"]')); return cv.length > 0 && !veli.length && cv.some(c => !/brightness\(0\)/.test(c.style.filter || '')); }; }, [P0, ROSSO]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await page.locator('button,[role=button]').filter({ hasText: /Continua/i }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(900);
  /* il titolo e' gia' matematico: tutte le giornate di campionato giocate e vinte (come festa-387) */
  await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(), lega = m => m && (!m.type || m.type === 'league'), cal = (P.calendar || []).map(m => lega(m) ? { ...m, played: true, result: '2-0' } : m), n = cal.filter(lega).length;
    C.patch({ calendar: cal, standings: (P.standings || []).map(c => c.id === P.club.id ? { ...c, played: n, wins: n, gf: 2 * n, gd: 2 * n, pts: 3 * n } : { ...c, played: n, losses: n, ga: 2, gd: -2, pts: 0 }) }); for (const f of ['resolveOpening', 'dismiss']) try { C[f](); } catch (e) {} C.goTab('dashboard'); });
  await sleep(900); for (let k = 0, liberi = 0; k < 12 && liberi < 2; k++) { const c = await page.evaluate(() => { const d = [...document.querySelectorAll('[role="dialog"]')].filter(x => x.offsetWidth > 0).pop(); if (!d) return 0; const q = [...d.querySelectorAll('button')].filter(x => !x.disabled && x.offsetWidth > 0).pop(); if (q) q.click(); return 1; }); liberi = c ? 0 : liberi + 1; await sleep(500); }
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); return { ctx, page, err };
}
const tele = page => page.evaluate(() => ({ feste: document.querySelectorAll('[data-festa882]').length, vive: [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 300).length, el: document.querySelectorAll('[data-pronta3441]').length, tele: [...document.querySelectorAll('canvas')].filter(c => c.getBoundingClientRect().height > 300).length }));
const musica = page => page.evaluate(() => (window.__CPM_FES882A || {}).chieste | 0);
const prepara = page => ROSSO ? sleep(20000) : page.waitForFunction(() => { const W = window.__CPM_W3441 && window.__CPM_W3441.festa; return W && W.pronta; }, null, { timeout: 90000, polling: 200 }).catch(() => {});
async function festa() {
  const { ctx, page, err } = await apri(), vai = page.getByRole('button', { name: /Festeggia con la squadra/ }).first(); await vai.waitFor({ timeout: 20000 }); await prepara(page);
  const W = await page.evaluate(() => window.__CPM_W3441 && window.__CPM_W3441.festa), mx = W ? await page.evaluate(([da, a]) => Math.max(0, ...window.__L41.filter(x => x[0] >= da && x[0] < a).map(x => x[1])), [W.t0, W.pronta || 1e12]) : 0, m0 = await musica(page); await sleep(600);
  await page.evaluate(() => { addEventListener('click', () => { if (window.__C41) return; window.__C41 = performance.now(); const g = () => { if (window.__SI41()) { window.__O41 = (window.__CPM_G854 || {}).tScena; window.__V41 = performance.now(); } else requestAnimationFrame(g); }; requestAnimationFrame(g); }, true); });
  await vai.scrollIntoViewIfNeeded().catch(() => {}); await vai.click({ timeout: 20000 }); await page.waitForFunction(() => window.__V41, null, { timeout: 60000, polling: 50 });
  const R = await page.evaluate(() => ({ s: (window.__V41 - window.__C41) / 1000, o: window.__O41, corpi: (window.__CPM_G854 || {}).corpi, scena: (window.__CPM_G854 || {}).scena })); console.log('  dati', JSON.stringify({ W, mx, m0, R }));
  ok('F tempo', R.s <= TETTO, `dal tocco alla festa ${R.s.toFixed(2)} s (tetto ${TETTO})`);
  if (!ROSSO) { ok('F fermi', !!W && mx <= MASSIMO, `Home ferma al massimo ${mx} ms mentre si prepara (tetto ${MASSIMO})`); ok('F inizio', R.o != null && R.o < 1, `comincia dall'inizio (orologio ${R.o})`); }
  ok('F muta', m0 === 0, `musica chiesta prima del tocco ${m0} volte`); await sleep(1500); if (FOTO) await page.screenshot({ path: `${FOTO}/festa-${ROSSO ? 'rosso' : 'verde'}.png` }); const m1 = await musica(page); ok('F musica', m1 === 1, `musica chiesta ${m1} volta a festa aperta`);
  await page.waitForFunction(() => window.__CPM_FINE387, null, { timeout: 60000 }); await sleep(2500); const D = await tele(page), P = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { cel: p.titleCelebSeason === p.season, foto: (p.diary || []).some(e => /Campioni/.test(e.headline || '') && String(e.foto || '').startsWith('data:image/')) }; });
  ok('F effetti', P.cel && P.foto, `titolo festeggiato e foto nel diario ${JSON.stringify(P)}`); ok('F chiusa', D.vive === 0 && D.feste === 0, `dopo la festa ${JSON.stringify(D)}`)/* il discorso del presidente puo' gia' prepararsi dietro: non e' un resto della festa */; if (err.length) ok('F errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
async function rimandata() {
  const { ctx, page, err } = await apri(); await page.waitForFunction(() => document.querySelector('[data-pronta3441="attesa"] canvas'), null, { timeout: 60000 });
  const ch = () => page.evaluate(() => _PR3441.has('festa')); await page.waitForFunction(() => _PR3441.has('festa'), null, { timeout: 60000 });
  await page.evaluate(() => window.__CPM_CAREER.goTab('profile')); await sleep(2500); const resta = await ch(); ok('R scheda', resta, `[giro 3692] guardando il Profilo la festa resta pronta: ${resta}`);
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ titleCelebSeason: C.snapshot().season }); }); await sleep(2500); const via = !(await ch()); ok('R smontata', via, `festa non piu' dovuta, smontata: ${via}`); if (err.length) ok('R errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
try { for (const [k, f] of [['F', festa], ['R', rimandata]]) if ((!SOLO || SOLO === k) && !(ROSSO && k === 'R')) await f();
  if (ROSSO) { ec = ko.join() === 'F tempo' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso F tempo, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il giro 3525 si aspetta a festa aperta'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] la festa con la squadra e\' pronta quando si tocca'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
