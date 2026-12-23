/* [giro 1518 · PO-1740] GUARDIANO delle cinque scelte di Antonio del 23/12 (forma, preparatore, vice-mister, rinnovo, sponsor).
   Carriera sintetica (eroe Attaccante, OVR 85, FC Partenope p88, ingaggio 5.000 a settimana), banco __CPM_CAREER, gare SIMULATE (step):
   A forma: dopo una gara simulata vinta la forma sale di almeno 6, persa scende di almeno 3 (+8/+2/-5 come dal vivo; prima richiamo ±2).
   B preparatore: da 100 con fatica bassa, in 6 settimane cala (torna piano verso 60; prima restava 100).
   C vice-mister: da 50 con le ultime 4 gare a voto 7,4 sale (prima fermo: serviva forma >= 72).
   D rinnovo: l'offerta del club (trattativa vera, nego1008) e' almeno il 60% della stima del procuratore meno l'8% del presidente.
   E sponsor: la stessa offerta (popolarita' 80) in un club p52 vale circa la meta' che in un club p90 (x0,70 contro x1,4).
   F [giro 1519] forma che torna verso 70 del 10% a gara (scelta di Antonio 23/12 «Torna piano verso 70»).
   Rosso: CPM_ROSSO=1 (arma __CPM_NO_G1518, __CPM_NO_G1518R, __CPM_NO_G1518S, __CPM_NO_G1519) → deve fallire su tutte e cinque. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = !!process.env.CPM_ROSSO;
const fail = []; const esito = {}; const ok = (k, m) => { esito[k] = true; console.log('  ✓ ' + k + ' ' + m); }; const ko = (k, m) => { esito[k] = false; fail.push(k); console.log('  ✗ ' + k + ' ' + m); };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
await page.addInitScript(R => { window.__CPM_GLB = false; window.__CPM_SIM_NAT = 1; if (R) { window.__CPM_NO_G1518 = 1; window.__CPM_NO_G1518R = 1; window.__CPM_NO_G1518S = 1; window.__CPM_NO_G1519 = 1; }
  const st = {}; ['velocità', 'tecnica', 'fisico', 'mentalità', 'tiro', 'passaggio', 'dribbling', 'posizionamento'].forEach(k => st[k] = 85);
  if (!sessionStorage.getItem('s1518')) { sessionStorage.setItem('s1518', '1'); localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: { name: 'Guido Scelte', nation: 'Italia', avatarId: 0, proStatus: 'pro', proSeason: 1, season: 1, week: 1, age: 25, ovr: 85, position: 'Attaccante', tutorialDone: true, popularity: 40,
    club: { id: 'nap', n: 'FC Partenope', a: 'PAR', p: 88, c: '#0ea5e9', c2: '#fff', nat: '🇮🇹', lg: 'Lega A' }, stats: st, form: 70, morale: 70, coachTrust: 75, fatigue: 10, contract: { duration: 1, wage: 5000, expiresAtSeason: 1 } } })); } }, ROSSO);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(800);
const snap = () => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); return { w: p.week, nmh: (p.matchHistory || []).length, m: (p.matchHistory || []).slice(-1)[0] || null, form: p.form, fit: p.fitnessCoachRel, ass: p.assistantCoachRel, fat: p.fatigue }; });
const step = async () => { const r = await page.evaluate(() => window.__CPM_CAREER.step()); await sleep(250); await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(100); return r; };
for (let i = 0; i < 3; i++) await step();/* oltre l'apertura di stagione */
/* A forma */
const coppie = [];
for (let i = 0; i < 14 && coppie.length < 8; i++) { await page.evaluate(() => window.__CPM_CAREER.patch({ form: 70, returnPenaltyWeeks: 0, injured: false, isSuspended: false })); await sleep(150);
  const a = await snap(); await step(); const z = await snap();
  if (z.nmh > a.nmh && z.m && typeof z.m.rating === 'number') coppie.push({ esito: z.m.won ? 'V' : z.m.drew ? 'N' : 'P', d: z.form - 70 }); }
