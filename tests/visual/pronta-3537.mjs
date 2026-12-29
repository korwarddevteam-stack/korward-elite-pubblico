#!/usr/bin/env node
/* [giro 3537 · PO-3764, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] LA CONSEGNA DELLA FASCIA SI APRE SUBITO.
   La card «Nuovo capitano» aspetta nella Home: intanto lo spogliatoio si monta di nascosto. Carriera vera (come fascia-434), HOME secondi di Home, processore CPU volte piu' lento:
     A · dal tocco allo spogliatoio che si vede al massimo TETTO secondi, tutto lo schermo
     B · intanto la Home resta davanti, senza puntini d'attesa
     C · la scena e' quella giusta (fascia, 7 corpi o piu') e parte dall'inizio; chiusa con «Salta» non resta niente, la fascia e' consegnata e la card sparisce
   Uso: npm run pronta-3537 · CPM_ROSSO=1 (__CPM_NO_G3537) deve bocciare A. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', CPU = +(process.env.CPM_CPU || 2), HOME = +(process.env.CPM_HOME || 40), TETTO = +(process.env.CPM_TETTO || 2), FOTO = process.env.CPM_FOTO || '';
const CLUB = { id: 'ata', n: 'FC Bergamo', a: 'BRG', p: 78, c: '#1d4ed8', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' };
const stagioni = (n, da) => Array.from({ length: n }, (_, k) => ({ season: da + k, club: CLUB.n, clubId: CLUB.id, matches: 31, goals: 9, assists: 4 }));
const voti = (v) => Array.from({ length: 8 }, (_, k) => ({ season: 9, week: 10 + k, opponent: 'X', homeScore: 1, awayScore: 0, goals: 0, assists: 0, rating: v }));
const BASE = { name: 'Giro Fascia', nation: 'Italia', avatarId: 2, proStatus: 'pro', season: 9, week: 12, age: 22, ovr: 76, tutorialDone: true, club: CLUB, jerseyNum: 8, position: 'Centrocampista',
  coach: { name: 'Carlo Bruni', style: 'Bilanciato' }, history: stagioni(2, 7), matches: 10, matchHistory: voti(6.6), teamChemistry: 55, isCaptain: false,
  stats: { 'velocità': 76, tecnica: 76, fisico: 76, 'mentalità': 76, tiro: 76, passaggio: 76, dribbling: 76, posizionamento: 76 },
  form: 70, morale: 70, fatigue: 10, popularity: 50, coachTrust: 70, contract: { duration: 3, wage: 9000, expiresAtSeason: 11 }, bankBalance: 300000, diary: [] };
const BANDIERA = { age: 33, history: stagioni(7, 2), matches: 11, matchHistory: voti(7.6), teamChemistry: 88, coachTrust: 88 };
const ko = [], ok = (l, c, t) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + t); }; let ec = 1; const srv = await startServer(), b = await launchBrowser();
try { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(), pe = []; await installCdnRoutes(pg); pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await pg.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_FASCIA434 = 1; if (r) window.__CPM_NO_G3537 = 1; localStorage.setItem('cpm-intro-seen', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, [{ ...BASE, ...BANDIERA }, ROSSO]);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await pg.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1200);
  await pg.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await pg.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
  await pg.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ week: (C.snapshot().week || 12) + 1 }); }); await sleep(1500); await pg.evaluate(() => { window.__CPM_CAREER.dismiss && window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('dashboard'); });
  const card = pg.locator('[data-cpm="fascia434-card"]'); await card.waitFor({ timeout: 10000 });
  const cdp = await pg.context().newCDPSession(pg); await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU });
  await pg.evaluate(() => { const d = '[data-pronta3441="attesa"]', T = window.__T37 = { c: 0, v: 0, puntini: 0, coperta: 0, n: 0 }, g = () => { requestAnimationFrame(g); if (T.v) return; const e = [...document.querySelectorAll('[data-fascia434="1"]')].find(x => !x.closest(d)), att = [...document.querySelectorAll('[data-att2756],.a1029v')].some(x => { const q = getComputedStyle(x); return !x.closest(d) && q.display !== 'none' && q.visibility !== 'hidden' && +q.opacity > .5; });
    if (!e) { if (!T.c) { T.n++; if (att) T.puntini++; const p = document.elementFromPoint(190, 380); if (!p || p.closest('[data-pronta3441]')) T.coperta++; } return; }
    const c = e.querySelector('canvas'), G = window.__CPM_G854; if (c && !att && G && G.pronta && !/brightness\(0\)/.test(c.style.filter || '')) { T.v = performance.now(); T.s0 = G.tScena; const r = c.getBoundingClientRect(); T.tela = [Math.round(r.width), Math.round(r.height)]; } }; requestAnimationFrame(g);
    document.addEventListener('click', ev => { if (ev.target.closest('[data-cpm="fascia434-card"]') && !T.c) T.c = performance.now(); }, true); });
  await sleep(HOME * 1000); const W = await pg.evaluate(() => (window.__CPM_W3441 || {}).fascia || null); if (FOTO) await pg.screenshot({ path: `${FOTO}/home.png` });
  for (let k = 0; k < 4 && await pg.$('[role=dialog]'); k++) { await pg.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(500); }/* un evento della settimana puo' coprire la card */
  await card.getByRole('button', { name: /Vai nello spogliatoio/ }).first().click({ timeout: 8000 }); await pg.waitForFunction(() => window.__T37.v, null, { timeout: 100000, polling: 100 });
  const T = await pg.evaluate(() => window.__T37); await sleep(3000); if (FOTO) await pg.screenshot({ path: `${FOTO}/fascia.png` });
  ok('A', T.v - T.c <= TETTO * 1000 && T.tela[0] === 384 && T.tela[1] === 758, `dal tocco allo spogliatoio ${((T.v - T.c) / 1000).toFixed(2)} s (tetto ${TETTO}), tela ${T.tela}, preparato ${W && W.pronta ? ((W.pronta - W.t0) / 1000).toFixed(1) + ' s' : 'no ' + JSON.stringify([W, Math.round(T.c)])}`);
  if (!ROSSO) ok('B', T.n > 20 && !T.puntini && !T.coperta, `fotogrammi ${T.n}, puntini ${T.puntini}, coperta ${T.coperta}`);
  const S = await pg.evaluate(() => { const G = window.__CPM_G854 || {}; return { scena: G.scena, corpi: G.corpi, err: G.errore || null, tele: [...document.querySelectorAll('[data-fascia434="1"]')].length }; });
  await pg.locator('[data-fascia434="1"]').getByText(/Salta/).first().click({ timeout: 8000 }); await sleep(2500);
  const D = await pg.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { scena: document.querySelectorAll('[data-fascia434="1"]').length, resti: document.querySelectorAll('[data-pronta3441]').length, card: document.querySelectorAll('[data-cpm="fascia434-card"]').length, vista: !!(p.fascia434 && p.fascia434.vista) }; });
  ok('C', S.scena === 'fascia' && S.corpi >= 7 && !S.err && S.tele === 1 && T.s0 < 1.5 && !D.scena && !D.resti && !D.card && D.vista, `${JSON.stringify(S)} inizio a ${T.s0} s, dopo ${JSON.stringify(D)}`); if (pe.length) ok('errori', false, pe.slice(0, 3).join(' | '));
  if (ROSSO) { ec = ko.join() === 'A' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso A, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] senza il 3537 lo spogliatoio si monta solo dopo il tocco'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] la consegna della fascia si apre subito'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).replace(/[\s\S]*?(?=<[^\n]*intercepts)/, "").slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
