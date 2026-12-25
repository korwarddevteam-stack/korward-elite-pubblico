/* [giro 2438 · PO-2665, scelta di Antonio 25/12 09:29 «Sì, leggero, dai 33 anni»] GUARDIANO «L'eta' si sente a fine carriera».
   Fa invecchiare l'eroe con l'handler vero della settimana (__CPM_CAREER.weeklyGrowthFields: allenamento automatico + calo fisico), una
   settimana alla volta, dai 29 ai 39 anni, su N carriere (il calo usa Math.random: la media su molte carriere e' la misura).
   Verde: l'OVR mediano a 31 anni resta quello di prima (il calo nuovo parte dai 33), da 33 in poi scende piu' di prima ma con misura
   (leggero): valori nelle bande dichiarate qui sotto. Il quarto piano «Qualche metro piu' indietro» della card PO-439 esiste (cala piu'
   piano, ma su tiro, dribbling e corsa). Rosso: CPM_NO_G2438=1 (curva di prima: a 37 anni l'OVR resta sopra la banda).
   Uso: node eta-2438.mjs   (CPM_N=carriere, CPM_PIANO=intensa|minuti|tecnica|arretrato per misurare un piano, CPM_SOLO_MISURA=1 non giudica) */
import { apri } from './misura-309-sonda.mjs';
import { sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_NO_G2438, N = +(process.env.CPM_N || 40), PIANO = process.env.CPM_PIANO || null;
const CLUB = { id: 'aug', n: 'FC Augusta', a: 'AGS', p: 80, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' };
const ST = { 'velocità': 90, tecnica: 90, fisico: 87, 'mentalità': 87, tiro: 91, passaggio: 87, dribbling: 90, posizionamento: 90 };
const BASE = { name: 'Eroe Eta', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 12, week: 5, age: 29, ovr: 93, tutorialDone: true, position: 'Attaccante',
  club: CLUB, stats: ST, popularity: 60, morale: 65, fatigue: 35, form: 70, coachTrust: 70, contract: { duration: 3, wage: 20000, expiresAtSeason: 15 } };
const SETT = 38; /* settimane di stagione in cui avanza la crescita */
const { page, browser, srv, errors } = await apri(BASE);
if (ROSSO) await page.evaluate(() => { window.__CPM_NO_G2438 = 1; });
await page.getByText(/^\s*continua/i).last().click().catch(() => {}); await sleep(2000);
await page.waitForFunction(() => window.__CPM_CAREER && typeof window.__CPM_CAREER.weeklyGrowthFields === 'function', { timeout: 30000 });
const M = await page.evaluate(({ B, N, SETT, PIANO }) => {
  const C = window.__CPM_CAREER, curve = {}, tec = {};
  for (let c = 0; c < N; c++) {
    let p = { ...B, stats: { ...B.stats }, matchHistory: [{ rating: 6.9 }, { rating: 6.8 }, { rating: 7.0 }] };
    for (let age = 29; age <= 39; age++) {
      p = { ...p, age, season: B.season + age - 29, fisico439: PIANO ? { s: B.season + age - 29, piano: PIANO } : null };
      for (let w = 0; w < SETT; w++) {
        const g = C.weeklyGrowthFields({ ...p, sessionsThisWeek: 0, weeklyPlan: [] }, {});
        if (typeof g === 'string' || !g || !g.stats) return { err: String(g) };
        p = { ...p, stats: g.stats, ovr: g.ovr, morale: g.morale, fatigue: 35 }; /* stanchezza ferma in fascia media: piano automatico di due sessioni + recupero */
      }
      (curve[age] = curve[age] || []).push(p.ovr);
      (tec[age] = tec[age] || []).push((p.stats.tiro + p.stats.tecnica) / 2);
    }
  }
  const med = a => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
  const out = {}; for (const k of Object.keys(curve)) out[k] = { med: med(curve[k]), min: Math.min(...curve[k]), max: Math.max(...curve[k]), tec: +(tec[k].reduce((s, x) => s + x, 0) / tec[k].length).toFixed(1) };
  return { curve: out, piani: (typeof PIANI439 !== 'undefined') ? PIANI439.map(x => x.id) : null };
}, { B: BASE, N, SETT, PIANO });
await browser.close(); srv.close();
if (M.err) { console.log('❌ ROSSO — weeklyGrowthFields: ' + M.err); process.exit(1); }
console.log('OVR a fine stagione per eta\' (mediana [min-max] · media tiro/tecnica), ' + N + ' carriere' + (PIANO ? ', piano ' + PIANO : '') + ':');
for (const a of Object.keys(M.curve)) { const r = M.curve[a]; console.log(`  ${a} anni: ${r.med}  [${r.min}-${r.max}]  · tec ${r.tec}`); }
console.log('piani della card:', JSON.stringify(M.piani));
if (process.env.CPM_SOLO_MISURA) process.exit(0);
/* Bande (misurate il 25/12 su 7.999.708, curva di prima: 31→92 · 33→90 · 34→89 · 37→85 · 39→81). */
const C = M.curve, errs = [];
const v = a => (C[a] || {}).med;
if (!(v(31) >= 90)) errs.push(`a 31 anni ${v(31)} (deve restare come prima, >= 90)`);
if (!(v(34) >= 84 && v(34) <= 88)) errs.push(`a 34 anni ${v(34)} (banda 84-88)`);
if (!(v(37) >= 76 && v(37) <= 81)) errs.push(`a 37 anni ${v(37)} (banda 76-81)`);
if (!(v(39) >= 69 && v(39) <= 76)) errs.push(`a 39 anni ${v(39)} (banda 69-76)`);
if (!(v(33) - v(37) >= 7)) errs.push(`fra 33 e 37 anni cala solo ${v(33) - v(37)} punti (>= 7)`);
if (!(M.piani && M.piani.indexOf('arretrato') >= 0)) errs.push('manca il piano «Qualche metro piu\' indietro» nella card PO-439');
if (errors.length) errs.push('errori: ' + errors.join(' | '));
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'}`);
console.log(errs.length ? '❌ ROSSO — ' + errs.join(' · ') : '✅ VERDE'); process.exit(errs.length ? 1 : 0);
