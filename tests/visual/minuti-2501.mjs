#!/usr/bin/env node
/* [giro 2501 · PO-2728] GUARDIANO minuti-2501 — «giochi poco: resti o vai?» si chiede una volta sola.
   A. Regole: le tre domande (procuratore che si fa avanti, momento «Giocare, a Ogni Costo», impulso del prestito) e la carta «È arrivato uno
      che gioca nel tuo ruolo» si aspettano. B. Settimane vere (step) con il momento reso certo (prob 1) e gli altri momenti gia' visti; nel braccio
      «momento» quella finestra e' aperta dal banco, nel resto esce da sola:
      risposta «resto» coi tasti veri, estate fino alla chiusura del mercato, poi salvataggio, pagina ricaricata e partita ripresa.
   Rosso: __CPM_NO_G2501 DEVE far uscire tutte e due le domande. Uso: node minuti-2501.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); }, ROSSO = '__CPM_NO_G2501';
const CLUB = { id: 'tor', n: 'FC Torino Santa Rita', a: 'TSR', p: 74, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' }, s = 67;
const AP = { campDone: true, presidentModalSeason: 4, jerseyNumSeason: 4, drawSeen: 4, mercatoSeen: 4, presentSeason: 4 };
const H = (n, m) => ({ season: n, club: CLUB.n, clubId: 'tor', matches: m, goals: 0, assists: 0, ovr: 65, league: 'Lega A' });
const SAVE = { name: 'Guardiano Minuti', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 1, weekLived: false, age: 24, ovr: s, tutorialDone: true, position: 'ATT', club: CLUB,
  stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s }, form: 66, morale: 60, fatigue: 10, coachTrust: 40, popularity: 25, value: 4, squadRole: 'riserva',
  contract: { duration: 3, wage: 9000, expiresAtSeason: 6 }, contractExpired: false, matchHistory: [], bankBalance: 90000, u18Seasons: 1, hasAgent: true, agent: { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 4, w: 1 } },
  agentCheckin: { due: false, s: 4, w: 1 }, history: [H(2, 6), H(3, 3)], worldMemory: [], rival: null, totalMatches: 40, totalGoals: 3, matches: 0, log: [], ...AP };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
const PAN = '[data-cpm="panchina2385-dialogo"]';
async function entra(page) {
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
}
const stato = (page) => page.evaluate((P) => { const p = window.__CPM_CAREER.snapshot(); const m = [...document.querySelectorAll('[role="dialog"]')].find(e => e.getAttribute('aria-label') === 'Giocare, a Ogni Costo');
  return { w: p.week, pan: !!document.querySelector(P), mom: !!m, due: !!(p.agentCheckin && p.agentCheckin.due), tema: (p.agentCheckin || {}).tema || null, p2385: p.panchina2385 || null, m2501: p.minuti2501 || null, dich: p.dich769 || null, lista: !!p.transferListed, fired: (p.momentsFired || []).includes('cm_lotta_prestito_giocare') }; }, PAN);
async function braccio(prima, flag) {
  const page = await browser.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2 }); await installCdnRoutes(page);
  const R = { prima, flag: flag || null, viste: [], err: [] }; page.on('pageerror', e => R.err.push(e.message.slice(0, 160)));
  await page.addInitScript(([pl, f]) => { if (f) window[f] = 1; window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [SAVE, flag]);
  await entra(page);
  R.fase = await page.evaluate((pr) => { const C = window.__CPM_CAREER; C.resolveOpening(); C.dismiss(); const M = window.__CPM_MOMENTS, id = 'cm_lotta_prestito_giocare'; M.find(m => m.id === id).prob = 1;
    C.patch({ squadRole: 'riserva', transferSaga: { season: 4, delivered: true, club: 'x' }, momentsFired: M.map(m => m.id).filter(x => x !== id) }); if (pr === 'momento') C.forceMoment(id); return window.__CPM_careerPhase(C.snapshot()); }, prima); await sleep(700);
  if (!flag && prima === 'agente') R.A = await page.evaluate(() => { const b = { ...window.__CPM_CAREER.snapshot(), week: 20, windowOfferUsed: false, offerta201: null, injured: false, injuryWeeks: 0, agentCheckin: { due: false }, panchina2385: null, minuti2501: null, dich769: null, impMem: {}, transferListed: false, squadRole: 'riserva', matches: 0 };
    const a = 3 * 38 + 20, M = window.__CPM_MOMENTS.find(m => m.id === 'cm_lotta_prestito_giocare'), I = window.__CPM_IMPULSES.find(m => m.id === 'wi_prestito_inverno');
    const f = (o) => { const p = { ...b, ...o }; return (panchinaAgente2385(p) ? 'A' : '-') + (M.trigger(p) ? 'M' : '-') + (I.cond(p) ? 'I' : '-') + (domandaMinuti2501(p, 'carta', 3) ? '-' : 'C'); };
    return { base: f({}), agenteInAttesa: f({ agentCheckin: { due: true, tema: 'panchina' } }), agenteResto: f({ panchina2385: { s: 4, r: 'resto', a: a - 2 } }), agenteVecchio: f({ panchina2385: { s: 3, r: 'resto', a: a - 30 } }), agenteSalvataggioVecchio: f({ panchina2385: { s: 4, r: 'resto' } }),
      momento: f({ minuti2501: { a: a - 4, r: 'resto' } }), momentoVecchio: f({ minuti2501: { a: a - 12, r: 'resto' } }), impulso: f({ impMem: { wi_prestito_inverno: { c: 1, a: a - 1 } } }), aVita: f({ vita2384: { id: 'tor', s: 3, a: a - 30 } }), altroImpulso: f({ impMem: { wi_nazionale_b: { c: 1, a: a - 1 } } }) }; });
  const guarda = async () => { const v = await stato(page); if (v.pan) R.viste.push('agente W' + v.w); if (v.mom) R.viste.push('momento W' + v.w); if (v.pan && v.mom) R.insieme = true; return v; };
  /* «resto» coi tasti veri, e si guarda che la finestra si chiuda */
  const resto = async (v) => { if (v.mom) await page.getByText('Resto e me lo prendo qui', { exact: false }).first().click(); else if (v.pan) await page.locator('[data-cpm="panchina2385-resto"]').click(); else return; await sleep(700); const d = await stato(page); if (v.mom ? d.mom : d.pan) R.aperta = true; R.restoDato = true; if (v.mom && d.pan) { R.viste.push('agente W' + d.w); await page.locator('[data-cpm="panchina2385-resto"]').click(); await sleep(600); } };
  if (prima === 'momento') { await sleep(500); const v = await guarda(); if (v.mom) { await page.screenshot({ path: 'out/minuti-2501-momento.png' }); await resto(v); } }
  for (let i = 0; i < 12; i++) { const w = (await stato(page)).w; if (w > 5) break;
    await page.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ squadRole: 'riserva', injured: false, injuryWeeks: 0 }); }); await sleep(100); await page.evaluate(() => { window.__CPM_CAREER.step(); }); await sleep(1400);
    /* le finestre delle altre cose si chiudono da banco, le due domande no */
    for (let k = 0; k < 4; k++) { const v = await guarda(); if (v.pan || v.mom) { if (!R.foto && !flag) { R.foto = 1; await page.screenshot({ path: `out/minuti-2501-${prima}.png` }); } await resto(v); continue; }
      if (v.due) (R.coda = R.coda || []).push(await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), F = window.__CPM_FILA1130 || {}; return { w: p.week, regola: !!panchinaAgente2385(p), dietro: Object.keys(F).filter(k => F[k]).join('+'), inf: !!p.injured, ruolo: p.squadRole, off: !!p.offerta201, usata: !!p.windowOfferUsed, dlg: [...document.querySelectorAll('[role="dialog"]')].map(e => e.innerText.replace(/\s+/g, ' ').slice(0, 70)) }; }));
      if (!v.due && !(await page.$('[role="dialog"]'))) break; await page.evaluate(() => { const C = window.__CPM_CAREER; try { C.scegli(0); } catch (e) {} C.dismiss(); if (((window.__CPM_FILA1130 || {}).interviewModal)) C.chiudi163(); /* un'intervista uscita a caso tiene in fila il procuratore finche' non la si chiude: 1 volta su 15 */ }); await sleep(600); } }
  /* il salvataggio: cio' che resta scritto, e la partita ripresa */
  await sleep(1500); await attendiSalvataggio543(page, { motivo: 'scelta sui minuti' }); const leggi = () => page.evaluate(() => { const g = JSON.parse(localStorage.getItem('cpm-v3') || '{}'), p = g.player || g; return { p2385: p.panchina2385 && p.panchina2385.r, m2501: p.minuti2501 && p.minuti2501.r, dich: p.dich769 && p.dich769.v, lista: !!p.transferListed, due: !!(p.agentCheckin && p.agentCheckin.due), w: p.week }; });
  R.salvato = await leggi(); if (!flag) { await entra(page); R.ripresa = await stato(page); }
  await page.close(); return R;
}
try {
  const [A, M] = await Promise.all([braccio('agente'), braccio('momento')]), X = await braccio('agente', ROSSO);
  for (const r of [A, M, X]) console.log((r.flag ? 'ROSSO ' : '') + r.prima + ' ' + JSON.stringify(r));
  const a = A.A || {};
  ok(a.base === 'AMIC' && a.altroImpulso === 'AMIC', 'A1: senza domande recenti possono parlare tutti');
  ok(a.agenteInAttesa === 'A---' && a.agenteResto === '----' && a.agenteSalvataggioVecchio === '----', 'A2: col procuratore che parla, o a cui hai gia\' detto «resto», gli altri tacciono');
  ok(a.momento === '-M-C' && a.impulso === '----', 'A3: dopo il momento o l\'impulso tacciono gli altri due');
  ok(a.agenteVecchio === 'AMIC' && a.momentoVecchio === 'AMIC', 'A4: dopo dodici settimane la domanda puo\' tornare');
  ok(a.aVita === '---C', 'A5: a chi ha firmato a vita non lo chiede nessuno');
  const n = (r, k) => r.viste.filter(x => x.startsWith(k)).length;
  ok(A.fase === 'lotta', 'il giocatore di prova e\' nella fase in cui il momento puo\' uscire');
  ok(n(A, 'agente') === 1 && !n(A, 'momento') && A.restoDato && !A.aperta, 'B1: parla il procuratore, «resto», e il momento non esce per tutto il mercato (' + A.viste + ')');
  ok(n(M, 'momento') === 1 && !n(M, 'agente') && M.restoDato && !M.aperta, 'B2: esce il momento, «resto», e il procuratore non lo richiede (' + M.viste + ')');
  ok(A.salvato.p2385 === 'resto' && A.salvato.dich === 'restare' && !A.salvato.lista && !A.salvato.due, 'C1: «resto» al procuratore e\' nel salvataggio');
  ok(M.salvato.m2501 === 'resto' && M.salvato.dich === 'restare' && !M.salvato.lista, 'C2: «resto» al momento e\' nel salvataggio');
  ok([A, M].every(r => r.ripresa && !r.ripresa.pan && !r.ripresa.mom && r.ripresa.dich && r.ripresa.dich.v === 'restare' && r.ripresa.w === r.salvato.w), 'C3: ricaricata la pagina la partita riprende da li\' e la domanda non torna');
  ok(![A, M, X].some(r => r.err.length), 'errori di pagina 0');
  ok(n(X, 'agente') > 0 && n(X, 'momento') > 0, 'rosso bocciato: escono tutte e due (' + X.viste + ')');
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\n✗ minuti-2501: ${fails.length} rossi` : '\n✓ minuti-2501 verde'); process.exit(fails.length ? 1 : 0);
