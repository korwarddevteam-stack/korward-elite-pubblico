/* [PO-439] GUARDIANO «La tua stagione fisica». Verde: dai 30 anni (settimane 1-4) la card in Home propone tre piani e salva la scelta; i piani
   cambiano davvero i due punti che decidono il corpo dell'eroe (weeklyGrowthFields e simInjuryRoll, gli handler veri via __CPM_CAREER):
   intensa = meno calo fisico e piu' infortuni, minuti = meno infortuni e meno stanchezza, tecnica = la tecnica non cala. Sotto i 30 nessuna card.
   Rosso: CPM_NO_G439=1 (nessuna card, nessun effetto). */
import { attendiSalvataggio543 } from './lib/attese-543.mjs';
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G439;
const CLUB = { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 66, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' };
const ST = { 'velocità': 78, tecnica: 80, fisico: 78, 'mentalità': 78, tiro: 80, passaggio: 76, dribbling: 78, posizionamento: 78 };
const BASE = { name: 'Eroe Fisico', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 9, week: 2, age: 33, ovr: 79, tutorialDone: true, position: 'Attaccante',
  club: CLUB, stats: ST, popularity: 50, morale: 60, fatigue: 40, contract: { duration: 2, wage: 9000, expiresAtSeason: 11 } };
const errs = [];
const { page, browser, srv, errors } = await apri(BASE);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G439 = 1; });
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(2500);
await page.waitForFunction(() => window.__CPM_CAREER && typeof window.__CPM_CAREER.weeklyGrowthFields === 'function', { timeout: 30000 });
const M = await page.evaluate((B) => {
  const C = window.__CPM_CAREER, out = {};
  const TECH = ['tiro', 'tecnica', 'dribbling', 'posizionamento'];
  for (const piano of [null, 'intensa', 'minuti', 'tecnica']) {
    const p = { ...B, fisico439: piano ? { s: B.season, piano } : null, weeklyPlan: [] };
    let calo = 0, caloTec = 0, fat = 0, n = 0, inf = 0;
    for (let k = 0; k < 1500; k++) { const g = C.weeklyGrowthFields(p, {}); if (typeof g === 'string') return { err: g };
      for (const key of Object.keys(B.stats)) { const d = (g.stats[key] || 0) - B.stats[key]; if (d < 0) { calo -= d; if (TECH.indexOf(key) >= 0) caloTec -= d; } }
      fat += g.fatigueDelta || 0; n++; }
    for (let s = 1; s <= 6000; s++) { const r = C.simInjuryRoll({ ...p, fatigue: 70 }, s * 7919, 1); if (r && r.injured) inf++; }
    out[piano || 'nessuno'] = { calo: +(calo / n).toFixed(3), caloTec: +(caloTec / n).toFixed(3), fat: +(fat / n).toFixed(2), inf };
  }
  return out; }, BASE);
console.log('misure', JSON.stringify(M));
const r = await page.evaluate(() => { const c = document.querySelector('[data-cpm="fisico-439"]'); return { card: !!c, n: c ? c.querySelectorAll('[data-piano439]').length : 0, over: document.documentElement.scrollWidth > 412 }; });
{ const el = page.locator('[data-cpm="fisico-439"]'); if (await el.count()) { await el.evaluate(e => e.scrollIntoView({ block: 'center' })); await sleep(300); await page.screenshot({ path: process.env.CPM_SHOT || '/tmp/fisico-439.png' }); } }
await page.evaluate(() => { const b = document.querySelector('[data-piano439="minuti"]'); if (b) b.click(); }); await attendiSalvataggio543(page, { motivo: 'fisico-439 r.33' });
r.salvato = await page.evaluate(() => { try { const p = JSON.parse(localStorage.getItem('cpm-v3')).player; return p.fisico439 ? p.fisico439.piano : null; } catch (e) { return null; } });
r.dopo = await page.evaluate(() => !!document.querySelector('[data-cpm="fisico-439"]'));
r.giovane = await page.evaluate((B) => typeof fisico439Aperto === 'function' ? fisico439Aperto({ ...B, age: 29 }) : null, BASE);
console.log('card', JSON.stringify(r));
await browser.close(); srv.close();
const N = M.nessuno || {}, I = M.intensa || {}, Mi = M.minuti || {}, Te = M.tecnica || {};
if (M.err) errs.push('weeklyGrowthFields: ' + M.err);
if (!(I.calo < N.calo * 0.75)) errs.push('preparazione intensa non riduce il calo fisico');
if (!(I.inf > N.inf * 1.15)) errs.push('preparazione intensa non alza il rischio d infortunio');
if (!(Mi.inf < N.inf * 0.8)) errs.push('gestione dei minuti non riduce gli infortuni');
if (!(Mi.fat < N.fat - 2)) errs.push('gestione dei minuti non riduce la stanchezza');
if (!(Te.caloTec === 0 && N.caloTec > 0)) errs.push('lavoro sulla tecnica non protegge la tecnica');
if (!r.card || r.n !== 4) errs.push('card «La tua stagione fisica» assente (attesi 4 piani: giro 2438 aggiunge «Qualche metro piu\' indietro»)');
if (r.salvato !== 'minuti' || r.dopo) errs.push('la scelta non si salva o la card non si chiude');
if (r.giovane !== false) errs.push('card aperta sotto i 30 anni');
if (r.over) errs.push('scroll orizzontale a 412 px');
if (errors.length) errs.push('errori: ' + errors.join(' | '));
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'}`);
console.log(errs.length ? '❌ ROSSO — ' + errs.join(' · ') : '✅ VERDE'); process.exit(errs.length ? 1 : 0);
