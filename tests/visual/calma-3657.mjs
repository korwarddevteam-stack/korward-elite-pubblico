#!/usr/bin/env node
/* [giro 3657 · PO-3884, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi»] CHI TOCCA DOPO POCHI SECONDI DI HOME
   TROVA LA SCENA PIU' AVANTI. Telefono 384x758, processore CPU volte piu' lento, SECONDO avvio del gioco (dischi gia' pieni): Continua · poi si tocca a TOCCO secondi.
     A · la preparazione comincia entro PARTE secondi da «Continua» (prima 3,6 s di calma + il giro del richiedente)
     B · dal tocco alla scena senza velo: stampato, con tetto TETTO
     C · la Home, prima del tocco, non si ferma piu' di MASSIMO ms di fila (lo stesso tetto di pronta-3525)
   Due scene: festa (festa del titolo) e stampa (conferenza prima della partita importante).
   Uso: npm run calma-3657 [-- --solo=festa|stampa] · CPM_ROSSO=1 (__CPM_NO_G3657) deve fallire A in tutte e due, mai C. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), TOCCO = +(process.env.CPM_TOCCO || 6), MASSIMO = 1500, TETTO = +(process.env.CPM_TETTO || 6), PARTE = { festa: 3.2, stampa: 3.2 };
const SOLO = (process.argv.find(a => a.startsWith('--solo=')) || '').slice(7), ko = new Set(), srv = await startServer(), b = await launchBrowser();
const ok = (l, c, m) => { if (!c) ko.add(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 76, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const FESTA = { phase: 'career', player: { name: 'Giro Festa', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 3, week: 3, age: 23, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista', coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: [], matches: 14, matchHistory: [], teamChemistry: 55, goals: 6, assists: 2,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 }, form: 70, morale: 60, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 5 }, bankBalance: 300000, diary: [], sagas: {},
  campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3, agentCheckin: 3 } };
const STAMPA = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))); { const pl = STAMPA.player || STAMPA, A = { ars: 66, new: 64 }; for (const t of pl.standings || []) if (A[t.id] != null) { t.pts = A[t.id]; t.gd = Math.max(t.gd, 30); } }
async function prova(k) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }), page = await ctx.newPage(), err = []; await installCdnRoutes(ctx); page.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_DISCO3034: 1, __CPM_FESTA387: 1, __CPM_FIS_APERTE: 1, __CPM_NO_G912: 1, __CPM_SORTE3524: false }, r ? { __CPM_NO_G3657: 1 } : {});
    try { localStorage.setItem('cpm-intro-seen', '1'); if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', s); } catch (e) {}
    window.__L = []; try { new PerformanceObserver(l => l.getEntries().forEach(e => window.__L.push([Math.round(e.startTime), Math.round(e.duration)]))).observe({ entryTypes: ['longtask'] }); } catch (e) {}
    window.__SI = () => { const cv = [...document.querySelectorAll('canvas')].filter(c => !c.closest('[data-pronta3441="attesa"]') && c.getBoundingClientRect().height > 200), veli = [...document.querySelectorAll('[data-att2756],[data-att1175a],[data-cpm="attesa233"],.a1029v')].filter(e => !e.closest('[data-pronta3441="attesa"]') && getComputedStyle(e).display !== 'none' && +getComputedStyle(e).opacity > 0.05); return cv.length > 0 && !veli.length && !(typeof _veloAttivo1029 === 'function' && _veloAttivo1029()); };
  }, [JSON.stringify(k === 'festa' ? FESTA : STAMPA), ROSSO]);
  const su = () => page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  const continua = async () => { await sleep(1500); const t = await page.evaluate(() => performance.now()); await page.locator('button,[role=button]').filter({ hasText: /Continua/ }).first().click({ timeout: 20000 }); await page.waitForFunction(() => window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(500); await page.evaluate(() => { for (const f of ['resolveOpening', 'dismiss']) try { window.__CPM_CAREER[f](); } catch (e) {} }); return t; };
  const pronta = () => page.waitForFunction(k => { const W = window.__CPM_W3441 && window.__CPM_W3441[k]; return W && W.pronta; }, k, { timeout: 60000, polling: 200 }).catch(() => {});
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await su(); await continua();
  /* il titolo e' gia' matematico (come pronta-3525) */
  if (k === 'festa') await page.evaluate(() => { const C = window.__CPM_CAREER, P = C.snapshot(), lega = m => m && (!m.type || m.type === 'league'), cal = (P.calendar || []).map(m => lega(m) ? { ...m, played: true, result: '2-0' } : m), n = cal.filter(lega).length; C.patch({ calendar: cal, standings: (P.standings || []).map(c => c.id === P.club.id ? { ...c, played: n, wins: n, gf: 2 * n, gd: 2 * n, pts: 3 * n } : { ...c, played: n, losses: n, ga: 2, gd: -2, pts: 0 }) }); });
  await pronta(); await sleep(1500);
  await page.reload({ waitUntil: 'load', timeout: 120000 }); await su(); const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU }); const tc = await continua();
  await page.waitForFunction(t => performance.now() >= t, tc + TOCCO * 1000, { timeout: 60000, polling: 50 });
  if (k === 'festa') await page.getByRole('button', { name: /Festeggia con la squadra/ }).first().scrollIntoViewIfNeeded().catch(() => {});
  const W = await page.evaluate(k => ({ w: (window.__CPM_W3441 || {})[k] || null, L: window.__L, ora: performance.now() }), k);
  await page.evaluate(() => { window.__C = performance.now(); const g = () => { if (window.__SI()) window.__V = performance.now(); else requestAnimationFrame(g); }; setTimeout(() => requestAnimationFrame(g), 60); });
  if (k === 'festa') await page.getByRole('button', { name: /Festeggia con la squadra/ }).first().click({ timeout: 20000 }); else await page.evaluate(() => window.__CPM_CAREER.playMatch(true));
  await page.waitForFunction(() => window.__V, null, { timeout: 60000, polling: 50 }).catch(() => {});
  const s = await page.evaluate(() => window.__V ? (window.__V - window.__C) / 1000 : 99), parte = W.w ? (W.w.t0 - tc) / 1000 : 99, F = W.L.filter(x => x[0] > tc + 1500 && x[0] < W.ora).map(x => x[1]), mx = Math.max(0, ...F);
  ok(`A ${k}`, parte <= PARTE[k], `la preparazione comincia ${parte.toFixed(1)} s dopo «Continua» (tetto ${PARTE[k]})`);
  ok(`B ${k}`, s <= TETTO, `toccata a ${TOCCO} s, si vede dopo ${s.toFixed(2)} s (tetto ${TETTO}); al tocco era ${W.w && W.w.pronta ? 'pronta' : 'a metà'}`);
  ok(`C ${k}`, F.length > 0 && mx <= MASSIMO, `fermo più lungo della Home ${mx} ms, in tutto ${F.reduce((a, x) => a + x, 0)} ms (tetto ${MASSIMO})`);
  if (err.length) ok(`errori ${k}`, false, err[0]); await ctx.close();
}
const S = ['festa', 'stampa'].filter(k => !SOLO || k === SOLO); for (const k of S) await prova(k).catch(e => ok(`giro ${k}`, false, String(e).slice(0, 200)));
await b.close(); srv.close(); const atteso = ROSSO ? S.every(k => ko.has('A ' + k)) && ![...ko].some(x => /^[C]|errori|giro/.test(x)) : !ko.size;
console.log(`${atteso ? 'PASS' : 'FAIL'} [${ROSSO ? 'rosso' : 'verde'}] la preparazione parte presto`); process.exit(atteso ? 0 : 1);
