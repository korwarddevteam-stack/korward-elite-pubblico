#!/usr/bin/env node
/* [giro 2385 · PO-2612] GUARDIANO panchina-2385 — due stagioni senza giocare: il procuratore si fa avanti da solo.
   A. Regola: quando parla e quando tace. B. Settimana vera (step): la finestra si apre da sola; prestito → offerta vera in prestito dove
      parti titolare; cessione → lista e offerta; «resto» → non torna nella stessa stagione, torna in quella dopo.
   Rosso: __CPM_NO_G2385 (nessuna finestra) DEVE essere bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node panchina-2385.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const CLUB = { id: 'tor', n: 'FC Torino Santa Rita', a: 'TSR', p: 74, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' };
const AP = { campDone: true, presidentModalSeason: 4, jerseyNumSeason: 4, drawSeen: 4, mercatoSeen: 4, presentSeason: 4 };
const STORIA = (a, b, o = {}) => [{ season: 2, club: CLUB.n, clubId: 'tor', matches: a, goals: 0, assists: 0, ovr: 64, league: 'Lega A', ...o }, { season: 3, club: CLUB.n, clubId: 'tor', matches: b, goals: 0, assists: 0, ovr: 66, league: 'Lega A' }];
const salva = (over = {}) => { const s = 67; return { name: 'Guardiano Panca', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 2, weekLived: true, age: 21, ovr: s, tutorialDone: true, position: 'ATT',
  club: CLUB, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 66, morale: 60, fatigue: 10, coachTrust: 40, popularity: 30, value: 4, squadRole: 'riserva', transferListed: false, contract: { duration: 3, wage: 9000, expiresAtSeason: 6 }, contractExpired: false,
  matchHistory: [], bankBalance: 90000, u18Seasons: 1, hasAgent: true, agent: { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 4, w: 1 } },
  agentCheckin: { due: false, s: 4, w: 1 }, history: STORIA(6, 3), worldMemory: [], rival: null, totalMatches: 40, totalGoals: 8, matches: 0, log: [], ...AP, ...over }; };
fs.mkdirSync('out', { recursive: true });
const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser();
async function apri(player, flag) {
  const page = await browser.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2 });
  await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
  await page.addInitScript(([pl, f]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (f) window[f] = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [player, flag]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 });
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 });
  await sleep(900);
  await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} });
  await sleep(600);
  await page.evaluate((r) => { const C = window.__CPM_CAREER; try { C.dismiss(); } catch (e) {} C.patch(r); C.goTab('agente'); }, { squadRole: player.squadRole, week: player.week, history: player.history, transferSaga: { season: 4, delivered: true, club: 'x' } /* niente indiscrezione a caso (12% a settimana): con un club gia' mosso il procuratore tace, caso A2 */ });
  await sleep(1200);
  return { page, errors };
}
const clic = async (page, sel) => { const h = await page.$(sel); if (!h) return false; await h.scrollIntoViewIfNeeded(); await h.click(); await sleep(600); return true; };
const foto = (page, n) => page.screenshot({ path: `out/panchina-2385-${n}.png` }).catch(() => {});
const D = '[data-cpm="panchina2385-dialogo"]';
const stato = (page) => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { club: p.club.id, ris: p.panchina2385 || null, lista: !!p.transferListed, usata: !!p.windowOfferUsed, task: p.agentTask || null, due: !!(p.agentCheckin && p.agentCheckin.due), offerta: !!document.querySelector('[data-cpm="offerta23"]'), testo: ((document.querySelector('[data-cpm="offerta23"]') || {}).innerText || '').replace(/\s+/g, ' ').slice(0, 900) }; });
/* la settimana vera: si avanza finche' il procuratore parla (o il mercato chiude) */
async function avanza(page) { for (let i = 0; i < 14; i++) { if (await page.$(D)) return true; if ((await page.evaluate(() => window.__CPM_CAREER.snapshot().week)) > 5) return false;
  /* gia' in fila dietro un'altra finestra: si chiude quella, non si gioca un'altra settimana */
  if (!(await page.evaluate(() => (window.__CPM_CAREER.snapshot().agentCheckin || {}).due))) await page.evaluate(() => { window.__CPM_CAREER.step(); }); await sleep(700); if (await page.$(D)) return true; await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); try { C.chiudi163(); } catch (e) {} }); await sleep(400); } return !!(await page.$(D)); }
