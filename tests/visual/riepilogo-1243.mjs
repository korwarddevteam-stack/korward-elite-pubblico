#!/usr/bin/env node
/* GUARDIANO riepilogo-1243 (giro 1243 · PO-1470) — `npm run riepilogo-1243`. Antonio 22/12 17:25: quando «Vai al prossimo momento»
   si ferma serve una sintesi, non l'elenco. Salvataggio sintetico da professionista a inizio stagione, corsa avviata dal tasto vero
   fino alla prima fermata. Verde: (1) c'e' il riquadro riepilogo1243 col perche' in testa; (2) se la corsa ha giocato partite, la
   sezione «La tua squadra» porta V/P/S che coincidono con le partite giocate nella corsa (matchHistory) e il posto in classifica
   coincide con la classifica salvata; (3) «Tu»: gol e assist uguali alla somma delle partite della corsa; (4) «Da ricordare» al
   massimo 3 voci; (5) niente testo tagliato o fuori dallo schermo nel riquadro. Rosso CPM_ROSSO=1 (__CPM_NO_G1243): il riquadro non
   c'e' e (1) deve cadere. CPM_VW/CPM_VH larghezza, CPM_FOTO foto del riquadro. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const W0 = +(process.env.CPM_SETT || 3);
const save = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: W0, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 30, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 80, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: +(process.env.CPM_VW || 412), height: +(process.env.CPM_VH || 915) }, deviceScaleFactor: process.env.CPM_FOTO ? 2 : 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
await page.addInitScript(o => { if (!sessionStorage.getItem('g')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('g', '1'); } localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: save, w: { __CPM_GLB: false, ...(ROSSO ? { __CPM_NO_G1243: 1 } : {}) } });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(800);
const guasti = [];
const avvio = await page.evaluate(async () => { const z = ms => new Promise(r => setTimeout(r, ms)); const t = document.querySelector('[data-cpm="salta163-tasto"]'); if (!t || t.disabled) return 'tasto ' + (t ? 'spento: ' + t.innerText : 'assente');
  t.click(); for (let i = 0; i < 30; i++) { await z(100); const v = document.querySelector('[data-cpm="salta163-vai"]'); if (v) { v.click(); return 'ok'; } } return 'conferma assente'; });
if (avvio !== 'ok') guasti.push('avvio: ' + avvio);
const t0 = Date.now(); let fine = null;
while (avvio === 'ok' && Date.now() - t0 < 240000) { fine = await page.evaluate(() => { const s = document.querySelector('[data-cpm="salta163"]'); return s && s.getAttribute('data-salta163') !== 'corsa' && (window.__CPM_SALTA153 || []).length ? (window.__CPM_SALTA153 || []).slice(-1)[0] : null; }); if (fine) break; await sleep(400); }
await page.evaluate(() => { try { window.__CPM_CAREER.dismiss && 0; } catch (e) {} });
await sleep(800);
const M = await page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const el = document.querySelector('[data-cpm=riepilogo1243]');
  const out = { motivo: (window.__CPM_SALTA153 || []).slice(-1)[0], c: !!el };
  if (el) { el.scrollIntoView({ block: 'center' }); const q = s => el.querySelector(s); out.testo = el.innerText.replace(/\s+/g, ' ').slice(0, 600);
    out.squadra = q('[data-cpm=riepilogo1243-squadra]') ? q('[data-cpm=riepilogo1243-squadra]').innerText.replace(/\s+/g, ' ') : null;
    out.tu = q('[data-cpm=riepilogo1243-tu]') ? q('[data-cpm=riepilogo1243-tu]').innerText.replace(/\s+/g, ' ') : null;
    out.fatti = q('[data-cpm=riepilogo1243-fatti]') ? q('[data-cpm=riepilogo1243-fatti]').children.length - 1 : 0;
    const r = el.getBoundingClientRect(); out.fuori = r.left < 0 || r.right > innerWidth + 0.5;
    out.tagliati = [...el.querySelectorAll('*')].filter(e => e.children.length === 0 && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow !== 'visible').length; }
  const mh = (p.matchHistory || []).filter(m => m && !m.national);
  out.mh = { n: mh.length, v: mh.filter(m => m.won).length, d: mh.filter(m => m.drew).length, g: mh.reduce((s, m) => s + (m.goals || 0), 0), a: mh.reduce((s, m) => s + (m.assists || 0), 0) };
  try { const st = p.standings || []; const so = ordinaClassifica259(st, (a, b) => (b.pts - a.pts) || ((b.gd || 0) - (a.gd || 0)) || ((b.gf || 0) - (a.gf || 0))); out.pos = so.findIndex(x => x.id === (p.club && p.club.id)) + 1; } catch (e) { out.pos = null; }
  return out; });
if (process.env.CPM_FOTO) { const el = await page.$('[data-cpm=riepilogo1243]') || await page.$('[data-cpm=salta163-riepilogo]'); if (el) await el.screenshot({ path: process.env.CPM_FOTO }); else await page.screenshot({ path: process.env.CPM_FOTO }); }
await b.close(); srv.close();
console.log(JSON.stringify(M));
if (!M.c) guasti.push('manca il riepilogo nuovo');
else {
  if (!/Perché mi sono fermato/i.test(M.testo)) guasti.push('manca il perche in testa');
  if (M.mh.n > 0) { if (!M.squadra) guasti.push('partite giocate ma niente «La tua squadra»');
    else { const pe = M.mh.n - M.mh.v - M.mh.d; const att = [M.mh.v && M.mh.v + ' vint', M.mh.d && M.mh.d + ' pari', pe && pe + ' pers'].filter(Boolean);
      for (const a of att) if (!M.squadra.includes(a)) guasti.push('V/P/S non coincidono: cercavo «' + a + '» in ' + M.squadra);
      if (M.pos && /º/.test(M.squadra) && !M.squadra.includes(M.pos === 1 ? 'Primo' : M.pos + 'º')) guasti.push('posto ' + M.pos + ' non coincide: ' + M.squadra); }
    if (!M.tu) guasti.push('niente «Tu»'); else if (!M.tu.startsWith('TU ' + M.mh.g + ' Gol ' + M.mh.a + ' Assist') && !M.tu.startsWith('Tu ' + M.mh.g + ' Gol ' + M.mh.a + ' Assist')) guasti.push('gol/assist non coincidono: ' + M.tu + ' vs ' + JSON.stringify(M.mh)); }
  if (M.fatti > 3) guasti.push('piu di 3 fatti'); if (M.fuori) guasti.push('fuori schermo'); if (M.tagliati) guasti.push(M.tagliati + ' testi tagliati');
}
if (err.length) guasti.push('errori: ' + err.slice(0, 2).join(' | '));
console.log(JSON.stringify({ braccio: ROSSO ? 'rosso' : 'verde', guasti }));
if (ROSSO) { const ok = guasti.some(g => /manca il riepilogo nuovo/.test(g)); console.log(ok ? '✅ ROSSO RICONOSCIUTO' : '❌ il rosso non si distingue'); process.exit(ok ? 0 : 1); }
console.log(guasti.length ? '❌ ROSSO: ' + guasti.join(' · ') : '✅ VERDE: il riepilogo dice perche, la squadra, tu e i fatti, coi numeri veri'); process.exit(guasti.length ? 1 : 0);
