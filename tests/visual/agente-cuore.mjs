#!/usr/bin/env node
/* [Voce nuova · richieste PO 14/12 «squadra del cuore» e 11/12 «esperienza all'estero»] GUARDIANO agente-cuore — «Chiedi al procuratore».
   Gioco vero (?cpmtest=1), pagina nuova per braccio.
   A. Valutazione (funzioni pure di src/06 sul gioco caricato): club di livello giusto → «si»; club d'elite fuori portata → «nonora» con la
      valutazione che serve; cartellino oltre le casse del club → «nonora» per costo, ma «si» da svincolato; il proprio club → «gia»;
      in prestito → «no»; il contatto su un «si» produce 30 offerte su 30 dal club scelto; i campionati esteri escludono la bandiera del
      tuo club; le proposte sono al massimo 3, del campionato scelto (o della sua seconda divisione).
   B. Schermata: tab Agente → «Chiedi al procuratore» → squadra del cuore scelta dal menu → esito «si» → «Chiamali adesso» apre
      l'offerta del club scelto (cuoreClub scritto, windowOfferUsed acceso); «estero» → campionati → al massimo 3 club.
   Rosso window.__CPM_NO_GCUORE: nessun riquadro, nessun contatto → DEVE essere bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node agente-cuore.mjs */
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
const apriFisa = async (page) => {
  if (await page.$('[data-cpm="agente-chiedi-cuore"],[data-cpm="agente-cambia-cuore"]')) return true;
  const t = page.locator('button', { hasText: 'Chiedi al procuratore' }).first();
  if (!(await t.count())) return false;
  await t.scrollIntoViewIfNeeded(); await t.click(); await sleep(600); return true;
};

try {
  for (const [flag, rosso] of [[null, false], ['__CPM_NO_GCUORE', true]]) {
    console.log(rosso ? 'ROSSO (__CPM_NO_GCUORE)' : 'VERDE');
    const { page, errors } = await apri(salva(), flag);
    /* A — la valutazione */
    const A = await page.evaluate(() => {
      const p = window.__CPM_CAREER.snapshot();
      const v = (q, id) => { const r = valutaClubAgente(q, id); return { e: r.esito, o: r.ovrServe, c: !!r.costo }; };
      const si = v(p, 'roma'), elite = v(p, 'juve'), gia = v(p, 'tor'), prest = v({ ...p, loan: { parentClub: p.club } }, 'roma');
      const caro = v({ ...p, value: 50 }, 'udi'), svinc = v({ ...p, value: 50, contractExpired: true }, 'udi');
      let off = 0, tot = 0; for (let i = 0; i < 30; i++) { const o = contattoClubAgente(p, 'roma'); if (o) { tot++; if (o.club.id === 'roma') off++; } }
      const lg = legheEsteroAg(p); const pr = lg.length ? proposteEsteroAg(p, lg[0].lg, 3) : [];
      const pair = (LEAGUE_PAIRS.find(x => x[0] === (lg[0] && lg[0].lg)) || [])[1];
      return { si, elite, gia, prest, caro, svinc, off, tot, nLg: lg.length, natOk: lg.every(l => l.nat !== p.club.nat), lg0: lg[0] && lg[0].lg,
        nPr: pr.length, prOk: pr.every(r => r.club.lg === lg[0].lg || r.club.lg === pair), prSi: pr.filter(r => r.esito === 'si').length };
    });
    console.log(`    roma ${A.si.e} · juve ${A.elite.e} (serve ${A.elite.o}) · proprio club ${A.gia.e} · prestito ${A.prest.e} · caro ${A.caro.e}/${A.caro.c} · svincolato ${A.svinc.e}`);
    console.log(`    contatto: ${A.off}/${A.tot} offerte dal club scelto su 30 · campionati esteri ${A.nLg} (bandiera diversa ${A.natOk}) · proposte in ${A.lg0}: ${A.nPr} (${A.prSi} fattibili)`);
    /* B — la schermata */
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('agente'); }); await sleep(1200);
    const B = { fisa: await apriFisa(page), cuore: false, esito: null, offerta: null, snap: null, leghe: 0, club: 0 };
    if (await clic(page, '[data-cpm="agente-cambia-cuore"]')/* [giro 2280] senza altre notizie il cuore e' il club dove sei cresciuto: qui e' quello di oggi, e lo cambio */ || await clic(page, '[data-cpm="agente-chiedi-cuore"]')) {
      B.cuore = true;
      await page.selectOption('[data-cpm="cuore-scelta"]', 'roma').catch(() => {}); await sleep(300);
      await clic(page, '[data-cpm="cuore-conferma"]');
      B.esito = await page.evaluate(() => { const e = document.querySelector('[data-cpm="agente-esito"]'); return e ? e.getAttribute('data-esito') : null; });
      if (!rosso) await page.screenshot({ path: 'out/agente-cuore-esito.png' }).catch(() => {});
      await clic(page, '[data-cpm="agente-contatta"]'); await sleep(800);
      B.snap = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { cuore: p.cuoreClub, used: !!p.windowOfferUsed }; });
      B.offerta = await page.evaluate(() => /FC Capitale/i.test(document.body.innerText));
      if (!rosso) await page.screenshot({ path: 'out/agente-cuore-offerta.png' }).catch(() => {});
      await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('dashboard'); }); await sleep(600);
      await page.evaluate(() => window.__CPM_CAREER.goTab('agente')); await sleep(900);
      await apriFisa(page);
      if (await clic(page, '[data-cpm="agente-chiedi-estero"]')) {
        B.leghe = (await page.$$('[data-cpm="estero-lega"]')).length;
        if (!rosso) await page.screenshot({ path: 'out/agente-estero-leghe.png' }).catch(() => {});
        await clic(page, '[data-cpm="estero-lega"]');
        B.club = (await page.$$('[data-cpm="estero-club"]')).length;
        if (!rosso) await page.screenshot({ path: 'out/agente-estero-proposte.png' }).catch(() => {});
      }
    }
    console.log(`    schermata: fisarmonica ${B.fisa} · domanda cuore ${B.cuore} · esito ${B.esito} · offerta Capitale ${B.offerta} · salvato ${JSON.stringify(B.snap)} · campionati ${B.leghe} · club proposti ${B.club} · errori ${errors.length}`);
    if (errors.length) console.log('    ' + errors.join(' | '));
    const verdeA = A.si.e === 'si' && A.elite.e === 'nonora' && A.elite.o === 79 && A.gia.e === 'gia' && A.prest.e === 'no' && A.caro.e === 'nonora' && A.caro.c && A.svinc.e === 'si'
      && A.off === 30 && A.tot === 30 && A.nLg >= 5 && A.natOk && A.nPr >= 1 && A.nPr <= 3 && A.prOk;
    const verdeB = B.cuore && B.esito === 'si' && B.offerta && B.snap && B.snap.cuore === 'roma' && B.snap.used && B.leghe >= 5 && B.club >= 1 && B.club <= 3 && !errors.length;
    if (!rosso) { ok(verdeA, 'verde A: valutazione e contatto coerenti col mercato'); ok(verdeB, 'verde B: dalla domanda all\'offerta del club del cuore, estero con proposte'); }
    else ok(A.tot === 0 && !B.cuore, 'rosso bocciato (nessun contatto, nessuna domanda)');
    await page.close();
  }
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\n✗ agente-cuore: ${fails.length} rossi` : '\n✓ agente-cuore verde');
process.exit(fails.length ? 1 : 0);
