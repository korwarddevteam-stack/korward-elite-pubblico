#!/usr/bin/env node
/* GUARDIANO scena-pausa — `npm run scena-pausa`. Richiesta di Antonio 15/12: «Le scene 3D devono interrompere il vai al prossimo
   momento. Finita la scena, può riprendere.»
   Due prove su un salvataggio sintetico da professionista (settimane di routine), corpi spenti:
     A · tela finta: corsa avviata, si aspetta un primo passo, poi si appende al documento una tela (come fa ogni scena 3D di src/16):
         per 4 s la settimana NON avanza e la corsa resta viva; tolta la tela la settimana avanza di nuovo entro 8 s.
     B · scena vera: la fila degli autografi (popolarita' 45, autografi883 = 2) parte al caricamento; la corsa avviata sotto la scena
         non avanza finche' la scena c'e'; finita la scena (chiusura a tempo, ~10 s) la corsa riprende (settimana avanzata).
   Testimone __CPM_PAUSA3D (tick in pausa / riprese). Rosso: CPM_ROSSO=1 arma __CPM_NO_GSCENA -> la corsa avanza sotto la scena:
   A e B devono cadere. Uscita 0 = verde (o, col rosso, rosso che si distingue). */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const base = (extra) => ({ phase: 'career', player: Object.assign({ name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 12, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 45, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } }, extra || {}) });
async function apri(b, port, save) {
  const w = { __CPM_GLB: false, __CPM_AUTOGRAFI883: 1, ...(ROSSO ? { __CPM_NO_GSCENA: 1 } : {}) };
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
  const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
  await page.addInitScript(o => { if (!sessionStorage.getItem('gsp')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('gsp', '1'); } localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, o.w); }, { s: save, w });
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 });
  return { ctx, page, err };
}
/* settimana corrente + stato della corsa + ultima fermata */
const stato = page => page.evaluate(() => { const p = window.__CPM_CAREER.snapshot(); const s = document.querySelector('[data-cpm="salta163"]');
  return { w: p.week, s: p.season, corsa: s ? s.getAttribute('data-salta163') : null, stop: (window.__CPM_SALTA153 || []).slice(-1)[0] || null,
    scena: !!document.querySelector('[data-cpm=autografi883]'), pausa: window.__CPM_PAUSA3D ? { ...window.__CPM_PAUSA3D } : null }; });
/* avvio della corsa dal tasto vero (click da script: sotto una scena il tasto e' coperto) */
const avvia = async page => page.evaluate(async () => { const z = ms => new Promise(r => setTimeout(r, ms));
  const t = document.querySelector('[data-cpm="salta163-tasto"]'); if (!t || t.disabled) return 'tasto ' + (t ? 'spento' : 'assente');
  t.click(); for (let i = 0; i < 30; i++) { await z(100); const v = document.querySelector('[data-cpm="salta163-vai"]'); if (v) { v.click(); return 'ok'; } } return 'conferma assente'; });
const nStop = page => page.evaluate(() => (window.__CPM_SALTA153 || []).length);
/* ripresa = la settimana avanza, oppure la corsa fa di nuovo un passo e si ferma per un motivo suo (partita chiave, mercato...):
   una fermata registrata DOPO la scena con passi > 0 e' la prova che i passi sono ripartiti. Non vale «nessun progresso». */