const vint = coppie.filter(c => c.esito === 'V'), pers = coppie.filter(c => c.esito === 'P');
console.log('A coppie', JSON.stringify(coppie));
if (!vint.length && !pers.length) ko('A', 'nessuna gara simulata vinta o persa: cieco');
else if (vint.every(c => c.d >= 6) && pers.every(c => c.d <= -3)) ok('A', `vinte ${vint.map(c => c.d).join(',') || '-'} · perse ${pers.map(c => c.d).join(',') || '-'}`);
else ko('A', `vinte ${vint.map(c => c.d).join(',') || '-'} · perse ${pers.map(c => c.d).join(',') || '-'}`);
/* B preparatore */
await page.evaluate(() => window.__CPM_CAREER.patch({ fitnessCoachRel: 100, fatigue: 10 })); await sleep(150);
for (let i = 0; i < 6; i++) { await page.evaluate(() => window.__CPM_CAREER.patch({ fatigue: 10 })); await step(); }
const fB = (await snap()).fit; (fB < 99 ? ok : ko)('B', `preparatore da 100 a ${fB} in 6 settimane`);
/* C vice-mister */
await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const mh = (p.matchHistory || []).slice(); for (let i = 0; i < 4; i++) mh.push({ season: p.season, week: p.week, opponent: 'X', homeScore: 1, awayScore: 0, goals: 0, assists: 0, rating: 7.4, won: true, drew: false, isHome: true });
  window.__CPM_CAREER.patch({ assistantCoachRel: 50, form: 60, matchHistory: mh }); }); await sleep(150);
let saliti = 0; for (let i = 0; i < 6; i++) { const a = (await snap()).ass; await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const mh = (p.matchHistory || []).slice(); for (let k = 0; k < 4; k++) mh.push({ season: p.season, week: p.week, opponent: 'X', homeScore: 1, awayScore: 0, goals: 0, assists: 0, rating: 7.4, won: true, drew: false, isHome: true }); window.__CPM_CAREER.patch({ form: 60, matchHistory: mh }); }); const r = await step(); const zz = await snap(); const z = zz.ass; if (z > a) saliti++; }
const aC = (await snap()).ass; (saliti >= 2 && aC >= 52 ? ok : ko)('C', `vice-mister da 50 a ${aC} (salito ${saliti} volte in 6 passi, cioe' 3 settimane)`);
/* D rinnovo */
const d = await page.evaluate(async () => { const C = window.__CPM_CAREER; const p = C.snapshot();
  C.patch({ contractExpired: false, contract: { ...(p.contract || {}), duration: 1, wage: 5000 }, renewalSeason: 0, rinnRif165b: 0, hasAgent: false, agentRenewalBonus: 0, coachTrust: 80, ruoloPromesso94: { r: 'titolare', s: p.season }, goals: 0, history: [] });
  await new Promise(r => setTimeout(r, 400)); C.nego1008(); await new Promise(r => setTimeout(r, 800));
  const box = [...document.querySelectorAll('div')].find(x => x.childElementCount === 0 && /\/ anno$/.test((x.innerText || '').trim()));
  const q = C.snapshot(); return { offerta: box ? box.innerText : null, stima: _ovrToWageWeekly133(q.ovr || 85, (q.club && q.club.p) || 60), ovr: q.ovr, neg: /Negoziazione Contratto/.test(document.body.innerText || '') }; });
