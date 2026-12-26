#!/usr/bin/env node
/* [giro 2280 · PO-2507, Antonio 26/12 «L'agente deve già conoscere la mia squadra del cuore»] GUARDIANO cuore-2280, telefono 384x758,
   con l'interfaccia nuova (filo) e con quella di prima.
   A. cuore2280: cambiata da te > scelta alla creazione > club del padre > dove sei cresciuto; una risposta per OGNI salvataggio.
   B. Il procuratore propone nominando il club scelto alla creazione, senza menu ne' domande su quale sia.
   C. «Chiedi al procuratore»: il tasto nomina il club e porta dritto alla risposta; se ci giochi gia' non lo propone.
   D. Profilo: la squadra del cuore si vede e si cambia; dopo, il procuratore dice quella nuova.
   Rosso window.__CPM_NO_G2280 (conosce solo `cuoreClub`, com'era) DEVE essere bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node cuore-2280.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const CLUB = { id: 'tor', n: 'FC Torino Santa Rita', a: 'TSR', p: 70, c: '#6c1f2e', c2: '#f5f5f5', nat: '🇮🇹', lg: 'Lega A' };
const AP = { campDone: true, presidentModalSeason: 4, jerseyNumSeason: 4, drawSeen: 4, mercatoSeen: 4, presentSeason: 4 };
function salva(over = {}) {
  const s = 76;
  return { name: 'Guardiano Cuore', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 4, week: 2, weekLived: true, age: 25, ovr: s, tutorialDone: true, position: 'ATT',
    club: CLUB, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
    form: 74, morale: 70, fatigue: 10, coachTrust: 60, popularity: 40, value: 10, contract: { duration: 3, wage: 20000, expiresAtSeason: 6 }, contractExpired: false,
    matchHistory: [], bankBalance: 200000, u18Seasons: 1, hasAgent: true, agent: { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 4, w: 1 } },
    agentCheckin: { due: false, s: 4, w: 1 }, history: [], worldMemory: [], rival: null, totalMatches: 100, totalGoals: 40, matches: 0, log: [], ...AP, ...over };
}
const AG = { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 3, w: 34 } };
const HIST = [{ season: 1, club: 'FC Salernum Primavera', clubId: 'sal', goals: 9, assists: 3, matches: 20, ovr: 60, league: 'Primavera' }];
fs.mkdirSync('out', { recursive: true });
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function apri(player, filo, flag) {
  const page = await browser.newPage({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 2 }); await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
  await page.addInitScript(([pl, f, on]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; window.__CPM_G2794 = on ? 1 : 0; if (f) window[f] = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [player, flag, filo]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1${filo ? '&filo=1' : ''}`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1200);
  try { await page.getByText(/continua/i).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 40000 }); await sleep(900);
  await page.evaluate(() => { try { window.__CPM_CAREER.resolveOpening(); } catch (e) {} }); await sleep(700);
  return { page, errors };
}
const clic = async (page, sel) => { const h = await page.$(sel); if (!h) return false; await h.scrollIntoViewIfNeeded(); await h.click(); await sleep(600); return true; };
const testo = (page, sel) => page.evaluate(s => { const e = document.querySelector(s); return e ? e.innerText.replace(/\s+/g, ' ') : ''; }, sel);
const quanti = (page, sel) => page.$$eval(sel, e => e.length);
try {
  for (const [filo, flag] of [[1, null], [0, null], [1, '__CPM_NO_G2280']]) {
    const nome = (filo ? 'filo' : 'prima') + (flag ? '-rosso' : ''); console.log(flag ? 'ROSSO (' + flag + ')' : 'VERDE, interfaccia ' + (filo ? 'nuova' : 'di prima'));
    const { page, errors } = await apri(salva({ agent: AG, history: HIST, dreamClub: { id: 'roma', n: 'FC Capitale' } }), filo, flag);
    const foto = (n) => flag ? null : page.screenshot({ path: `out/cuore-2280-${nome}-${n}.png` }).catch(() => {});
    const A = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(), r = o => { const x = cuore2280({ ...p, ...o }); return x ? x.club.id + ':' + x.fonte : null; };
      return { cambiata: r({ cuoreClub: 'juve' }), creazione: r({}), padre: r({ dreamClub: null, famiglia: { padre: { ultimoClub: { id: 'milan' } } } }), cresciuto: r({ dreamClub: null }), vuoto: r({ dreamClub: null, history: [] }), strano: r({ dreamClub: { id: 'zzz', n: 'zzz' }, history: [{ clubId: 'yyy' }] }) }; });
    console.log('    fonti ' + JSON.stringify(A));
    /* B — la proposta */
    await page.evaluate(() => { const C = window.__CPM_CAREER; try { C.dismiss(); } catch (e) {} C.patch({ agentCheckin: { due: true, s: 4, w: 2, tema: 'cuore' }, windowOfferUsed: false, cuoreChiesto: null, offerta201: null, transferSaga: null }); C.goTab('dashboard'); }); await sleep(1500);
    const B = { dom: await testo(page, '[data-cpm="cuore2278-dialogo"]') }; await foto('proposta');
    if (await clic(page, '[data-cpm="cuore2278-si"]')) { B.menu = await quanti(page, '[data-cpm="cuore-scelta"]'); B.esito = await testo(page, '[data-cpm="cuore2278-esito"]'); await foto('risposta'); await clic(page, '[data-cpm="cuore2278-pista"]'); }
    console.log('    proposta ' + JSON.stringify(B));
    /* C — glielo chiedo io */
    await page.evaluate(() => { const C = window.__CPM_CAREER; try { C.dismiss(); } catch (e) {} C.patch({ agentCheckin: { due: false, s: 4, w: 2 }, pistaAgente: null }); C.goTab('agente'); }); await sleep(1300);
    if (!(await page.$('[data-cpm="agente-chiedi"]'))) { await clic(page, '[data-porta="chiedi"]'); }
    const C = { tasto: await testo(page, '[data-cpm="agente-chiedi-cuore"]') }; await foto('chiedi');
    if (await clic(page, '[data-cpm="agente-chiedi-cuore"]')) { C.menu = await quanti(page, '[data-cpm="cuore-scelta"]'); C.finestra = await testo(page, '[data-cpm="agente-chiedi-modale"]'); await foto('chiedi-risposta'); await page.keyboard.press('Escape'); }
    await page.evaluate(() => { [...document.querySelectorAll('[data-cpm="agente-chiedi-modale"] button')].filter(b => /^(Chiudi|Lascia stare)$/.test(b.innerText.trim())).forEach(b => b.click()); }); await sleep(500);
    await page.evaluate(() => window.__CPM_CAREER.patch({ dreamClub: { id: 'tor' } })); await sleep(500);
    C.qui = { proposta: await quanti(page, '[data-cpm="agente-chiedi-cuore"]'), riga: await testo(page, '[data-cpm="agente-cuore-qui"]'), regola: await page.evaluate(() => cuoreAgente2278(window.__CPM_CAREER.snapshot())) }; await foto('gia-qui');
    console.log('    chiedo io ' + JSON.stringify(C));
    /* D — il profilo */
    const D = {};
    if (!flag) {
      await page.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ dreamClub: { id: 'roma' }, cuoreChiesto: { r: 'no', s: 4, w: 2, n: 1 }, pistaAgente: { tipo: 'cuore', id: 'roma', s: 4, w: 2 } }); C.goTab('profile'); }); await sleep(1300);
      if (filo) { D.porta = await testo(page, '[data-porta="cuore"]'); await foto('storia'); await clic(page, '[data-porta="cuore"]'); }
      if (!(await page.$('[data-cpm="cuore-scelta"]'))) { for (const re of ['^storia', '^carriera', '^premi', '^obiettivi', '^traguardi', '^contratto e attributi', '^squadra del cuore']) { const h = (await page.evaluateHandle(r => [...document.querySelectorAll('button')].find(b => new RegExp(r, 'i').test(b.innerText.trim())) || null, re)).asElement(); if (h && !(await page.$('[data-cpm="cuore-scelta"]'))) { await h.scrollIntoViewIfNeeded(); await h.click(); await sleep(700); } } }
      const s = await page.$('[data-cpm="cuore-scelta"]'); if (s) { await s.scrollIntoViewIfNeeded(); D.prima = await s.inputValue(); D.alto = Math.round((await s.boundingBox()).height); await foto('profilo'); await s.selectOption('udi'); await sleep(700); D.dopo = await s.inputValue().catch(() => null); await foto('profilo-cambiata'); }
      D.salvato = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { c: p.cuoreClub, d: p.dreamClub && p.dreamClub.id, chiesto: p.cuoreChiesto, pista: p.pistaAgente, cuore: cuore2280(p).club.id }; });
      D.largo = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      console.log('    profilo ' + JSON.stringify(D));
    }
    const vA = A.cambiata === 'juve:tua' && A.creazione === 'roma:tua' && A.padre === 'milan:padre' && A.cresciuto === 'sal:cresciuto' && A.vuoto === 'tor:cresciuto' && A.strano === 'tor:cresciuto';
    const vB = /So quanto tieni.*Capitale/.test(B.dom) && /Provo a sentirli/.test(B.dom) && B.menu === 0 && /Capitale/.test(B.esito);
    const vC = /Capitale/.test(C.tasto) && C.menu === 0 && /So quanto tieni.*Capitale/.test(C.finestra || '') && C.qui.proposta === 0 && /squadra del cuore/.test(C.qui.riga) && !C.qui.regola;
    if (flag) ok(!vA && !vB && !vC, 'rosso bocciato (il procuratore non sa qual è)');
    else { ok(vA, 'A: una fonte sola, una risposta per ogni salvataggio'); ok(vB, 'B: propone lui, col nome, senza far scegliere'); ok(vC, 'C: alla domanda risponde subito; se ci giochi già non lo propone');
      ok(D.prima === 'roma' && D.dopo === 'udi' && D.alto >= 44 && D.salvato.cuore === 'udi' && D.salvato.d === 'udi' && !D.salvato.chiesto && !D.salvato.pista && D.largo <= 0 && (!filo || /Capitale/.test(D.porta)), 'D: si cambia dal profilo e vale ovunque'); ok(!errors.length, 'errori 0 ' + errors.join(' | ')); }
    await page.close();
  }
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\n✗ cuore-2280: ${fails.length} rossi` : '\n✓ cuore-2280 verde'); process.exit(fails.length ? 1 : 0);
