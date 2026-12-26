#!/usr/bin/env node
/* [giri 2278-2279 · PO-2505/2506] GUARDIANO cuore-2278 — l'agente chiede se vuoi giocare nella squadra del cuore.
   A. Regola pura (cuoreAgente2278 / cuoreRisposta2278): quando chiede, quando tace, quante volte in N stagioni secondo la risposta.
   B. Carriera vera: il passo settimanale (__CPM_CAREER.step) apre il confronto col tema del cuore, un solo pannello a schermo;
      percorsi «si» fino all'offerta, scelta del club, «no» che non torna.
   C. Il lato dell'eroe si trova: «Chiedi al procuratore» aperto e prima di contratto e mercato.
   Rossi: __CPM_NO_G2278 (nessuna domanda) e __CPM_NO_G2279 (riquadro chiuso e in fondo) DEVONO essere bocciati.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node cuore-2278.mjs */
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
fs.mkdirSync('out', { recursive: true });
const N = 12;
const srv = await startServer(); const port = srv.address().port;
const browser = await launchBrowser();
async function apri(player, flag) {
  const page = await browser.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 });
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
  await sleep(700);
  return { page, errors };
}
const clic = async (page, sel) => { const h = await page.$(sel); if (!h) return false; await h.scrollIntoViewIfNeeded(); await h.click(); await sleep(500); return true; };
const AG = { name: 'Marco Bellini', rapport: 60, since: { s: 2, w: 1 }, lastCheckin: { s: 3, w: 34 } };
const scatta = async (page, nome) => { await sleep(400); await page.screenshot({ path: `out/cuore-2278-${nome}.png` }).catch(() => {}); };
const pannelli = (page) => page.evaluate(() => ({ cuore: document.querySelectorAll('[data-cpm="cuore2278-dialogo"]').length, normale: document.querySelectorAll('[data-cpm="confronto23"]').length,
  passo: (document.querySelector('[data-cpm="cuore2278-dialogo"]') || { getAttribute: () => null }).getAttribute('data-passo') }));
const dovuto = (page, over) => page.evaluate((o) => { const C = window.__CPM_CAREER; try { C.dismiss(); } catch (e) {} C.patch({ agentCheckin: { due: true, s: 4, w: 2, tema: 'cuore' }, windowOfferUsed: false, ...o }); C.goTab('dashboard'); }, over);
const snap = (page) => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { cuore: p.cuoreClub || null, chiesto: p.cuoreChiesto || null, pista: p.pistaAgente || null, due: !!(p.agentCheckin && p.agentCheckin.due), usata: !!p.windowOfferUsed }; });

