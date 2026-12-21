#!/usr/bin/env node
/* [giro 1095 · PO-1325, Antonio 20/12 «Le scene con i bambini devono essere credibili!»] GUARDIANO dei bambini negli impegni
   (reparto pediatrico e scuola calcio), corpi accesi, telefono 412x915, le due scene in parallelo.
   A ogni bambino ha un volto di figurina, tutti diversi fra loro e dall'eroe (prima: lo stesso volto adulto per tutti)
   B ogni bambino ha la testa cotta E rimodellata da bambino (stato.cotti1095, _bimboCotto1095)
   C a meta' e a fine carrellata (fase FISSATA su stato.t0, lezione 1043) teste e piedi di tutti i corpi stanno nel quadro
   D i bambini guardano verso la camera (scarto <= 110 gradi; prima: di spalle)
   E l'eroe ha la sua statura vera (<= 1,98 m sui vertici; prima 2,06) e i bambini in piedi sono almeno 0,58 di lui
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G1095 = scena di prima) deve uscire rosso. Uscita 0 solo se il braccio chiesto da' l'esito atteso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const CASI = [['wi_ospedale', 'ospedale', 3], ['wi_giovani_accademia', 'scuola', 4]];
const SAVE = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 9,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 55, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } } };
/* [giro 1108] il bambino vero (modello RenderHub) lo guarda bimbo-1108: qui si guarda il percorso di riserva (corpo adulto rimpicciolito
   con la testa della figurina), che resta quando il modello non c'e' */
const W = Object.assign({ __CPM_GLB: true, __CPM_IMPEGNI863: 1, __CPM_TIENI1095: 1, __CPM_G1234W: 1, __CPM_NO_G1108: true }, ROSSO ? { __CPM_NO_G1095: true } : {});
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
await Promise.all(CASI.map(async ([id, tipo, nb]) => {
  const ko = (k, m) => esiti.push({ tipo, k, ok: false, m }), ok = (k, m) => esiti.push({ tipo, k, ok: true, m });
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  try {
    await page.addInitScript(o => { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: SAVE, w: W });
    await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 150000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 120000 }); await sleep(1500);
    try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
    await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 90000 });
    await page.evaluate(i => window.__CPM_CAREER.apriImpulso(i), id); await sleep(1500);
    await page.evaluate(() => { const c = [...document.querySelectorAll('button')].find(x => x.offsetParent && /Firmo|Ci vado con|Vado —|Lo pago io/.test(x.textContent || '')); if (c) c.click(); });
    await page.waitForFunction(() => window.__CPM_IMP863 && window.__CPM_IMP863.pronta, null, { timeout: 150000 });
    /* la testa cotta arriva dopo: si aspetta l'evento (tetto 150 s, lezione 1043), scaduto = si giudica quello che c'e' */
    await page.waitForFunction(n => (window.__CPM_IMP863.cotti1095 || 0) >= n, nb, { timeout: 150000 }).catch(() => {});
    const T0 = await page.evaluate(() => window.__CPM_IMP863._teste1095());
    const K = T0.filter(t => t.bimbo), E = T0.find(t => !t.bimbo);
    if (K.length !== nb) ko('bambini', `${K.length} invece di ${nb}`);
    const v = K.map(t => t.volto);
    if (v.some(x => x == null)) ko('A', `bambini senza volto di figurina: ${v.filter(x => x == null).length}/${K.length}`);
    else if (new Set(v).size !== v.length || (E && v.includes(E.volto))) ko('A', `volti ripetuti ${JSON.stringify(v)} eroe ${E && E.volto}`);
    else ok('A', `volti ${JSON.stringify(v)}`);
    const c = await page.evaluate(() => window.__CPM_IMP863.cotti1095 || 0);
    if (c < K.length) ko('B', `teste cotte e rimodellate ${c}/${K.length}`); else ok('B', `${c}/${K.length}`);
    for (const [nome, dt] of [['meta', 4500], ['fine', 9500]]) {
      await page.evaluate(d => { window.__CPM_IMP863.t0 = performance.now() - d; }, dt); await sleep(1500);
      const T = await page.evaluate(() => window.__CPM_IMP863._teste1095());
      const fuori = T.filter(t => [t.ndcTesta, t.ndcPiedi].some(q => !q || Math.abs(q[0]) > 1 || Math.abs(q[1]) > 1));
      if (fuori.length) ko('C', `${nome}: ${fuori.length} corpi fuori quadro ${JSON.stringify(fuori.map(t => [t.ndcTesta, t.ndcPiedi]))}`);
      else ok('C', `${nome}: ${T.length} corpi in quadro`);
      if (nome === 'meta') {
        const s = T.filter(t => t.bimbo).map(t => t.camVerso), mx = Math.max(...s);
        if (mx > 110) ko('D', `bambino di spalle: scarti ${JSON.stringify(s)}`); else ok('D', `scarti ${JSON.stringify(s)}`);
      }
    }
    /* E statura vera (vertici, testimone prop1234): eroe entro 1,98 m e bambini almeno 0,58 di lui (prima 2,06 m e 0,52-0,57) */
    const P = await page.evaluate(() => window.__CPM_IMP863.prop1234 || []); const pe = P.find(x => !x.bimbo), pk = P.filter(x => x.bimbo && !/sitting/.test(x.clip || ''));
    if (!pe || !pk.length) ko('E', 'stature non misurate'); else { const r = Math.min(...pk.map(x => x.statura)) / pe.statura;
      if (pe.statura > 1.98 || r < 0.58) ko('E', `eroe ${pe.statura} m, bambino piu' basso ${(r * 100).toFixed(0)}% dell'eroe`); else ok('E', `eroe ${pe.statura} m, bambini >= ${(r * 100).toFixed(0)}%`); }
    if (err.length) ko('errori', JSON.stringify(err));
  } catch (e) { ko('sonda', String(e.message).slice(0, 200)); }
  await ctx.close();
}));
await b.close(); srv.close();
for (const e of esiti) console.log(`${e.ok ? 'ok ' : 'NO '} ${e.tipo} ${e.k}: ${e.m}`);
const rosso = esiti.some(e => !e.ok), sonda = esiti.some(e => e.k === 'sonda' || e.k === 'bambini');
console.log(`bimbi-1095 braccio ${ROSSO ? 'ROSSO' : 'VERDE'}: ${rosso ? 'rosso' : 'verde'}`);
if (sonda) { console.log('esito: NON GIUDICATO (sonda)'); process.exit(2); }
process.exit(ROSSO ? (rosso ? 0 : 1) : (rosso ? 1 : 0));