const eur = s => { if (!s) return null; const t = s.replace(/\s/g, ''); const m = t.match(/€?([\d.,]+)(mln|mila|k)?/i); if (!m) return null; let v = parseFloat(m[1].replace(/\./g, '').replace(',', '.')); if (/^mln$/i.test(m[2] || '')) v *= 1e6; else if (/^(k|mila)$/i.test(m[2] || '')) v *= 1e3; return v; };
const annuo = eur(d.offerta), min = d.stima * 52 * 0.60 * 0.92 * 0.97;
console.log('D', JSON.stringify(d), 'annuo', annuo, 'minimo', Math.round(min));
if (!d.neg || annuo == null) ko('D', 'trattativa non aperta o cifra non letta: cieco'); else (annuo >= min ? ok : ko)('D', `offerta ${d.offerta} contro minimo ${Math.round(min / 1e3)}k (60% della stima ${Math.round(d.stima * 52 / 1e3)}k/anno)`);
/* E sponsor */
const e = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const base = { ...p, popularity: 80, sponsors: [], sponsorDecl: null };
  const a = sponsorView({ ...base, club: { ...p.club, p: 52 } }), z = sponsorView({ ...base, club: { ...p.club, p: 90 } }); return { a: a && a.weekly, z: z && z.weekly, t: a && a.tier }; });
if (!e.a || !e.z) ko('E', 'nessuna offerta di sponsor: cieco'); else (e.a / e.z < 0.6 ? ok : ko)('E', `sponsor ${e.t}: club p52 ${e.a}/sett, club p90 ${e.z}/sett (rapporto ${(e.a / e.z).toFixed(2)})`);
/* F [giro 1519 · PO-1736] forma che torna verso 70: da 90 una sconfitta toglie almeno 7 (-5 e -2 di richiamo), da 50 una vittoria da' almeno 10 (+8 e +2) */
const cF = []; try { await page.keyboard.press('Escape'); } catch (e) {} await page.evaluate(() => window.__CPM_CAREER.dismiss()); await sleep(300);/* dopo la trattativa di D */
for (let i = 0; i < 24 && cF.length < 8; i++) { const f0 = cF.length % 2 ? 50 : 90; await page.evaluate(f => window.__CPM_CAREER.patch({ form: f, returnPenaltyWeeks: 0, injured: false, isSuspended: false }), f0); await sleep(150);
  const a = await snap(); await step(); const z = await snap();
  if (z.nmh > a.nmh && z.m && typeof z.m.rating === 'number') cF.push({ f0, esito: z.m.won ? 'V' : z.m.drew ? 'N' : 'P', d: z.form - f0 }); }
console.log('F coppie', JSON.stringify(cF));
const att = c => (c.esito === 'V' ? 8 : c.esito === 'N' ? 2 : -5) + Math.round((70 - c.f0) * 0.10);
const fuori = cF.filter(c => Math.abs(c.d - att(c)) > 1);
if (cF.length < 4) ko('F', `solo ${cF.length} gare: cieco`);
else (!fuori.length ? ok : ko)('F', `${cF.length} gare: risultato + richiamo verso 70 (±1) ${cF.length - fuori.length}/${cF.length}` + (fuori.length ? ' · fuori: ' + fuori.map(c => `da ${c.f0} ${c.esito} ${c.d} (atteso ${att(c)})`).join(', ') : ''));
if (errs.length) ko('X', 'errori pagina: ' + errs.slice(0, 2).join(' | '));
await b.close(); srv.close();
const tutti = ['A', 'B', 'C', 'D', 'E', 'F'];
if (ROSSO) { const rossi = tutti.filter(k => esito[k] === false); const tuttiRossi = rossi.length === tutti.length && !esito.X;
  console.log(tuttiRossi ? '✅ ROSSO come atteso: ' + rossi.join(',') : '❌ il braccio rosso non fallisce su: ' + tutti.filter(k => esito[k] !== false).join(',')); process.exit(tuttiRossi ? 0 : 1); }
console.log(fail.length ? '❌ ROSSO: ' + fail.join(',') : '✅ VERDE: forma, preparatore, vice-mister, rinnovo e sponsor come scelti'); process.exit(fail.length ? 1 : 0);
