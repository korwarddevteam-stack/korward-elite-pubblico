#!/usr/bin/env node
/* GUARDIANO salto-1013 — `npm run salto-1013`. Giro 1013, PO-1202. Antonio 15/12: «migliora l'esperienza utente e grafica del vai al
   prossimo momento, mentre "scorre" fai capire cosa è successo / sta succedendo»; «il pulsante VAI non è molto intuitivo»; «il recap a
   fine vai al momento è troppo condensato [...] riducilo». Professionista sintetico a 412x915, corpi spenti, tocchi veri sui tasti.
     A · il tasto che fa partire dice cosa fa («Simula fino alla sett. N» / «fino a fine stagione»), non «Vai».
     B · durante la corsa c'e' il pannello: settimana corrente, barra d'avanzamento, «adesso», e dopo la prima partita simulata la sua riga
         col risultato (lo stesso della matchHistory) e il conto «Finora».
     C · alla fermata il riepilogo e' corto (una riga sotto il titolo, al massimo 90 caratteri visibili, niente sigle «0V 0N 0P») e le scelte
         fatte da solo stanno chiuse a un tocco.
         [giro 2686] dal giro 1243 (Antonio 22/12: serve una sintesi) il riepilogo e' un riquadro a sezioni con numeri grandi, non due righe: si giudica la
         stessa richiesta («troppo condensato, riducilo») sulla forma nuova: perche' in testa, nessun testo oltre 90 caratteri, niente sigle, al massimo
         quattro sezioni, tutto in uno schermo (coi numeri giusti lo giudica riepilogo-1243). Senza quel riquadro vale la regola di prima.
   Rosso: CPM_ROSSO=1 arma __CPM_NO_G1013 e __CPM_NO_G1243 (com'era): A, B e C devono cadere tutti e tre. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const save = { phase: 'career', player: { name: 'Marco Ferrante', nation: 'Italia', avatarId: 5, proStatus: 'pro', season: 6, week: 3, weekLived: false, age: 24, ovr: 78, tutorialDone: true,
  position: 'Attaccante', campDone: true, mercatoSeen: 6, presidentModalSeason: 6, jerseyNumSeason: 6, presentSeason: 6, drawSeen: 6, jerseyNum: 11,
  squadRole: 'titolare', coachTrust: 70, value: 30, popularity: 45, goals: 0, assists: 0, matches: 0, matchHistory: [], diary: [], bankBalance: 400000,
  seasonObjectives: [{ t: 'Segna 20 gol', n: 20, v: 0 }], coach: { name: 'Aldo Benvenuti', style: 'equilibrato' },
  club: { id: 'juve', n: 'Torino Athletic', a: 'TAT', p: 95, c: '#f5f5f5', c2: '#0f0f0f', nat: '🇮🇹', lg: 'Lega A' },
  stats: { 'velocità': 78, tecnica: 77, fisico: 76, 'mentalità': 78, tiro: 80, passaggio: 77, dribbling: 79, posizionamento: 78 },
  form: 75, morale: 60, fatigue: 20, contract: { duration: 3, wage: 20000, expiresAtSeason: 9 } } };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1, serviceWorkers: 'block' }); await installCdnRoutes(ctx);
const page = await ctx.newPage(); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 200)));
await page.addInitScript(o => { if (!sessionStorage.getItem('gsp')) { localStorage.setItem('cpm-v3', JSON.stringify(o.s)); sessionStorage.setItem('gsp', '1'); } localStorage.setItem('cpm-intro-seen', '1'); window.__CPM_GLB = false; window.__CPM_AUTOGRAFI883 = 1; if (o.r) { window.__CPM_NO_G1013 = 1; window.__CPM_NO_G1243 = 1; } }, { s: save, r: ROSSO });
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 90000 }); await sleep(1500);
try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 4000 }); } catch (e) {}
await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
await page.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss && C.dismiss(); }); await sleep(600);
const G = { A: [], B: [], C: [] };
const tocca = async sel => { const t = await page.$(sel); if (!t) return false; await t.scrollIntoViewIfNeeded(); await t.click(); return true; };
if (!(await tocca('[data-cpm="salta163-tasto"]'))) G.A.push('tasto «Vai al prossimo momento» assente');
await page.waitForSelector('[data-cpm="salta163-vai"]', { timeout: 5000 }).catch(() => {});
const vai = await page.evaluate(() => { const v = document.querySelector('[data-cpm="salta163-vai"]'); return v ? v.innerText.trim() : null; });
if (!vai) G.A.push('tasto di conferma assente'); else if (!/simula fino (alla sett\. \d+|a fine stagione)/i.test(vai)) G.A.push('il tasto dice «' + vai + '», non cosa fa');
await tocca('[data-cpm="salta163-vai"]');
/* B: campioni della corsa finche' corre */
const camp = []; let simulate = 0;
for (let i = 0; i < 300; i++) {
  const c = await page.evaluate(() => { const s = document.querySelector('[data-cpm="salta163"]'); const q = k => document.querySelector('[data-cpm="' + k + '"]');
    const p = window.__CPM_CAREER.snapshot();
    return { corsa: s ? s.getAttribute('data-salta163') : null, pannello: !!q('salta1013-corsa'), sett: q('salta1013-sett')?.innerText || null, w: p.week,
      adesso: q('salta1013-adesso')?.innerText || null, righe: [...document.querySelectorAll('[data-cpm="salta1013-partita"]')].map(e => e.innerText.replace(/\n/g, ' | ')),
      conto: q('salta1013-conto')?.innerText || null, sim: (window.__CPM_SALTA153_SIM || []).length,
      mh: (p.matchHistory || []).filter(m => !m.national).slice(-1).map(m => ({ opp: m.opponent, r: m.homeScore + '–' + m.awayScore }))[0] || null }; });
  if (c.corsa !== 'corsa') break; camp.push(c); await sleep(120); }
