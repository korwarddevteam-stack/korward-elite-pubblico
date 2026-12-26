#!/usr/bin/env node
/* [giro 1007 · PO-1165 «Quella + le idee piu' semplici»] GUARDIANO agente-1007 — le due idee semplici del rapporto agente-cuore.
   A. Funzioni pure di src/06: proposteEuropaAg (al massimo 3 club dalla zona Europa del loro campionato, fattibili prima, mai il tuo club),
      zonaEuropaAg (classifica vera del tuo campionato se c'e' una giornata giocata, altrimenti prestigio; posti = postiEuropa530),
      ritornoAg («torno a casa»: dai 30 anni, cuore altrove → proposta; cuore dalla creazione → lo sa (giro 2280); gia' nel cuore o giovane → niente).
   B. Schermata: tab Agente → riga «Tornare a casa» + tasto «Voglio giocare le coppe europee» → club → esito.
   Rosso window.__CPM_NO_G1007: nessuna proposta, nessun ritorno, nessun tasto → DEVE essere bocciato.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node agente-1007.mjs */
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
  if (await page.$('[data-cpm="agente-chiedi-cuore"]')) return true;
  const t = page.locator('button', { hasText: 'Chiedi al procuratore' }).first();
  if (!(await t.count())) return false;
  await t.scrollIntoViewIfNeeded(); await t.click(); await sleep(600); return true;
};

try {
  for (const [flag, rosso] of [[null, false], ['__CPM_NO_G1007', true]]) {
    console.log(rosso ? 'ROSSO (__CPM_NO_G1007)' : 'VERDE');
    const { page, errors } = await apri(salva({ age: 31, cuoreClub: 'roma' }), flag);
    const A = await page.evaluate(() => {
      const p = window.__CPM_CAREER.snapshot();
      const pr = proposteEuropaAg(p, 3);
      const inZona = pr.every(r => zonaEuropaAg(p, r.club.lg).some(z => z.club.id === r.club.id));
      const zA = zonaEuropaAg({ ...p, standings: [] }, 'Lega A'); /* senza giornate giocate: prestigio */
      /* classifica vera: il club piu' debole di Lega A in testa deve essere 1° della zona */
      const della = CLUBS.filter(c => !c.isU18 && c.lg === 'Lega A').sort((a, b) => a.p - b.p);
      const st = initStandings(della).map((r, i) => ({ ...r, played: 5, pts: i === 0 ? 15 : 5 - (i % 5) }));
      const zV = zonaEuropaAg({ ...p, standings: st }, 'Lega A');
      const r = (q) => { const x = ritornoAg(q); return x ? x.tipo + ':' + (x.club ? x.club.id : '-') : null; };
      return { n: pr.length, si: pr.filter(x => x.esito === 'si').length, inZona, mio: pr.some(x => x.club.id === p.club.id),
        zA: zA.length, zAvera: zA.some(z => z.vera), zV0: zV[0] && zV[0].club.id, deb: della[0].id, zVvera: zV.every(z => z.vera),
        rCuore: r(p), rGiovane: r({ ...p, age: 25 }), rScegli: r({ ...p, cuoreClub: null, dreamClub: { id: 'roma' } }), rQui: r({ ...p, cuoreClub: p.club.id }) };
    });
    console.log(`    proposte coppe ${A.n} (${A.si} fattibili, in zona ${A.inZona}, proprio club ${A.mio}) · zona Lega A ${A.zA} (prestigio) · classifica vera 1° ${A.zV0} (atteso ${A.deb})`);
    console.log(`    ritorno: 31 anni cuore ${A.rCuore} · 25 anni ${A.rGiovane} · senza cuore ${A.rScegli} · gia' nel cuore ${A.rQui}`);
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.goTab('agente'); }); await sleep(1200);
    const B = { fisa: await apriFisa(page), ritorno: false, bottone: false, club: 0, esito: null };
    B.ritorno = !!(await page.$('[data-cpm="agente-ritorno"]'));
    if (B.ritorno && !rosso) { const h = await page.$('[data-cpm="agente-ritorno"]'); await h.scrollIntoViewIfNeeded(); await sleep(300); await page.screenshot({ path: 'out/agente-1007-ritorno.png' }).catch(() => {}); }
    if (await clic(page, '[data-cpm="agente-chiedi-europa"]')) {
      B.bottone = true;
      B.club = (await page.$$('[data-cpm="europa-club"]')).length;
      if (!rosso) await page.screenshot({ path: 'out/agente-1007-coppe.png' }).catch(() => {});
      await clic(page, '[data-cpm="europa-club"][data-esito="si"]');
      B.esito = await page.evaluate(() => { const e = document.querySelector('[data-cpm="agente-esito"]'); return e ? e.getAttribute('data-esito') : null; });
      if (!rosso) await page.screenshot({ path: 'out/agente-1007-esito.png' }).catch(() => {});
    }
    console.log(`    schermata: fisarmonica ${B.fisa} · riga ritorno ${B.ritorno} · tasto coppe ${B.bottone} · club ${B.club} · esito ${B.esito} · errori ${errors.length}`);
    if (errors.length) console.log('    ' + errors.join(' | '));
    if (!rosso) {
      ok(A.n >= 1 && A.n <= 3 && A.si >= 1 && A.inZona && !A.mio, 'verde A1: proposte per le coppe dalla zona Europa, fattibili, mai il proprio club');
      ok(A.zA === 7 && !A.zAvera && A.zV0 === A.deb && A.zVvera, "verde A2: zona Europa dalla classifica vera quando c'e', altrimenti dal prestigio (7 posti in Lega A)");
      ok(A.rCuore === 'cuore:roma' && A.rGiovane === null && A.rScegli === 'cuore:roma' && A.rQui === null, "verde A3: «torno a casa» dai 30 anni, solo se il cuore e' altrove");
      ok(B.fisa && B.ritorno && B.bottone && B.club >= 1 && B.club <= 3 && B.esito === 'si' && !errors.length, "verde B: riga del ritorno e domanda sulle coppe fino all'esito");
    } else ok(A.n === 0 && A.rCuore === null && !B.bottone && !B.ritorno, 'rosso bocciato (nessuna proposta, nessun ritorno, nessun tasto)');
    await page.close();
  }
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `\n✗ agente-1007: ${fails.length} rossi` : '\n✓ agente-1007 verde');
process.exit(fails.length ? 1 : 0);
