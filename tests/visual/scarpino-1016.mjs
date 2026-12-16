#!/usr/bin/env node
/* [giro 1016 · PO-1205] GUARDIANO «LO SPONSOR DELLO SCARPINO» — non-gate, carriera/Home, telefono 412x915.
 *   A popolarita' 56, nessuno sponsor: in Home la card «Lo sponsor dello scarpino» con TRE offerte (soldi · gol · prestigio),
 *     tre marchi diversi della fascia tecnica; la vecchia offerta unica non c'e'.
 *   B «Soldi subito»: il conto sale dell'assegno mostrato, il fisso firmato e' quello mostrato, la card sparisce.
 *   C «Bonus gol» (stesso salvataggio, sponsor azzerati): tre gol nuovi in stagione → l'economia della settimana paga 3 x premio
 *     una volta sola (la seconda settimana senza gol nuovi paga 0); stagione nuova → si riparte da zero gol.
 *   D «Prestigio»: popolarita' +6 alla firma.
 * Uso: node scarpino-1016.mjs → verde. CPM_PROVA_ROSSO=1 → anche __CPM_NO_G1016 e pretende A rosso (offerta unica di prima).
 * CPM_FOTO1016=<prefisso> → foto della card. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = !!process.env.CPM_PROVA_ROSSO;
const FOTO = process.env.CPM_FOTO1016 || '';
const CLUB = { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 70, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' };
const BASE = { name: 'Sim Scarpino', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 3, age: 22, ovr: 72, tutorialDone: true, club: CLUB,
  stats: { 'velocità': 72, tecnica: 72, fisico: 72, 'mentalità': 72, tiro: 72, passaggio: 72, dribbling: 72, posizionamento: 72 },
  form: 70, morale: 70, fatigue: 10, popularity: 56, coachTrust: 60, teamChemistry: 60, value: 3, goals: 4, bankBalance: 100000,
  contract: { duration: 3, wage: 3808, expiresAtSeason: 5 } };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();

async function apri(rosso) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, rosso }) => { window.__CPM_GLB = false; if (rosso) window.__CPM_NO_G1016 = true; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: BASE, rosso });
  for (let t = 0; t < 3; t++) { try { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); break; } catch (e) { if (t === 2) throw e; } }
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(800);
  return { page, ctx, err };
}
const tab = async (page, t) => { await page.evaluate(t => window.__CPM_CAREER.goTab(t), t); await sleep(700); };
const patch = async (page, o) => { await page.evaluate(o => window.__CPM_CAREER.patch(o), o); await sleep(700); };
const snap = (page) => page.evaluate(() => window.__CPM_CAREER.snapshot());
const carta = (page) => page.evaluate(() => { const c = document.querySelector('[data-cpm="scarpino1016"]');
  const b = c ? [...c.querySelectorAll('[data-scarpino1016]')].map(x => ({ k: x.getAttribute('data-scarpino1016'), t: x.innerText })) : [];
  return { nuova: !!c, vecchia: !!document.querySelector('[data-cpm="sponsor335"]'), b, offerte: (typeof scarpinoOfferte1016 === 'function') ? scarpinoOfferte1016(window.__CPM_CAREER.snapshot()) : null }; });
const firma = async (page, k) => { await page.locator(`[data-scarpino1016="${k}"]`).first().click({ timeout: 8000 }); await sleep(900); };
const reset = async (page) => { await patch(page, { sponsors: [], sponsorDecl: null, popularity: 56, bankBalance: 100000, goals: 4, season: 2 }); await tab(page, 'dashboard'); };

async function giro(rosso) {
  const o = { A: [], B: [], C: [], D: [] };
  const { page, ctx, err } = await apri(rosso);
  await tab(page, 'dashboard');
  // A
  const a = await carta(page);
  console.log('  A ' + JSON.stringify({ nuova: a.nuova, vecchia: a.vecchia, bottoni: a.b.map(x => x.k), marchi: (a.offerte || []).map(x => x.brand) }));
  const marchi = new Set((a.offerte || []).map(x => x.brand));
  if (!a.nuova || a.b.length !== 3 || a.b.map(x => x.k).join() !== 'soldi,gol,prestigio') o.A.push('A: niente card con le tre offerte ' + JSON.stringify(a.b.map(x => x.k)));
  if (marchi.size !== 3) o.A.push('A: i tre marchi non sono diversi ' + JSON.stringify([...marchi]));
  if (a.vecchia) o.A.push('A: c\'e\' ancora l\'offerta unica');
  if (rosso) { await ctx.close(); return o; }
  if (FOTO) await page.locator('[data-cpm="scarpino1016"]').screenshot({ path: FOTO + '-offerte-412.png' }).catch(() => {});
  const of = Object.fromEntries(a.offerte.map(x => [x.k, x]));
  // B soldi
  let p0 = await snap(page); await firma(page, 'soldi'); let p1 = await snap(page); let c1 = await carta(page);
  const sB = (p1.sponsors || [])[0] || {};
  console.log('  B ' + JSON.stringify({ banca: [p0.bankBalance, p1.bankBalance], firma: of.soldi.firma, sponsor: sB, carta: c1.nuova }));
  if (p1.bankBalance - p0.bankBalance !== of.soldi.firma) o.B.push(`B: il conto sale di ${p1.bankBalance - p0.bankBalance}, assegno mostrato ${of.soldi.firma}`);
  if (sB.weekly !== of.soldi.weekly || sB.brand !== of.soldi.brand || sB.formula1016 !== 'soldi') o.B.push('B: accordo firmato diverso da quello mostrato ' + JSON.stringify(sB));
  if (c1.nuova || c1.vecchia) o.B.push('B: dopo la firma la card resta');
  // C gol
  await reset(page); await firma(page, 'gol'); p1 = await snap(page);
  const sC = (p1.sponsors || [])[0] || {};
  await patch(page, { goals: (p1.goals || 0) + 3 }); const p2 = await snap(page);
  const r = await page.evaluate(() => { const P = window.__CPM_CAREER.snapshot(), W = window.__CPM_CAREER.weeklyEconomyFields;
    const senza = { ...P, sponsors: P.sponsors.map(s => { const x = { ...s }; delete x.gol1016; return x; }) };
    const e1 = W(P), e0 = W(senza); const P2 = { ...P, ...e1 }; const e2 = W(P2); const e2s = W({ ...P2, sponsors: P2.sponsors.map(s => { const x = { ...s }; delete x.gol1016; return x; }) });
    const P3 = { ...P2, season: (P.season || 1) + 1, goals: 2 }; const e3 = W(P3); const e3s = W({ ...P3, sponsors: P3.sponsors.map(s => { const x = { ...s }; delete x.gol1016; return x; }) });
    return { d1: e1.bankBalance - e0.bankBalance, d2: e2.bankBalance - e2s.bankBalance, d3: e3.bankBalance - e3s.bankBalance, base: e1.sponsors && e1.sponsors[0].gol1016 }; });
  console.log('  C ' + JSON.stringify({ premio: of.gol.gol, sponsor: sC, gol: [p1.goals, p2.goals], r }));
  if (sC.formula1016 !== 'gol' || !sC.gol1016 || sC.gol1016.eur !== of.gol.gol) o.C.push('C: accordo bonus gol non firmato come mostrato ' + JSON.stringify(sC));
  if (r.d1 !== 3 * of.gol.gol) o.C.push(`C: tre gol nuovi pagano ${r.d1}, attesi ${3 * of.gol.gol}`);
  if (r.d2 !== 0) o.C.push(`C: la settimana dopo senza gol nuovi paga ${r.d2}`);
  if (r.d3 !== 2 * of.gol.gol) o.C.push(`C: stagione nuova con 2 gol paga ${r.d3}, attesi ${2 * of.gol.gol}`);
  // D prestigio
  await reset(page); p0 = await snap(page); await firma(page, 'prestigio'); p1 = await snap(page);
  console.log('  D ' + JSON.stringify({ pop: [p0.popularity, p1.popularity], sponsor: (p1.sponsors || [])[0] }));
  if (p1.popularity - p0.popularity !== 6) o.D.push(`D: popolarita' +${p1.popularity - p0.popularity}, attesa +6`);
  if (((p1.sponsors || [])[0] || {}).weekly !== of.prestigio.weekly) o.D.push('D: fisso firmato diverso da quello mostrato');
  if (err.length) o.D.push('errori di pagina: ' + err.slice(0, 2).join(' | '));
  await ctx.close(); return o;
}
let ok = true;
const v = await giro(false); const vr = Object.values(v).flat(); vr.forEach(e => console.log('  ✗ ' + e));
console.log(vr.length ? 'VERDE FALLITO' : 'VERDE OK: tre offerte per lo scarpino, ognuna firma e paga quello che mostra'); if (vr.length) ok = false;
if (ROSSO) { const rr = await giro(true); rr.A.slice(0, 3).forEach(e => console.log('  (rosso) ' + e));
  const rok = rr.A.length > 0; console.log(rok ? 'ROSSO ATTESO OK: con __CPM_NO_G1016 torna l\'offerta unica' : 'ROSSO NON RIUSCITO'); if (!rok) ok = false; }
await browser.close(); srv.close(); process.exit(ok ? 0 : 1);
