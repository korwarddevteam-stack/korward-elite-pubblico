#!/usr/bin/env node
/* [giro 2386 · PO-2613] GUARDIANO firma-2386 — «Vai al prossimo momento» non firma contratti e non ti mette in vendita al posto tuo.
   Sul gioco vero (?cpmtest=1), da professionista (FC Alanya, stagione 3, sett. 5): si preme il tasto, subito dopo si apre una finestra,
   si aspetta la fine della corsa e si leggono contratto, lista trasferimenti e motivo della fermata. Ogni caso con quattro nomi: la
   risposta della corsa e' estratta col seme del nome.
     A momento con firma (L'Offerta della Notte), rinnovo mai rifiutato: la corsa si ferma li', la finestra resta aperta, contratto uguale
     B stesso momento, rinnovo gia' rifiutato in questa stagione («Richiamo si', corsa no», PO 16/11): nessuna fermata, contratto uguale
     C momento «Giocare, a Ogni Costo» e impulso del procuratore «mettimi in lista»: passano da soli, mai in lista trasferimenti
   Rosso window.__CPM_NO_G2386: almeno una firma o una messa in lista decisa dalla corsa per ciascuno dei tre casi.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node firma-2386.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const ALA = { id: 'ala', n: 'FC Alanya', a: 'ALA', p: 62, c: '#f97316', c2: '#15803d', nat: '🇹🇷', lg: 'Liga Anatolica' };
const AP = { campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3 };
const s = 64;
const salva = (name, extra) => ({ name, nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 5, weekLived: false, age: 21, ovr: s, tutorialDone: true, position: 'ATT',
  club: ALA, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 65, morale: 65, fatigue: 10, coachTrust: 70, popularity: 30, contract: { duration: 3, wage: 3000, expiresAtSeason: 5 }, matchHistory: [], bankBalance: 60000, u18Seasons: 1,
  history: [], worldMemory: [], rival: null, totalMatches: 50, totalGoals: 12, log: [], hasAgent: true, agent: { name: 'Agente Prova', skill: 60 }, ...AP, ...extra });
const NOMI = ['Prova Uno', 'Prova Tre', 'Marco Prova', 'Rino Prova'];/* scelti perche' col seme vecchio la corsa firmava o metteva in lista */
const CASI = [
  ['A', 'window.__CPM_CAREER.forceMoment("cm_presidente_notte")', {}],
  ['B', 'window.__CPM_CAREER.forceMoment("cm_presidente_notte")', { rinnRif165b: 3 }],
  ['C momento', 'window.__CPM_CAREER.forceMoment("cm_lotta_prestito_giocare")', {}],
  ['C impulso', 'window.__CPM_CAREER.apriImpulso("wi_procuratore")', {}],
];
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function corsa(nome, apri, extra, rosso) {
  const page = await browser.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
  try {
    await page.addInitScript(([pl, r]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (r) window.__CPM_NO_G2386 = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [salva(nome, extra), rosso]);
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
    try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(800);
    await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_SALTA153 = []; }); await sleep(700);
    await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); } catch (e) {} }); await sleep(500);
    let premuto = false; for (let k = 0; k < 4 && !premuto; k++) { try { await page.click('[data-cpm="salta163-tasto"]', { timeout: 4000 }); await sleep(450); await page.click('[data-cpm="salta163-vai"]', { timeout: 4000 }); premuto = true; } catch (e) { await sleep(500); } }
    if (!premuto) return { premuto };
    await page.evaluate((js) => { (0, eval)(js); }, apri);
    /* si aspetta la risposta alla finestra: la corsa finita, oppure due settimane oltre (la finestra e' passata) */
    const t0 = Date.now(); await sleep(400);
    while (Date.now() - t0 < 90000) { const f = await page.evaluate(() => { const e = document.querySelector('[data-cpm="salta163"]'); return { c: e ? e.getAttribute('data-salta163') : 'x', w: window.__CPM_CAREER.snapshot().week || 1 }; }); if (f.c !== 'corsa' || f.w >= 8) break; await sleep(250); }
    const r = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const f = (window.__CPM_SALTA153 || [])[0] || null; return { dur: p.contract.duration, wage: p.contract.wage, lista: !!p.transferListed, ferma: f ? `${f.motivo}${f.chi ? ' · ' + f.chi : ''} W${f.w}` : '', aperta: /Offerta della Notte/i.test(document.body.innerText) && !!document.querySelector('[role=dialog]'), fired: (p.momentsFired || []).join(',') }; });
    return { premuto, errors, ...r };
  } finally { await page.close(); }
}
try {
  for (const rosso of [false, true]) {
    console.log(rosso ? 'ROSSO (__CPM_NO_G2386)' : 'VERDE');
    for (const [caso, apri, extra] of CASI) {
      const R = []; for (const n of NOMI) R.push(await corsa(n, apri, extra, rosso));
      for (const r of R) console.log(`    ${caso}: ${JSON.stringify(r)}`);
      const buoni = R.filter(r => r.premuto && !r.errors.length); if (buoni.length < NOMI.length) { ok(false, `${caso}: ${NOMI.length - buoni.length} prove non giudicate`); continue; }
      const toccati = R.filter(r => r.dur !== 3 || r.wage !== 3000 || r.lista).length;
      if (rosso) { ok(toccati >= 1, `rosso ${caso}: la corsa decide da sola in ${toccati}/${R.length}`); continue; }
      ok(toccati === 0, `${caso}: contratto e lista trasferimenti intatti in ${R.length - toccati}/${R.length}`);
      if (caso === 'A') ok(R.every(r => /momento con firma/.test(r.ferma) && r.aperta), 'A: la corsa si ferma e la proposta resta aperta davanti al giocatore');
      if (caso === 'B') ok(R.every(r => !/firma/.test(r.ferma) && /cm_presidente_notte/.test(r.fired)), 'B: dopo il rifiuto non ferma e il momento e\' risposto senza firmare');
      if (caso === 'C momento') ok(R.every(r => /cm_lotta/.test(r.fired)), 'C: il momento passa da solo');
    }
  }
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `❌ ROSSO — firma-2386: ${fails.join(' · ')}` : '✅ VERDE — firma-2386 (la corsa non firma e non mette in vendita, rosso visto)');
process.exit(fails.length ? 1 : 0);