const ripresa = (a, b, n0, n1) => (b.w !== a.w || b.s !== a.s) || (n1 > n0 && b.stop && b.stop.passi > 0 && !/nessun progresso|errore/.test(b.stop.motivo) && b.pausa && b.pausa.riprese >= 1);
async function aspetta(page, cond, ms) { const t0 = Date.now(); while (Date.now() - t0 < ms) { const s = await stato(page); if (cond(s)) return s; await sleep(150); } return stato(page); }
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const esiti = [];
/* ── A: tela finta ── */
{ const { ctx, page, err } = await apri(b, port, base({ autografi883: 3 })); const E = { prova: 'A', guasti: [] };
  await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(600);
  await page.evaluate(() => { const c = document.createElement('canvas'); c.id = 'tela-prova'; c.width = 200; c.height = 200; c.style.cssText = 'position:fixed;left:0;top:0;width:200px;height:200px;z-index:1'; document.body.appendChild(c); });
  E.avvio = await avvia(page);
  if (E.avvio !== 'ok') E.guasti.push('avvio: ' + E.avvio);
  else {
    await sleep(400); const a0 = await stato(page); const n0 = await nStop(page); await sleep(4000); const a1 = await stato(page);
    E.durante = { da: a0.w, a: a1.w, corsa: a1.corsa, pausa: a1.pausa };
    if (a1.w !== a0.w || a1.s !== a0.s) E.guasti.push('la settimana avanza sotto la scena: ' + a0.w + ' -> ' + a1.w);
    if (a1.corsa !== 'corsa') E.guasti.push('la corsa si e fermata durante la scena: ' + JSON.stringify(a1.stop));
    if (!(a1.pausa && a1.pausa.pausa >= 5)) E.guasti.push('testimone: tick in pausa ' + JSON.stringify(a1.pausa));
    await page.evaluate(() => { const c = document.getElementById('tela-prova'); c && c.remove(); });
    const a2 = await aspetta(page, s => s.w !== a1.w || s.s !== a1.s || s.corsa !== 'corsa', 8000); E.dopo = { a: a2.w, corsa: a2.corsa, stop: a2.stop, pausa: a2.pausa };
    if (!ripresa(a1, a2, n0, await nStop(page))) E.guasti.push('finita la scena la corsa non riprende (' + JSON.stringify(a2.stop) + ')');
  }
  E.errori = err.slice(0, 3); esiti.push(E); await ctx.close(); }
/* ── B: scena vera (fila degli autografi) ── */
{ const { ctx, page, err } = await apri(b, port, base({ autografi883: 2 })); const E = { prova: 'B', guasti: [] };
  const sc = await aspetta(page, s => s.scena, 15000);
  if (!sc.scena) E.guasti.push('scena degli autografi non partita');
  else {
    E.avvio = await avvia(page); const s0 = await stato(page); const n0 = await nStop(page);
    if (E.avvio !== 'ok') E.guasti.push('avvio: ' + E.avvio);
    else {
      let mosse = 0, ultimo = s0, campioni = 0; const t0 = Date.now();
      while (Date.now() - t0 < 30000) { const s = await stato(page); if (!s.scena) break; campioni++; if (s.w !== s0.w || s.s !== s0.s) mosse++; ultimo = s; await sleep(300); }
      E.durante = { da: s0.w, a: ultimo.w, campioni, mosse, corsa: ultimo.corsa, pausa: ultimo.pausa };
      if (campioni < 3) E.guasti.push('scena troppo breve per giudicare (' + campioni + ' campioni)');
      if (mosse) E.guasti.push('la settimana avanza sotto la scena (' + s0.w + ' -> ' + ultimo.w + ')');
      if (ultimo.corsa !== 'corsa') E.guasti.push('la corsa si e fermata durante la scena: ' + JSON.stringify(ultimo.stop));
      const a2 = await aspetta(page, s => s.w !== ultimo.w || s.s !== ultimo.s || s.corsa !== 'corsa', 10000); E.dopo = { a: a2.w, corsa: a2.corsa, stop: a2.stop, pausa: a2.pausa, scena: a2.scena };
      if (!ripresa(ultimo, a2, n0, await nStop(page))) E.guasti.push('finita la scena la corsa non riprende (' + JSON.stringify(a2.stop) + ')');
    }
  }
  E.errori = err.slice(0, 3); esiti.push(E); await ctx.close(); }
await b.close(); srv.close();
for (const E of esiti) console.log(JSON.stringify(E));
const rossi = esiti.filter(E => E.guasti.length);
if (ROSSO) {
  const sotto = esiti.filter(E => E.guasti.some(g => /avanza sotto la scena|fermata durante la scena/.test(g))).length;
  console.log(sotto === 2 ? '✅ ROSSO: senza la pausa la corsa fa i suoi passi sotto la scena in A e B' : '❌ il rosso non si distingue (' + sotto + '/2)'); process.exit(sotto === 2 ? 0 : 1);
}
console.log(rossi.length ? '❌ ROSSO: ' + rossi.map(E => E.prova + ' ' + E.guasti.join('; ')).join(' | ') : '✅ VERDE: la corsa aspetta la scena 3D e riprende quando finisce');
process.exit(rossi.length ? 1 : 0);
