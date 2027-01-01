#!/usr/bin/env node
/* [giro 4262 · PO-4262, Antonio 30/12 e 01/01] GUARDIANO «L'AUTO SPORTIVA SI SUDA» — non-gate, Ufficio, telefono 412x915.
 *   A prima stagione da pro in corso (season = proSeason): l'auto costa 250.000, COMPRA spento, la riga dice «Disponibile dopo la prima stagione
 *     da professionista», il gioco non la dichiara comprabile nemmeno con 20 milioni sul conto, la supercar resta a 500.000.
 *   B stagione dopo: COMPRA acceso, clic = conto −250.000 e «✓ TUO», niente blocco.
 *   C chi l'aveva gia' comprata la tiene (niente blocco, niente differenza da pagare).
 * Uso: node auto-4262.mjs → verde. CPM_PROVA_ROSSO=1 → accende __CPM_NO_G4262 (150.000, nessuna condizione) e pretende A rosso. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = !!process.env.CPM_PROVA_ROSSO;
const CLUB = { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 74, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' };
const BASE = { name: 'Sim Livelli', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, proSeason: 2, week: 3, age: 20, ovr: 68, tutorialDone: true, club: CLUB, hasAgent: true,
  stats: { 'velocità': 68, tecnica: 68, fisico: 68, 'mentalità': 68, tiro: 69, passaggio: 68, dribbling: 68, posizionamento: 68 },
  form: 70, morale: 72, fatigue: 10, popularity: 20, coachTrust: 60, contract: { duration: 3, wage: 3808, expiresAtSeason: 5 }, bankBalance: 20000000, beni24: [], academy24: null };
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();

async function apri(rosso, extra) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, rosso }) => { window.__CPM_GLB = false; if (rosso) { window.__CPM_NO_G4262 = true; } localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: { ...BASE, ...extra }, rosso });
  for (let t = 0; t < 3; t++) { try { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); break; } catch (e) { if (t === 2) throw e; } }
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(800);
  await page.evaluate(() => window.__CPM_CAREER.goTab('ufficio')); await sleep(900);
  await page.waitForSelector('[data-cpm="beni24"]', { timeout: 10000 }).catch(() => {});
  return { page, ctx, err };
}

const leggi = (page) => page.evaluate(() => { const r = document.querySelector('[data-cpm="bene24-auto"]'), t = document.querySelector('[data-cpm="bene24-auto2"]'), P = window.__CPM_CAREER.snapshot(), d = BENI24.find(x => x.k === 'auto');
  return { riga: !!r, own: r && r.getAttribute('data-own') === '1', testo: r ? r.textContent : '', btn: !!(r && r.querySelector('button[data-cpm="bene24-compra-auto"]')),
    dis: !!(r && r.querySelector('button[data-cpm="bene24-compra-auto"]') && r.querySelector('button[data-cpm="bene24-compra-auto"]').disabled), blocco: !!(r && r.querySelector('[data-cpm="blocco4262"]')),
    prezzo: d.c, comprabile: beneComprabile759(P, d), bank: P.bankBalance, beni: P.beni24 || [], super: (beniCatalogo759().find(x => x.k === 'auto2') || {}).c }; });
async function giro(rosso) {
  const o = { A: [], B: [], C: [] };
  { const { page, ctx, err } = await apri(rosso, {}); const r = await leggi(page); console.log('  A ' + JSON.stringify({ ...r, testo: r.testo.slice(0, 90) }));
    if (!r.riga) o.A.push('A: riga dell\'auto assente');
    if (r.prezzo !== 250000) o.A.push('A: prezzo ' + r.prezzo + ' (atteso 250000)');
    if (r.super !== 500000) o.A.push('A: supercar ' + r.super + ' (attesi 500000)');
    if (!r.dis || r.comprabile) o.A.push('A: auto comprabile nella prima stagione da pro (tasto spento ' + r.dis + ', comprabile ' + r.comprabile + ')');
    if (!r.blocco || !/dopo la prima stagione da professionista/.test(r.testo)) o.A.push('A: la schermata non dice perche\' e\' bloccata');
    if (err.length) o.A.push('errori di pagina: ' + err.slice(0, 2).join(' | ')); await ctx.close(); }
  { const { page, ctx, err } = await apri(rosso, { season: 3 }); const r0 = await leggi(page); console.log('  B ' + JSON.stringify({ btn: r0.btn, dis: r0.dis, blocco: r0.blocco }));
    if (r0.dis || r0.blocco || !r0.comprabile) o.B.push('B: dopo la prima stagione l\'auto resta bloccata ' + JSON.stringify({ dis: r0.dis, blocco: r0.blocco, comprabile: r0.comprabile }));
    await page.click('[data-cpm="bene24-compra-auto"]').catch(e => o.B.push('B: clic COMPRA: ' + String(e.message).slice(0, 80))); await sleep(800);
    const r = await leggi(page); if (!r.own || !r.beni.includes('auto') || r0.bank - r.bank !== 250000) o.B.push('B: acquisto ' + JSON.stringify({ own: r.own, spesa: r0.bank - r.bank }));
    if (err.length) o.B.push('errori di pagina: ' + err.slice(0, 2).join(' | ')); await ctx.close(); }
  { const { page, ctx, err } = await apri(rosso, { beni24: ['auto'] }); const r = await leggi(page); console.log('  C ' + JSON.stringify({ own: r.own, blocco: r.blocco, bank: r.bank }));
    if (!r.own || r.blocco || r.bank !== 20000000) o.C.push('C: chi ha gia\' l\'auto ' + JSON.stringify({ own: r.own, blocco: r.blocco, bank: r.bank }));
    if (err.length) o.C.push('errori di pagina: ' + err.slice(0, 2).join(' | ')); await ctx.close(); }
  return o;
}
let ok = true;
const v = await giro(false); const vr = [...v.A, ...v.B, ...v.C]; vr.forEach(x => console.log('  ✗ ' + x));
console.log(vr.length ? 'VERDE FALLITO' : 'VERDE OK: auto sportiva a 250.000, bloccata nella prima stagione da pro col motivo scritto, acquistabile dopo, chi l\'ha la tiene'); if (vr.length) ok = false;
if (ROSSO) { const rr = await giro(true); [...rr.A].slice(0, 5).forEach(x => console.log('  (rosso) ' + x));
  const rok = rr.A.length > 0; console.log(rok ? 'ROSSO ATTESO OK: con __CPM_NO_G4262 tornano 150.000 e nessuna condizione' : 'ROSSO NON ROSSO: il guardiano non vede la differenza'); if (!rok) ok = false; }
await browser.close(); srv.close(); process.exit(ok ? 0 : 1);
