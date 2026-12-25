#!/usr/bin/env node
/* [giro 1060 · PO-1262] GUARDIANO salto-1060 — «Vai al prossimo momento» non si ferma piu' per gli impulsi senza una scelta vera
   (Antonio 18/12 «il vai al prossimo momento si interrompe in continuazione anche per impulsi "stupidi"»).
   Sul gioco vero (?cpmtest=1), da professionista (FC Alanya, stagione 3, primo anno da pro): si preme il tasto, si apre l'impulso,
   si aspetta la fine della corsa e si legge il motivo della fermata (__CPM_SALTA153) e le risposte date da sola (__CPM_G1060).
   Passano da soli (verde): maglia allo store e battesimo (primo anno da pro), prestito personale al compagno, intervista a sorpresa.
   Pezzo 3 (Antonio 19/12 «deve fare tutto da solo»): passano da soli anche il procuratore del primo anno, il procuratore che forza
   e la figlia del mister.
   [giro 2387] Un «momento con firma» (giro 2386: contratto da decidere) puo' uscire a caso nelle stesse settimane e ferma apposta: non e'
   la finestra di routine, che deve comunque aver avuto la sua risposta da sola.
   Rosso window.__CPM_NO_G1060: gli impulsi di routine fermano la corsa col motivo di prima.
   Uscita 0 solo se il verde passa E il rosso viene bocciato. Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node salto-1060.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const fails = []; const ok = (c, m) => { if (!c) fails.push(m); console.log((c ? '  ✓ ' : '  ✗ ') + m); };
const ALA = { id: 'ala', n: 'FC Alanya', a: 'ALA', p: 62, c: '#f97316', c2: '#15803d', nat: '🇹🇷', lg: 'Liga Anatolica' };
const AP = { campDone: true, presidentModalSeason: 3, jerseyNumSeason: 3, drawSeen: 3, mercatoSeen: 3, presentSeason: 3 };
const salva = () => { const s = 64; return { name: 'Guardiano Salto', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 5, weekLived: false, age: 21, ovr: s, tutorialDone: true, position: 'ATT',
  club: ALA, stats: { 'velocità': s, tecnica: s, fisico: s, 'mentalità': s, tiro: s, passaggio: s, dribbling: s, posizionamento: s },
  form: 65, morale: 65, fatigue: 10, coachTrust: 70, popularity: 30, contract: { duration: 3, wage: 3000, expiresAtSeason: 6 }, matchHistory: [], bankBalance: 60000, u18Seasons: 1,
  history: [], worldMemory: [], rival: null, totalMatches: 50, totalGoals: 12, log: [], hasAgent: true, agent: { name: 'Agente Prova', skill: 60 }, ...AP, proSeason: 3, hasAgent: false, agent: null }; };
/* [nome, come aprirla, routine?, motivo di prima (rosso)] */
const CASI = [
  ['maglia allo store', 'window.__CPM_CAREER.apriImpulso("wi_pro_store")', true, /momento importante/],
  ['battesimo', 'window.__CPM_CAREER.apriImpulso("wi_pro_battesimo")', true, /momento importante/],
  ['prestito al compagno', 'window.__CPM_CAREER.apriImpulso("wi_compagno_prestito")', true, /scelta da fare/],
  ['intervista a sorpresa', 'window.__CPM_CAREER.apriImpulso("wi_intervista_sorpresa")', true, /scelta da fare/],
  ['procuratore del primo anno', 'window.__CPM_CAREER.apriImpulso("wi_pro_procuratore")', true, /procuratore/],
  ['scelta del mister', 'window.__CPM_CAREER.apriImpulso("wi_figlia_mister")', true, /scelta da fare/],
  ['procuratore che forza', 'window.__CPM_CAREER.apriImpulso("wi_procuratore_push")', true, /mercato/],
];
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function corsa(apri, flag) {
  const page = await browser.newPage({ viewport: { width: 412, height: 900 } }); await installCdnRoutes(page);
  const errors = []; page.on('pageerror', e => errors.push(String(e.message).slice(0, 160)));
  await page.addInitScript(([pl, f]) => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (f) window[f] = 1; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: pl })); }, [salva(), flag]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 25000 }); await sleep(800);
  await page.evaluate(() => { window.__CPM_CAREER.resolveOpening(); window.__CPM_SALTA153 = []; window.__CPM_G660 = []; window.__CPM_G1060 = []; }); await sleep(700);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); window.__CPM_CAREER.chiudi163(); } catch (e) {} }); await sleep(500);
  const t = await page.$('[data-cpm="salta163-tasto"]'); let premuto = false;
  if (t && !(await t.isDisabled().catch(() => true))) { try { await t.click({ timeout: 5000 }); await sleep(450); await page.click('[data-cpm="salta163-vai"]', { timeout: 5000 }); premuto = true; } catch (e) {} }
  if (!premuto) { await page.close(); return { premuto }; }
  await page.evaluate((js) => { try { (0, eval)(js); } catch (e) {} }, apri);
  const t0 = Date.now(); await sleep(400);
  while (Date.now() - t0 < 120000) { const st = await page.evaluate(() => { const e = document.querySelector('[data-cpm="salta163"]'); return e ? e.getAttribute('data-salta163') : 'x'; }); if (st !== 'corsa') break; await sleep(300); }
  const r = await page.evaluate(() => { const L = window.__CPM_SALTA153 || []; const f = L[0] || null; return { f, prima: f ? [f.motivo, f.chi, f.storia, f.imp].filter(Boolean).join(' · ') : '', g: window.__CPM_G1060 || [], riep: (document.querySelector('[data-cpm="salta163-riepilogo"]') || {}).innerText || '' }; });
  await page.close(); return { premuto, errors, ...r };
}
try {
  for (const [braccio, flag] of [['verde', null], ['rosso', '__CPM_NO_G1060']]) {
    console.log(`${braccio.toUpperCase()}${flag ? ' (' + flag + ')' : ''}`);
    let bocciati = 0, routine = 0;
    for (const [nome, apri, rout, prima] of CASI) {
      const v = await corsa(apri, flag);
      if (!v.premuto) { ok(false, `${braccio} ${nome}: tasto non premibile — non giudicato`); continue; }
      const fermataQui = prima.test(v.prima) && (v.f && v.f.w <= 6);
      console.log(`    ${nome}: prima fermata «${v.prima}» (w${v.f && v.f.w}) · risposte da sola ${JSON.stringify(v.g.map(x => x.tipo))} · errori ${v.errors.length}`);
      if (v.errors.length) ok(false, `${braccio} ${nome}: errori di pagina (${v.errors[0]})`);
      if (!rout) { ok(fermataQui, `${braccio} ${nome}: ferma ancora la corsa («${v.prima}»)`); continue; }
      routine++;
      if (braccio === 'verde') ok((!fermataQui || /momento con firma/.test(v.prima)) && v.g.length >= 1, `verde ${nome}: passa da sola (risposta registrata, nessuna fermata «${prima.source}» alla settimana 5-6)`);
      else if (fermataQui) bocciati++;
    }
    if (braccio === 'rosso') ok(bocciati === routine, `rosso bocciato: ${bocciati}/${routine} finestre di routine fermano la corsa col motivo di prima`);
  }
} finally { await browser.close(); srv.close(); }
console.log(fails.length ? `❌ ROSSO — salto-1060: ${fails.join(' · ')}` : '✅ VERDE — salto-1060 (impulsi senza scelta vera passano da soli, anche procuratore e mister, rosso bocciato)');
process.exit(fails.length ? 1 : 0);
