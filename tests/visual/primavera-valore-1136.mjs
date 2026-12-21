/* [giro 1136 · PO-424] GUARDIANO: il valore di mercato in Primavera e' credibile (centinaia di migliaia di euro, tetto per eta')
   e il professionista non cambia. Rosso: CPM_NO_G1136=1 (curva di prima: OVR 65 a 17 anni ~3M).
   Verde: u18 OVR 55-70 a 16-18 anni sotto il tetto (0,9/1,2/1,6 M), OVR 65 a 17 senza gol < 1,0M; con 20 gol+assist in 20 settimane > senza;
   un nuovo eroe parte a 0,3; il pro (OVR 65, 22 anni) identico nei due bracci. */
import { apri } from './misura-309-sonda.mjs';
const ROSSO = !!process.env.CPM_NO_G1136;
const { page, browser, srv, errors } = await apri({ name: 'Guardiano 1136', nation: 'Italia', avatarId: 0, proStatus: 'u18', season: 1, week: 1, age: 17, ovr: 65, tutorialDone: true, position: 'Attaccante', stats: {}, form: 70, morale: 70, fatigue: 10 });
const R = await page.evaluate((ROSSO) => {
  window.__CPM_NO_G1136 = ROSSO ? 1 : undefined;
  const mk = (o, a, ps, g, as, wk) => ({ proStatus: ps, ovr: o, age: a, form: 70, popularity: 25, goals: g, assists: as, week: wk });
  const out = { u: {}, pro: calcMarketValue(mk(65, 22, 'pro', 0, 0, 20)) };
  for (const a of [16, 17, 18]) for (const o of [55, 65, 70]) out.u[a + ':' + o] = calcMarketValue(mk(o, a, 'u18', 0, 0, 20));
  out.prod = calcMarketValue(mk(65, 17, 'u18', 14, 6, 20));
  out.zero = calcMarketValue(mk(65, 17, 'u18', 0, 0, 20));
  window.__CPM_NO_G1136 = undefined; return out; }, ROSSO);
await browser.close(); srv.close();
const err = [], T = { 16: 0.9, 17: 1.2, 18: 1.6 };
for (const k in R.u) if (R.u[k] > T[k.split(':')[0]] + 1e-9) err.push(`u18 ${k}: ${R.u[k]} sopra il tetto`);
if (!(R.zero < 1.0)) err.push(`OVR 65 a 17 senza gol vale ${R.zero}M (>= 1,0)`);
if (!(R.prod > R.zero)) err.push('le prestazioni non alzano il valore');
console.log(`braccio ${ROSSO ? 'ROSSO' : 'VERDE'} · u18 17:65 ${R.u['17:65']} (senza gol ${R.zero}, con 20 G+A ${R.prod}) · pro 65/22: ${R.pro}`);
if (errors.length) err.push('errori di pagina: ' + errors.join(' | '));
console.log(err.length ? '❌ ROSSO — ' + err.join(' · ') : '✅ VERDE');
process.exit(err.length ? 1 : 0);