const viste = camp.filter(c => c.pannello);
if (!camp.length) G.B.push('la corsa non e partita');
else {
  if (viste.length < camp.length * 0.9) G.B.push(`pannello visto in ${viste.length}/${camp.length} campioni`);
  if (!viste.some(c => c.sett && new RegExp('Sett\\. ' + c.w + '\\b').test(c.sett))) G.B.push('la settimana corrente non si legge');
  if (!viste.some(c => c.adesso && c.adesso.length > 4)) G.B.push('manca «adesso»');
  const conRiga = viste.filter(c => c.righe.length && c.mh);
  if (!conRiga.length) G.B.push('nessuna partita simulata mostrata nel pannello (' + camp.filter(c => c.sim > 0).length + ' campioni con gare simulate)');
  else if (!conRiga.some(c => c.righe[0].includes(c.mh.opp) && c.righe[0].includes(c.mh.r))) G.B.push('la riga non porta avversario e risultato veri: ' + JSON.stringify(conRiga[conRiga.length - 1]));
  if (!viste.some(c => c.conto && /^Finora \d+ partit/.test(c.conto))) G.B.push('manca il conto «Finora»');
}
await sleep(500);
const r = await page.evaluate(() => { const rp = document.querySelector('[data-cpm="salta163-riepilogo"]'); if (!rp) return null;
  const righe = rp.innerText.split('\n').map(x => x.trim()).filter(Boolean).filter(x => !/^▸/.test(x));
  const d = rp.querySelector('details'); const n = rp.querySelector('[data-cpm="riepilogo1243"]'); let nuovo = null;
  if (n) { const testi = []; const tw = document.createTreeWalker(n, NodeFilter.SHOW_TEXT); let x; while ((x = tw.nextNode())) { const e = x.parentElement; if (e.closest('details') && !e.closest('summary')) continue; const t = e.innerText || ''; if (t.trim()) testi.push(t.trim()); }
    const pq = n.querySelector('[data-cpm="riepilogo1243-perche"]'); nuovo = { lungo: testi.sort((a, b) => b.length - a.length)[0] || '', perche: !!pq && n.firstElementChild === pq, sezioni: n.querySelectorAll('[data-cpm^="riepilogo1243-"]').length, alto: Math.round(n.getBoundingClientRect().height), H: innerHeight }; }
  return { nuovo, righe, sotto: righe.slice(1).join(' '), details: !!d, aperto: d ? d.open : null, scelte: (window.__CPM_SALTA153 || []).slice(-1)[0]?.auto || 0, testo: rp.textContent }; });
if (!r) G.C.push('riepilogo assente');
else {
  if (r.nuovo) { const n = r.nuovo;
    if (!n.perche) G.C.push('il perche\' della fermata non sta in testa');
    if (n.lungo.length > 90) G.C.push(`un testo di ${n.lungo.length} caratteri: «${n.lungo.slice(0, 100)}»`);
    if (n.sezioni > 4) G.C.push(`${n.sezioni} sezioni`);
    if (n.alto > n.H) G.C.push(`riquadro alto ${n.alto} px su uno schermo di ${n.H}`);
  } else {
  if (r.righe.length > 2) G.C.push(`riepilogo di ${r.righe.length} righe visibili: ${JSON.stringify(r.righe)}`);
  if (r.sotto.length > 90) G.C.push(`riga sotto il titolo di ${r.sotto.length} caratteri`);
  }
  if (/\d+V \d+N \d+P/.test(r.testo)) G.C.push('sigle V/N/P nel riepilogo');
  if (r.scelte > 0 && !(r.details && r.aperto === false)) G.C.push('le scelte fatte da solo non stanno chiuse a un tocco');
}
await b.close(); srv.close();
console.log(JSON.stringify({ vai, campioni: camp.length, ultimo: viste.slice(-1)[0] || null, riepilogo: r && r.righe, errori: err.slice(0, 3) }));
for (const k of 'ABC') console.log(`  ${k}: ${G[k].length ? '❌ ' + G[k].join('; ') : '✅'}`);
if (err.length) console.log('  errori di pagina: ' + err.slice(0, 3).join(' | '));
if (ROSSO) { const ok = G.A.length && G.B.length && G.C.length; console.log(ok ? '✅ ROSSO: com\'era, A B e C cadono' : '❌ il rosso non si distingue'); process.exit(ok ? 0 : 1); }
const rossi = G.A.length + G.B.length + G.C.length + (err.length ? 1 : 0);
console.log(rossi ? '❌ ROSSO' : '✅ VERDE: il salto dice cosa fa, racconta mentre scorre e chiude con un riepilogo corto');
process.exit(rossi ? 1 : 0);