try {
  for (const [flag, rosso] of [[null, false], ['__CPM_NO_G2278', true]]) {
    console.log(rosso ? 'ROSSO (__CPM_NO_G2278)' : 'VERDE');
    let { page, errors } = await apri(salva({ agent: AG, cuoreClub: 'roma' }), flag);
    const A = await page.evaluate((N) => {
      const p = { ...window.__CPM_CAREER.snapshot(), season: 4, week: 2, windowOfferUsed: false, offerta201: null, transferSaga: null, pistaAgente: null, cuoreChiesto: null };
      const r = (o) => { const x = cuoreAgente2278({ ...p, ...o }); return x ? x.tipo : null; };
      const casi = { cuore: r({}), nonSoSogno: r({ cuoreClub: null, dreamClub: { id: 'roma' } }), qui: r({ cuoreClub: p.club.id }), u18: r({ proStatus: 'u18' }), svincolato: r({ contractExpired: true }), prestito: r({ loan: { x: 1 } }),
        infortunio: r({ injured: true }), ritiro: r({ retireAnnounced: 4 }), chiuso: r({ week: 12 }), usata: r({ windowOfferUsed: true }), lontano: r({ cuoreClub: 'juve', ovr: 66 }), primo: r({ agent: { ...p.agent, lastCheckin: p.agent.since } }),
        dopoNo: r({ cuoreChiesto: { r: 'no', n: 1 } }), dopoFatto: r({ cuoreChiesto: { r: 'fatto', n: 1 } }), attesa: r({ cuoreChiesto: { r: 'attesa', n: 1 } }), attesa2: r({ cuoreChiesto: { r: 'attesa', n: 2 } }), altraPista: r({ pistaAgente: { tipo: 'estero', id: 'x' } }) };
      /* N stagioni settimana per settimana con le due regole vere: quante domande sul cuore, quanti confronti in tutto */
      const corri = (risp, cuore) => { let q = { ...p, season: 2, week: 1, cuoreClub: cuore, contract: { duration: 9, expiresAtSeason: 99 }, agent: { ...p.agent, since: { s: 2, w: 1 }, lastCheckin: { s: 2, w: 1 } }, clubArrivo409: { id: p.club.id, s: 0, w: 0 } };
        let nc = 0, tot = 0, prima = null;
        for (let s = 2; s < 2 + N; s++) for (let w = 1; w <= 38; w++) { q = { ...q, season: s, week: w }; if (!agentCheckinDue(q).due) continue; tot++;
          const t = cuoreAgente2278(q);
          if (t) { nc++; prima = prima || s + '.' + w; q = { ...q, ...cuoreRisposta2278(q, { r: risp, cuore: cuore || 'roma', pista: risp === 'attesa' }) }; } else q = { ...q, ...agentCheckinApply(q, 'felice') }; }
        return { nc, tot, prima }; };
      return { casi, no: corri('no', 'roma'), attesa: corri('attesa', 'roma'), fatto: corri('fatto', 'roma') };
    }, N);
    console.log('    casi ' + JSON.stringify(A.casi));
    console.log(`    in ${N} stagioni: «no» ${A.no.nc}/${A.no.tot} confronti (prima ${A.no.prima}) · «attesa» ${A.attesa.nc}/${A.attesa.tot} · «fatto» ${A.fatto.nc}/${A.fatto.tot}`);
    /* B1: il passo settimanale vero */
    await page.evaluate(() => { const C = window.__CPM_CAREER; C.patch({ week: 20, weekLived: true, windowOfferUsed: false, agentCheckin: { due: false, s: 3, w: 34 }, cuoreChiesto: null, clubArrivo409: { id: C.snapshot().club.id, s: 0, w: 0 } }); });
    await sleep(500);
    const B1 = await page.evaluate(async () => { const passi = []; for (let i = 0; i < 10; i++) { let r; try { r = window.__CPM_CAREER.step(); window.__CPM_CAREER.dismiss(); } catch (e) { r = 'errore ' + e.message; } passi.push(r); await new Promise(r => setTimeout(r, 500)); const c = window.__CPM_CAREER.snapshot().agentCheckin; if (c && c.due) break; } const p = window.__CPM_CAREER.snapshot(); return { w: p.week, ci: p.agentCheckin, passi }; });
    console.log('    passo settimanale: ' + JSON.stringify(B1));
    await page.close();
    /* B2 su pagina nuova: «si», cuore conosciuto → offerta */
    { const n = await apri(salva({ agent: AG, cuoreClub: 'roma' }), flag); page = n.page; n.errors.forEach(e => errors.push(e)); n.page.on('pageerror', e => errors.push(String(e.message))); }
    await dovuto(page, { week: 2, cuoreClub: 'roma', cuoreChiesto: null }); await sleep(1200);
    const P = await pannelli(page);
    if (!rosso) await scatta(page, 'domanda');
    let S1 = null, off = null;
    if (await clic(page, '[data-cpm="cuore2278-si"]')) { await scatta(page, 'esito'); await clic(page, '[data-cpm="cuore2278-contatta"]'); await sleep(700); off = await page.evaluate(() => /FC Capitale/.test(document.body.innerText)); S1 = await snap(page); await scatta(page, 'offerta'); }
    /* B3 [giro 2280]: lo chiede solo quando si puo' ma nel frattempo la risposta cambia → pista. Il passo della scelta non esiste piu' */
    let scelte = null, S2 = null, S3 = null, giaNo = null;
    if (!rosso) {
      await dovuto(page, { week: 2, cuoreClub: null, dreamClub: { id: 'roma' }, cuoreChiesto: null, pistaAgente: null, transferSaga: null, offerta201: null }); await sleep(900);
      await clic(page, '[data-cpm="cuore2278-si"]'); scelte = await page.$$eval('[data-cpm="cuore-scelta"]', e => e.length); await scatta(page, 'pista'); await clic(page, '[data-cpm="cuore2278-pista"]'); S2 = await snap(page);
      /* B4: «no» → non torna */
      await dovuto(page, { week: 2, cuoreClub: 'roma', cuoreChiesto: null, pistaAgente: null, ovr: 76 }); await sleep(900);
      await clic(page, '[data-cpm="cuore2278-no"]'); await scatta(page, 'no'); await clic(page, '[data-cpm="cuore2278-chiudi"]'); S3 = await snap(page);
      await dovuto(page, {}); await sleep(900); giaNo = await pannelli(page);
    }
    console.log(`    a schermo: ${JSON.stringify(P)} · offerta ${off} ${JSON.stringify(S1)}\n    scelta: ${JSON.stringify(S2)}\n    no: ${JSON.stringify(S3)} poi ${JSON.stringify(giaNo)} · errori ${errors.length} ${errors.join(' | ')}`);
    if (!rosso) {
      const c = A.casi;
      ok(c.cuore === 'cuore' && c.nonSoSogno === 'cuore' && c.attesa === 'cuore', 'A1: chiede quando ha senso (cuore noto e possibile, cuore scelto solo alla creazione, pista in attesa)');
      ok(['qui', 'u18', 'svincolato', 'prestito', 'infortunio', 'ritiro', 'chiuso', 'usata', 'lontano', 'primo', 'dopoNo', 'dopoFatto', 'attesa2', 'altraPista'].every(k => c[k] === null), 'A2: tace negli altri 14 casi');
      ok(A.no.nc === 1 && A.fatto.nc === 1 && A.attesa.nc >= 1 && A.attesa.nc <= 2 && A.no.tot >= N, `A3: una domanda (due al massimo) in ${N} stagioni, dentro i confronti di sempre`);
      ok(B1.ci && B1.ci.due && B1.ci.tema === 'cuore', 'B1: il passo settimanale vero apre il confronto sul cuore');
      ok(P.cuore === 1 && P.normale === 0 && off && S1 && S1.chiesto.r === 'fatto' && S1.usata && !S1.due, "B2: un solo pannello, dal «si'» all'offerta del club del cuore");
      ok(S2 && scelte === 0 && S2.pista && S2.pista.id === 'roma' && S2.chiesto && S2.chiesto.r === 'attesa' && !S2.due && !S2.usata, 'B3: nessuna scelta da fare, «non subito» lascia la pista e nessuna offerta');
      ok(S3 && S3.chiesto && S3.chiesto.r === 'no' && !S3.pista && !S3.due && giaNo.cuore === 0 && giaNo.normale === 1 && !errors.length, 'B4: dopo un no torna il confronto di sempre, errori 0');
    } else ok(A.casi.cuore === null && A.no.nc === 0 && !(B1.ci && B1.ci.tema) && P.cuore === 0 && P.normale === 1, 'rosso bocciato (nessuna domanda, confronto di sempre)');
    await page.close();
  }
  for (const [flag, rosso] of [[null, false], ['__CPM_NO_G2279', true]]) {
    const { page, errors } = await apri(salva({ agent: AG, cuoreClub: 'roma' }), flag);
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('agente'); }); await sleep(1300);
    const C = await page.evaluate(() => { const y = (t) => { const b = [...document.querySelectorAll('button')].find(x => new RegExp(t, 'i').test(x.innerText)); return b ? Math.round(b.getBoundingClientRect().top) : null; };
      return { tasto: !!document.querySelector('[data-cpm="agente-chiedi-cuore"]'), n: document.querySelectorAll('[data-cpm="agente-chiedi"]').length, chiedi: y('^chiedi al procuratore'), proc: y('^il tuo procuratore'), contratto: y('^il tuo contratto') }; });
    if (!rosso) { const h = await page.$('[data-cpm="agente-chiedi"]'); if (h) { await h.scrollIntoViewIfNeeded(); await scatta(page, 'tab'); } }
    console.log(`${rosso ? 'ROSSO (__CPM_NO_G2279)' : 'VERDE'} tab Agente: ${JSON.stringify(C)}`);
    if (!rosso) ok(C.tasto && C.n === 1 && C.chiedi < C.proc && C.chiedi < C.contratto && !errors.length, 'C: la domanda dell\'eroe e\' aperta e prima di contratto e mercato');
    else ok(!C.tasto && C.chiedi > C.contratto, 'rosso bocciato (chiusa e in fondo)');
    await page.close();
  }
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\n✗ cuore-2278: ${fails.length} rossi` : '\n✓ cuore-2278 verde');
process.exit(fails.length ? 1 : 0);
