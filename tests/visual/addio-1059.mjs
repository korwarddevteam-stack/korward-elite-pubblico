#!/usr/bin/env node
/* [giro 1059 · PO-1252] GUARDIANO «POST DI ARRIVEDERCI AI TIFOSI» — non-gate, carriera/profilo, telefono 412x915.
 *   A il primo passaggio non scrive nessun saluto (nessun club lasciato).
 *   B passaggio: cambiando club compare UN post «addio» nel feed del Profilo col nome del club lasciato, gli anni (da history) e i trofei
 *     di quel club (da trophies), tre commenti, riquadro [data-cpm="post-addio1059"], seguaci in piccolo aumento, nessun effetto su fiducia/spogliatoio/morale.
 *   C scadenza (contractExpired), D cessione (transferListed), E prestito (loan), F giovanili (proStatus u18 → pro): ognuno col suo motivo.
 *   G idempotenza: un ri-render non scrive un secondo saluto; nessun nome reale (testi solo con i club del gioco).
 * Uso: node addio-1059.mjs → verde. CPM_PROVA_ROSSO=1 → accende anche __CPM_NO_G1059 e pretende B..F rossi. CPM_FOTO1059=prefisso → foto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = !!process.env.CPM_PROVA_ROSSO;
const FOTO = process.env.CPM_FOTO1059 || '';
const C1 = { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 70, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' };
const C2 = { id: 'b01', n: 'Sportverein Hochberg', a: 'HOC', p: 88, c: '#1d4ed8', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' };
const C3 = { id: 'b07', n: 'Union Nordhafen', a: 'NOR', p: 75, c: '#16a34a', c2: '#ffffff', nat: '🇩🇪', lg: 'Deutsche Liga' };
const C4 = { id: 'b09', n: 'Atletico Valmar', a: 'VAL', p: 72, c: '#f59e0b', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' };
const BASE = { name: 'Sim Addio', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 3, week: 3, age: 22, ovr: 70, tutorialDone: true, club: C1,
  stats: { 'velocità': 70, tecnica: 70, fisico: 70, 'mentalità': 70, tiro: 70, passaggio: 70, dribbling: 70, posizionamento: 70 },
  form: 70, morale: 70, fatigue: 10, popularity: 20, coachTrust: 60, teamChemistry: 60, value: 2, contract: { duration: 3, wage: 3808, expiresAtSeason: 6 },
  history: [{ season: 1, club: 'FC Werkstadt', goals: 5 }, { season: 2, club: 'FC Werkstadt', goals: 7 }],
  trophies: [{ season: 1, club: 'FC Werkstadt', league: 'Coppa', type: 'cup' }, { season: 2, club: 'FC Werkstadt', league: 'Deutsche Liga' }, { season: 2, club: 'Altro Club', league: 'Coppa', type: 'cup' }] };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();

async function apri(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, rosso }) => { window.__CPM_GLB = false; if (rosso) window.__CPM_NO_G1059 = true; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: BASE, rosso });
  for (let t = 0; t < 3; t++) { try { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); break; } catch (e) { if (t === 2) throw e; } }
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(800);
  return { page, ctx, err };
}
const snap = (page) => page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(); const s = P.social || null; return { s, post: s && s.post || [], ct: P.coachTrust, tc: P.teamChemistry, mo: P.morale, wk: P.week }; });
const profilo = async (page) => { await page.evaluate(() => window.__CPM_CAREER.goTab('profile')); await sleep(700); };
const patch = (page, o) => page.evaluate(o => window.__CPM_CAREER.patch(o), o);
const addii = (x) => x.post.filter(p => p.tono === 'addio');

async function giro(rosso) {
  const o = { A: [], B: [], C: [], D: [], E: [], F: [], G: [] };
  const { page, ctx, err } = await apri(rosso);
  let p = await snap(page); console.log('  A ' + JSON.stringify({ n: p.s && p.s.n, addii: addii(p).length }));
  if (addii(p).length) o.A.push('A: un saluto senza aver lasciato nessun club');
  // B: passaggio C1 -> C2
  await patch(page, { club: C2 }); await sleep(900);
  let q = await snap(page); let a = addii(q)[0];
  console.log('  B ' + JSON.stringify({ a: a && { mot: a.mot, club: a.club, anni: a.anni, tr: a.tr, txt: a.txt, comm: (a.comm || []).length, d: a.d }, n: [p.s && p.s.n, q.s && q.s.n], ct: [p.ct, q.ct] }));
  if (!a) o.B.push('B: nessun saluto dopo il cambio di club');
  else {
    if (a.mot !== 'passaggio') o.B.push('B: motivo ' + a.mot + ' (atteso passaggio)');
    if (a.club !== 'FC Werkstadt') o.B.push('B: club lasciato ' + a.club);
    if (a.anni !== '3 anni') o.B.push('B: anni «' + a.anni + '» (attesi 3: storia 1-2 + stagione in corso)');
    if (a.tr !== 2) o.B.push('B: trofei ' + a.tr + ' (attesi 2 del club lasciato, non quello di «Altro Club»)');
    if (!/FC Werkstadt/.test(a.txt) || !/3 anni/.test(a.txt) || !/2 trofei/.test(a.txt)) o.B.push('B: il testo non nomina club, anni e trofei: ' + a.txt);
    if ((a.comm || []).length !== 3) o.B.push('B: commenti ' + (a.comm || []).length);
    if (!(a.d > 0)) o.B.push('B: nessun seguace in piu\'');
    if (q.ct !== p.ct || q.mo !== p.mo) o.B.push('B: il saluto ha toccato fiducia o morale ' + JSON.stringify({ ct: [p.ct, q.ct], mo: [p.mo, q.mo] }));
  }
  await profilo(page);
  const dom = await page.evaluate(() => { const e = document.querySelector('[data-cpm="post-addio1059"]'); return e ? { t: e.innerText, b: e.querySelectorAll('b').length } : null; });
  if (!dom) o.B.push('B: il riquadro del saluto non e\' nel Profilo'); else if (dom.b !== 3 || !/Werkstadt/.test(dom.t)) o.B.push('B: riquadro incompleto ' + JSON.stringify(dom));
  await page.evaluate(() => { const e = document.querySelector('[data-cpm="social853"]'); if (e) { e.scrollIntoView({ block: 'start' }); window.scrollBy(0, -10); } }); await sleep(400);
  if (FOTO && !rosso) await page.locator('[data-cpm="social853"]').screenshot({ path: FOTO + '-passaggio.png' }).catch(() => {});
  // G: idempotenza
  await page.evaluate(() => window.__CPM_CAREER.bump()); await sleep(700);
  const g = await snap(page); if (addii(g).length !== (a ? 1 : 0)) o.G.push('G: i saluti diventano ' + addii(g).length + ' dopo un ri-render');
  // C: scadenza C2 -> C3
  await patch(page, { contractExpired: true }); await sleep(700);
  await patch(page, { club: C3, contractExpired: false }); await sleep(900);
  q = await snap(page); a = addii(q)[0]; console.log('  C ' + JSON.stringify({ mot: a && a.mot, club: a && a.club, txt: a && a.txt }));
  if (!a || a.mot !== 'scadenza' || a.club !== 'Sportverein Hochberg') o.C.push('C: scadenza non riconosciuta ' + JSON.stringify(a && { mot: a.mot, club: a.club }));
  // D: cessione C3 -> C4
  await patch(page, { transferListed: true }); await sleep(700);
  await patch(page, { club: C4, transferListed: false }); await sleep(900);
  q = await snap(page); a = addii(q)[0]; console.log('  D ' + JSON.stringify({ mot: a && a.mot, club: a && a.club, txt: a && a.txt }));
  if (!a || a.mot !== 'cessione' || a.club !== 'Union Nordhafen') o.D.push('D: cessione non riconosciuta ' + JSON.stringify(a && { mot: a.mot, club: a.club }));
  // E: prestito C4 -> C1
  await patch(page, { club: C1, loan: { parentClubId: 'b09', parentClub: C4, type: 'prestito', untilSeason: 4 } }); await sleep(900);
  q = await snap(page); a = addii(q)[0]; console.log('  E ' + JSON.stringify({ mot: a && a.mot, club: a && a.club, txt: a && a.txt }));
  if (!a || a.mot !== 'prestito' || a.club !== 'Atletico Valmar') o.E.push('E: prestito non riconosciuto ' + JSON.stringify(a && { mot: a.mot, club: a.club }));
  // F: giovanili (nuovo giro di pagina: la lega U18 e il salto a pro)
  await patch(page, { loan: null, club: C2 }); await sleep(900);
  await patch(page, { proStatus: 'u18', club: { ...C3, n: 'Union Nordhafen U18', name: 'Union Nordhafen U18', isU18: true } }); await sleep(900);
  await patch(page, { proStatus: 'pro', club: C1 }); await sleep(900);
  q = await snap(page); a = addii(q)[0]; console.log('  F ' + JSON.stringify({ mot: a && a.mot, club: a && a.club, txt: a && a.txt }));
  if (!a || a.mot !== 'giovanili') o.F.push('F: salto dalle giovanili non riconosciuto ' + JSON.stringify(a && { mot: a.mot, club: a.club }));
  if (err.length) o.G.push('errori di pagina: ' + err.slice(0, 2).join(' | '));
  await ctx.close(); return o;
}
let ok = true;
const v = await giro(false); const vr = Object.values(v).flat(); vr.forEach(x => console.log('  ✗ ' + x));
console.log(vr.length ? 'VERDE FALLITO' : 'VERDE OK: saluto per passaggio, scadenza, cessione, prestito e giovanili; club, anni e trofei nel testo; nessun effetto su fiducia/morale; nessun doppione'); if (vr.length) ok = false;
if (ROSSO) { const rr = await giro(true); [...rr.B, ...rr.C, ...rr.D, ...rr.E, ...rr.F].slice(0, 5).forEach(x => console.log('  (rosso) ' + x));
  const rok = rr.B.length > 0 && rr.C.length > 0 && rr.D.length > 0 && rr.E.length > 0 && rr.F.length > 0; console.log(rok ? 'ROSSO ATTESO OK: con __CPM_NO_G1059 nessun saluto (B, C, D, E e F cadono)' : 'ROSSO NON RIUSCITO'); if (!rok) ok = false; }
await browser.close(); srv.close(); process.exit(ok ? 0 : 1);
