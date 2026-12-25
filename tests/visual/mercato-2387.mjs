#!/usr/bin/env node
/* [giro 2387 · PO-2614] GUARDIANO mercato-2387 — una parola sola: chi ha detto «resto» o «a vita» non si sente proporre di andarsene.
   A. Regole pure: quando il procuratore tace e quando torna a parlare. B. Estate giocata settimana per settimana con gli handler veri e i
   tasti veri, procuratore pronto a parlare a ogni settimana: «a vita» firmato con pista, ricerca e lista aperte · «Resto e mi gioco il
   posto» · cessione · prestito. Mai due finestre con contenuto insieme. Rosso: __CPM_NO_G2387 DEVE dare le proposte contraddittorie.
   Uso: node mercato-2387.mjs   (CPM_INTERO=1 = anche la finestra d'inverno, con il diario di ogni settimana: li' si
   giudicano solo le finestre doppie, perche' «resto» detto in estate vale dodici settimane e a gennaio la domanda sul cuore puo' tornare) */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'tor', n: 'FC Torino Santa Rita', a: 'TSR', p: 74, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' };
const AP = { campDone: true, presidentModalSeason: 6, jerseyNumSeason: 6, drawSeen: 6, mercatoSeen: 6, presentSeason: 6 }, s = 72;
const H = (n, m) => ({ season: n, club: CLUB.n, clubId: 'tor', matches: m, goals: 0, assists: 0, ovr: 70, league: 'Lega A' });
const SAVE = { name: 'Prova Mercato', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 6, week: 1, weekLived: false, age: 28, ovr: s, tutorialDone: true, position: 'ATT', club: CLUB,
  stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s }, form: 66, morale: 60, fatigue: 10, coachTrust: 56, popularity: 40, value: 4, squadRole: 'riserva',
  contract: { duration: 2, wage: 9000, expiresAtSeason: 7 }, contractExpired: false, matchHistory: [], bankBalance: 90000, u18Seasons: 1, hasAgent: true, agent: { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 5, w: 20 } },
  agentCheckin: { due: false, s: 5, w: 20 }, history: [H(3, 20), H(4, 6), H(5, 3)], fanLegend: [{ clubId: 'tor', clubName: CLUB.n, seasons: 4, goals: 3, matches: 40 }], worldMemory: [], rival: null, totalMatches: 90, totalGoals: 12, matches: 0, log: [], ...AP };
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
async function caso(nome, flag) {
  const E = { nome, flag: flag || null, dopo: [], doppie: [], firma: null, risposta: false };
  const page = await browser.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page); const L = [], err = [];
  page.on('pageerror', e => err.push(e.message.slice(0, 160)));
  await page.addInitScript(([pl, f]) => { if (f) window[f] = 1; window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [SAVE, flag]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {} await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  const cuore = await page.evaluate(() => { const C = window.__CPM_CAREER; C.resolveOpening(); C.dismiss(); const p = C.snapshot(); const c = CLUBS.filter(x => !x.isU18 && x.id !== p.club.id && x.lg === 'Lega A' && valutaClubAgente(p, x.id).esito === 'si').sort((a, b) => b.p - a.p)[0];
    C.patch({ cuoreClub: c && c.id, squadRole: 'riserva', transferSaga: { season: 6, delivered: true, club: 'x' } }); C.goTab('agente'); return c && c.n; }); await sleep(900);
  const clic = async (t) => { const r = await page.evaluate((t) => { const v = [...document.querySelectorAll('[data-cpm="' + t + '"]')].find(x => x.offsetParent !== null && !x.disabled); if (!v) return false; v.scrollIntoView({ block: 'center' }); v.click(); return true; }, t); await sleep(700); return r; };
  const vede = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const vis = [...document.querySelectorAll('[role="dialog"],.cpm-velo150')].filter(e => e.getClientRects().length && !e.parentElement.closest('[role="dialog"],.cpm-velo150'));
    return { w: p.week, fin: vis.filter(e => e.innerText.trim()).map(e => (e.querySelector('[data-cpm="panchina2385-dialogo"]') ? 'PANCHINA ' : e.querySelector('[data-cpm="offerta23"]') || e.matches('[data-cpm="offerta23"]') ? 'OFFERTA ' : '') + e.innerText.replace(/\s+/g, ' ').slice(0, 170)), tema: p.agentCheckin && p.agentCheckin.due ? (p.agentCheckin.tema || 'ordinario') : null, lista: !!p.transferListed, task: p.agentTask || null, pista: p.pistaAgente ? p.pistaAgente.tipo : null, usata: !!p.windowOfferUsed, vita: !!p.vita2384, dur: p.contract.duration, saga: p.transferSaga ? (p.transferSaga.delivered ? 'chiusa' : 'aperta') : null, off201: !!p.offerta201, vol: window.__CPM_VOL769(p).vol, cuoreAg: !!cuoreAgente2278(p), panAg: !!panchinaAgente2385(p), club: p.club.n }; });
  const nota = async (m) => L.push(m + ' ' + JSON.stringify(await vede()));
  if (nome === 'vita') { await page.evaluate(() => window.__CPM_CAREER.patch({ pistaAgente: { tipo: 'cuore', id: window.__CPM_CAREER.snapshot().cuoreClub, lg: 'Lega A', s: 5, w: 30 }, transferListed: true, agentTask: 'cerca_offerte' })); await sleep(500);
    const a = await clic('agente-chiedi-vita'); await nota('tasto vita ' + a); L.push('firma ' + await clic('vita-firma')); await nota('dopo firma'); E.firma = await vede(); E.no = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return valutaClubAgente(p, p.cuoreClub); }); await page.evaluate(() => { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.goTab('agente'); }); await sleep(600);
    L.push('tasti rimasti: ' + await page.evaluate(() => [...document.querySelectorAll('[data-cpm^="agente-"]')].filter(e => e.tagName === 'BUTTON').map(e => e.dataset.cpm).join(','))); }
  const giro = async (fino) => { for (let i = 0; i < 40; i++) {
    const w0 = await page.evaluate(() => window.__CPM_CAREER.snapshot().week); if (w0 > fino) break;
    await page.evaluate((r) => { const C = window.__CPM_CAREER, p = C.snapshot(); C.patch({ squadRole: r, injured: false, injuryWeeks: 0, ...(p.agentCheckin && p.agentCheckin.due ? {} : { agent: { ...p.agent, lastCheckin: { s: 5, w: 20 } } }) }); }, 'riserva'); await sleep(120);
    await page.evaluate(() => { window.__CPM_CAREER.step(); }); await sleep(900);
    const v = await vede(); if (v.fin.length || v.tema) L.push(JSON.stringify(v)); if (v.fin.length > 1) { L.push('!!! PIU\' FINESTRE'); E.doppie.push(v.fin.map(x => x.slice(0, 40)).join(' + ')); }
    if (v.w <= 6 && (nome === 'vita' || E.risposta)) for (const x of v.fin) { if (x.startsWith('PANCHINA')) E.dopo.push('panchina W' + v.w); if (/^La squadra del cuore/.test(x)) E.dopo.push('cuore W' + v.w); }
    /* risposte al procuratore coi pulsanti veri */
    if (v.fin.some(x => x.startsWith('PANCHINA'))) { const r = nome === 'vita' ? 'resto' : nome; L.push('→ ' + r + ' ' + await clic('panchina2385-' + (r === 'cuore' ? 'resto' : r))); if (r === 'prestito') await clic('panchina2385-club'); await nota('dopo risposta'); E.risposta = true; }
    await page.evaluate(() => { const C = window.__CPM_CAREER; try { C.scegli(0); } catch (e) {} }); await sleep(150);
    if (/OFFERTA/.test((await vede()).fin.join())) { L.push('offerta rifiutata ' + await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter(x => x.offsetParent && /^\s*(❌ )?rifiut/i.test(x.innerText)).pop(); if (b) b.click(); return !!b; })); await sleep(500); }
    await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); C.chiudi163(); for(const b of [...document.querySelectorAll('button')].filter(x=>x.offsetParent&&/^\s*(avanti|continua|chiudi|ho capito|grazie|resto qui)\s*→?\s*$/i.test(x.innerText)&&x.closest('.cpm-velo150,[role="dialog"]')))b.click(); }); await sleep(350);
    const q = await vede(); if (q.tema) { if (q.w <= 6 && (nome === 'vita' || E.risposta) && q.fin.some(x => /^La squadra del cuore/.test(x)) && !E.dopo.includes('cuore W' + q.w)) E.dopo.push('cuore W' + q.w); L.push('CONFRONTO ' + JSON.stringify(q)); await page.evaluate(() => { const C = window.__CPM_CAREER, p = C.snapshot(); C.patch({ agentCheckin: { due: false, s: p.season, w: p.week } }); }); await sleep(300); }
  } };
  await giro(6); if (process.env.CPM_INTERO) { await page.evaluate(() => window.__CPM_CAREER.patch({ week: 18, weekLived: false, windowOfferUsed: false })); await sleep(500); L.push('--- inverno'); await giro(24); }
  if (nome === 'vita' && !flag) E.A = await page.evaluate(() => { const b = { ...window.__CPM_CAREER.snapshot(), week: 2, season: 6, windowOfferUsed: false, transferSaga: null, offerta201: null, transferListed: false, pistaAgente: null, squadRole: 'riserva', loan: null, injured: false, injury: null, injuryWeeks: 0, impMem: {}, vita2384: null, dich769: null, cuoreChiesto: null, panchina2385: null, agent: { name: 'M', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 5, w: 20 }, memory: null }, contract: { duration: 3, wage: 9000, expiresAtSeason: 8 } };
    const a = 5 * 38 + 2, id = b.club.id, f = (o) => { const p = { ...b, ...o }; return (panchinaAgente2385(p) ? 'P' : '-') + (cuoreAgente2278(p) ? 'C' : '-') + (['si', 'nonora'].includes(valutaClubAgente(p, p.cuoreClub).esito) ? 'T' : '-'); };
    return { base: f({}), fresca: f({ vita2384: { id, s: 6, a } }), annoDopo: f({ vita2384: { id, s: 5, a: a - 38 } }), vecchioSalvataggio: f({ vita2384: { id, s: 4 } }), altroClub: f({ vita2384: { id: 'altro', s: 5, a: a - 38 } }), ripensato: f({ vita2384: { id, s: 5, a: a - 38 }, dich769: { v: 'esplora', a: a - 1, f: 'mister' } }),
      lista: f({ vita2384: { id, s: 5, a: a - 38 }, transferListed: true }), resto: f({ dich769: { v: 'restare', a: a - 1, f: 'agente' } }), restoVecchio: f({ dich769: { v: 'restare', a: a - 20, f: 'agente' } }), noAltroClub: f({ dich769: { v: 'restare', a: a - 1, f: 'offerta' } }), firma: (({ pistaAgente, offerta201, agentTask, transferSaga }) => [pistaAgente, offerta201, agentTask, transferSaga])(firmaVita2384({ ...b, agentTask: 'cerca_offerte', transferSaga: { season: 6, club: 'x' } })), altroCompito: 'agentTask' in firmaVita2384({ ...b, agentTask: 'rinnovo' }) }; });
  E.err = err; if (process.env.CPM_INTERO || process.env.CPM_DIARIO) console.log(`\n===== ${nome} ${flag || ''} (cuore: ${cuore})\n` + L.join('\n')); await page.close(); return E;
}
const fails = [], ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); }, ROSSO = '__CPM_NO_G2387';
try {
  const due = (a, b) => Promise.all([caso(...a), caso(...b)]);
  const [V, R] = await due(['vita'], ['resto']), [C, P] = await due(['cessione'], ['prestito']), [Vr, Rr] = await due(['vita', ROSSO], ['resto', ROSSO]);
  for (const x of [V, R, C, P, Vr, Rr]) console.log(x.nome + (x.flag ? ' ROSSO' : '') + ' ' + JSON.stringify({ dopo: x.dopo, doppie: x.doppie, risposta: x.risposta, no: x.no && x.no.testo, err: x.err, A: x.A }).slice(0, 900));
  const A = V.A || {};
  ok(A.base === 'PCT', 'A1: senza parola data il procuratore propone (uscita e squadra del cuore) e tratta');
  ok(A.fresca === '---', 'A2: nella stagione della firma «a vita» non propone e non chiama nessuno');
  ok(A.annoDopo === '--T' && A.vecchioSalvataggio === '--T', 'A3: dalla stagione dopo non propone lui, ma se glielo chiedi tu tratta');
  ok(A.altroClub === 'PCT' && /C/.test(A.ripensato) && /P/.test(A.ripensato), 'A4: la parola cade se cambi club o dici il contrario');
  ok(A.resto === '--T' && A.restoVecchio === 'PCT' && A.noAltroClub === 'PCT', 'A5: «resto» vale dodici settimane; il no a un altro club non conta');
  ok((A.firma || [1]).every(x => x === null) && !A.altroCompito, 'A6: la firma chiude pista, offerta in sospeso, ricerca e trattativa; gli altri compiti restano');
  ok(V.firma && V.firma.vita && !V.firma.lista && !V.firma.pista && !V.firma.task && V.no && /a vita/.test(V.no.testo), 'B1: firma vera coi tasti, tutto chiuso');
  ok(!V.dopo.length, 'B2: dopo «a vita» nessuna proposta di andartene (' + V.dopo.join(', ') + ')');
  ok(R.risposta && !R.dopo.length, 'B3: dopo «resto» nessuna proposta di andartene (' + R.dopo.join(', ') + ')');
  ok(C.risposta && P.risposta && !C.dopo.length && !P.dopo.length, 'B4: dopo cessione o prestito nessuna seconda domanda');
  ok(![V, R, C, P].some(x => x.doppie.length), 'B5: mai due finestre insieme ' + JSON.stringify([V, R, C, P].flatMap(x => x.doppie)));
  ok(![V, R, C, P, Vr, Rr].some(x => x.err.length), 'errori di pagina 0');
  ok(Vr.dopo.length > 0 && Rr.dopo.length > 0, 'rosso bocciato (proposte contraddittorie viste: ' + [...Vr.dopo, ...Rr.dopo].join(', ') + ')');
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\n✗ mercato-2387: ${fails.length} rossi` : '\n✓ mercato-2387 verde'); process.exit(fails.length ? 1 : 0);