async function braccio(scelta, flag) {
  const { page, errors } = await apri(salva({ weekLived: false }), flag), R = {};
  if (!scelta || scelta === 'prestito') R.A = await page.evaluate(() => { const p = { ...window.__CPM_CAREER.snapshot(), week: 2, windowOfferUsed: false, transferSaga: null, offerta201: null, agentCheckin: { due: false } };
    const st = (a, b, o) => ({ history: [{ season: 2, clubId: 'tor', matches: a, league: 'Lega A', ...(o || {}) }, { season: 3, clubId: 'tor', matches: b, league: 'Lega A' }] }), v = (o) => !!panchinaAgente2385({ ...p, ...o });
    const wk = window.__CPM_CAREER.weeklyEconomyFields(p), sett = window.__CPM_CAREER.weeklyEconomyFields({ ...p, history: [] });
    return { si: { base: v({}), zero: v(st(0, 0)), limite: v(st(12, 12)), gennaio: v({ week: 20 }), fuoriRosa: v({ squadRole: 'primavera' }) },
      no: { chiuso: v({ week: 10 }), gioca: v(st(6, 24)), tredici: v(st(13, 3)), unaSola: v(st(28, 3)), primavera: v(st(6, 3, { league: 'Primavera 1' })), altroClub: v(st(6, 3, { clubId: 'mil' })), titolare: v({ squadRole: 'titolare' }), rotazione: v({ squadRole: 'rotazione' }), prestito: v({ loan: { x: 1 } }), infortunato: v({ injured: true, injuryWeeks: 4 }), senzaAgente: v({ hasAgent: false }), svincolato: v({ contractExpired: true }), giaDetto: v({ panchina2385: { s: 4, r: 'resto' } }), inLista: v({ transferListed: true }), clubGiaMosso: v({ transferSaga: { season: 4 } }) },
      dopo: !!panchinaAgente2385({ ...p, season: 5, panchina2385: { s: 4, r: 'resto' }, history: [{ season: 3, clubId: 'tor', matches: 3, league: 'Lega A' }, { season: 4, clubId: 'tor', matches: 0, league: 'Lega A' }] }),
      tema: wk.agentCheckin && wk.agentCheckin.tema, temaSenza: (sett.agentCheckin || {}).tema || null }; });
  R.vista = await avanza(page); if (!R.vista) { R.perche = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { w: p.week, ruolo: p.squadRole, inf: p.injured, saga: !!p.transferSaga, off201: !!p.offerta201, usata: !!p.windowOfferUsed, ci: p.agentCheckin, st: p.history.map(h => [h.season, h.clubId, h.matches]), regola: typeof panchinaAgente2385 === 'function' && !!panchinaAgente2385(p), fin: [...document.querySelectorAll('[role="dialog"]')].map(e => e.innerText.slice(0, 80)) }; }); R.errori = errors; await page.close(); return R; }
  await sleep(300); if (scelta === 'prestito') await foto(page, 'domanda');
  R.testo = await page.evaluate((d) => document.querySelector(d).innerText.replace(/\s+/g, ' '), D);
  R.fuori = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  await clic(page, `[data-cpm="panchina2385-${scelta}"]`);
  if (scelta === 'prestito') { await foto(page, 'club'); R.club = await page.evaluate(() => [...document.querySelectorAll('[data-cpm="panchina2385-club"]')].map(e => { const c = CLUBS.find(x => x.id === e.dataset.id); return { id: c.id, q: +quotaTitolare2383(window.__CPM_CAREER.snapshot(), c).toFixed(2) }; })); await clic(page, '[data-cpm="panchina2385-club"]'); }
  await sleep(900); await foto(page, scelta); R.dopo = await stato(page); R.chiusa = !(await page.$(D)); R.errori = errors; await page.close(); return R;
}
try {
  const [P, C, X, Z] = [...await Promise.all([braccio('prestito'), braccio('cessione')]), ...await Promise.all([braccio('resto'), braccio(null, '__CPM_NO_G2385')])];
  for (const [n, v] of [['PRESTITO', P], ['CESSIONE', C], ['RESTO', X], ['ROSSO', Z]]) console.log(n + ' ' + JSON.stringify(v));
  ok(Object.values(P.A.si).every(Boolean), 'A1: parla dopo due stagioni con al massimo 12 presenze, a mercato aperto');
  ok(Object.values(P.A.no).every(x => !x), 'A2: tace negli altri 15 casi (' + Object.keys(P.A.no).filter(k => P.A.no[k]).join(',') + ')');
  ok(P.A.dopo && P.A.tema === 'panchina' && P.A.temaSenza !== 'panchina', 'A3: torna la stagione dopo; nasce dal passaggio di settimana');
  ok(P.vista && C.vista && X.vista && /9 presenze/.test(P.testo || '') && !P.fuori, 'B1: la finestra si apre da sola giocando, e dice le presenze vere');
  ok(P.club && P.club.length && P.club.every(c => c.q >= 0.6) && P.dopo.offerta && /prestito/i.test(P.dopo.testo) && P.dopo.ris && P.dopo.ris.r === 'prestito' && P.dopo.usata && P.chiusa, 'B2: prestito → club dove parti titolare, offerta vera in prestito');
  ok(C.dopo && C.dopo.lista && C.dopo.task === 'cerca_offerte' && C.dopo.ris.r === 'cessione' && C.dopo.offerta && /Offerta: trasferimento definitivo/i.test(C.dopo.testo) && C.chiusa, 'B3: cessione → in lista e offerta definitiva, mai un prestito');
  ok(X.dopo && X.dopo.ris.r === 'resto' && !X.dopo.lista && !X.dopo.offerta && !X.dopo.due && X.chiusa, 'B4: resto → niente lista, niente offerta');
  ok(![P, C, X, Z].some(r => r.errori.length), 'errori di pagina 0');
  ok(!Z.vista && !Z.A.si.base, 'rosso bocciato (nessuna finestra)');
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\n✗ panchina-2385: ${fails.length} rossi` : '\n✓ panchina-2385 verde');
process.exit(fails.length ? 1 : 0);
