#!/usr/bin/env node
/* [giro 1080 · PO-1310] GUARDIANO «IL POST DA SCRIVERE SI TROVA» — non-gate, Home, telefono 412x915.
 *   Antonio 19/12: l'avviso «nel Profilo puoi scrivere un post» → «Si verifica, non credo ci sia». Il post c'era, ma solo
 *   in fondo a Carriera › Profilo. Ora la Home lo mostra subito sotto la Prossima partita e l'avviso dice dove.
 *   A dopo una partita importante la Home (tab dashboard) mostra [data-cpm="post-home1310"] coi tasti dei toni,
 *     dentro i primi 2,5 schermi; l'avviso accodato nomina la Home.
 *   B il clic «Umile» dalla Home pubblica il post (social.post[0].tono umile) e il riquadro sparisce dalla Home.
 *   C senza post aperto la Home non mostra il riquadro.
 * Uso: node post-home-1310.mjs → verde. CPM_PROVA_ROSSO=1 → anche __CPM_NO_G1310, pretende A rosso. CPM_FOTO1310=<prefisso> foto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const ROSSO = !!process.env.CPM_PROVA_ROSSO; const FOTO = process.env.CPM_FOTO1310 || '';
const CLUB = { id: 'b04', n: 'FC Werkstadt', a: 'WRK', p: 70, c: '#dc2626', c2: '#111111', nat: '🇩🇪', lg: 'Deutsche Liga' };
const BASE = { name: 'Sim Seguaci', nation: 'Italia', avatarId: 0, proStatus: 'pro', season: 2, week: 3, age: 21, ovr: 70, tutorialDone: true, club: CLUB,
  stats: { 'velocità': 70, tecnica: 70, fisico: 70, 'mentalità': 70, tiro: 70, passaggio: 70, dribbling: 70, posizionamento: 70 },
  form: 70, morale: 70, fatigue: 10, popularity: 20, coachTrust: 60, teamChemistry: 60, value: 2, contract: { duration: 3, wage: 3808, expiresAtSeason: 5 } };
const PARTITA = (wk, opp) => ({ season: 2, week: wk, opponent: opp, oppAbbr: 'AVV', homeScore: 3, awayScore: 1, goals: 2, assists: 0, rating: 8, won: true, drew: false });
const srv = await startServer(); const port = srv.address().port; const browser = await launchBrowser();
async function giro(rosso) {
  const o = { A: [], B: [], C: [] };
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(({ s, rosso }) => { window.__CPM_GLB = false; if (rosso) window.__CPM_NO_G1310 = true; localStorage.setItem('cpm-v3', JSON.stringify({ phase: 'career', player: s })); }, { s: BASE, rosso });
  for (let t = 0; t < 3; t++) { try { await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); break; } catch (e) { if (t === 2) throw e; } }
  await sleep(1200);
  try { await page.getByText('CONTINUA', { exact: false }).first().click({ timeout: 8000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }); await sleep(800);
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(700);
  const vedi = () => page.evaluate(() => { const e = document.querySelector('[data-cpm="post-home1310"]'); if (!e) return null;
    const r = e.getBoundingClientRect(); return { y: Math.round(r.top + window.scrollY), toni: e.querySelectorAll('[data-tono853]').length }; });
  // C prima: niente post aperto → niente riquadro
  const c0 = await vedi(); if (c0) o.C.push('C: riquadro in Home senza post da scrivere');
  const wk = await page.evaluate(() => window.__CPM_CAREER.snapshot().week);
  await page.evaluate(() => { window.__CPM_NOTIFQ223 = []; });
  await page.evaluate(m => window.__CPM_CAREER.patch({ matchHistory: [...(window.__CPM_CAREER.snapshot().matchHistory || []), m] }), PARTITA(wk, 'Rivali Uniti')); await sleep(1200);
  await page.evaluate(() => window.__CPM_CAREER.goTab('dashboard')); await sleep(700);
  const a = await vedi(); const q = await page.evaluate(() => (window.__CPM_NOTIFQ223 || []).filter(x => /post/.test(x)));
  console.log('  A ' + JSON.stringify({ a, avviso: q }));
  if (!a) o.A.push('A: nessun riquadro del post nella Home dopo la partita importante');
  else { if (a.toni < 4) o.A.push('A: tasti dei toni ' + a.toni + ' (attesi 4)'); if (a.y > 915 * 2.5) o.A.push('A: riquadro troppo in basso y=' + a.y); }
  const inTesta = await page.evaluate(() => !!document.querySelector('[data-cpm="scelte199"] [data-cpm="post-home1310"]'));/* [giro 2758] il post sta in cima, in «Da decidere»: l'avviso non serve piu' */
  if (!inTesta && !q.some(x => /Home/.test(x))) o.A.push('A: l\'avviso non dice dove trovare il post: ' + JSON.stringify(q));
  if (FOTO && !rosso && a) { await page.locator('[data-cpm="post-home1310"]').scrollIntoViewIfNeeded(); await page.screenshot({ path: FOTO + '-home.png' }); }
  if (a) {
    await page.click('[data-cpm="post-home1310"] [data-tono853="umile"]').catch(e => o.B.push('B: clic Umile: ' + String(e.message).slice(0, 80))); await sleep(900);
    const p = await page.evaluate(() => { const s = window.__CPM_CAREER.snapshot().social; return s && s.post && s.post[0] && s.post[0].tono; });
    const b = await vedi(); console.log('  B ' + JSON.stringify({ tono: p, resta: !!b }));
    if (p !== 'umile') o.B.push('B: post umile non pubblicato dalla Home'); if (b) o.B.push('B: il riquadro resta dopo la pubblicazione');
  }
  if (err.length) o.C.push('errori di pagina: ' + err.slice(0, 2).join(' | '));
  await ctx.close(); return o;
}
let ok = true;
const v = await giro(false); const vr = Object.values(v).flat(); vr.forEach(x => console.log('  ✗ ' + x));
console.log(vr.length ? 'VERDE FALLITO' : 'VERDE OK: post in Home sotto la Prossima, avviso che lo dice, pubblicazione dalla Home'); if (vr.length) ok = false;
if (ROSSO) { const rr = await giro(true); rr.A.slice(0, 3).forEach(x => console.log('  (rosso) ' + x));
  const rok = rr.A.length > 0; console.log(rok ? 'ROSSO ATTESO OK: con __CPM_NO_G1310 la Home non mostra il post e l\'avviso rimanda al Profilo' : 'ROSSO NON RIUSCITO'); if (!rok) ok = false; }
await browser.close(); srv.close(); process.exit(ok ? 0 : 1);
