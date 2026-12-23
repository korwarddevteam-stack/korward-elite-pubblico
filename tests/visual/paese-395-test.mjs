#!/usr/bin/env node
/* [giro PO-395] GUARDIANO — IL FILO DEL PAESE
   Giudica col motore VERO (pickVitaEvent): con una gara vinta/persa/importante appena giocata e con i traguardi
   (100 gol, primo trofeo) le voci «paese» entrano nel pool e il testo parla dell'avversario VERO; senza gara recente
   (o con la gara della stagione scorsa) il bar e la famiglia NON parlano. PROVA DEL ROSSO: --rosso (window.__CPM_NO_G395)
   spegne le voci e il guardiano DEVE fallire.
     CPM_CHROME=/opt/pw-browsers/chromium node paese-395-test.mjs [--rosso] */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.argv.includes('--rosso');
const srv = await startServer(); const port = srv.address().port;
const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } });
await installCdnRoutes(page);
await page.addInitScript(r => { if (r) window.__CPM_NO_G395 = 1; }, ROSSO);
await openMatch(page, port); await sleep(900);
const R = await page.evaluate(() => {
  const EV = typeof VITA_EVENTS !== 'undefined' ? VITA_EVENTS : window.VITA_EVENTS;
  const base = { name: 'Eroe', season: 3, week: 10, goals: 4, totalGoals: 20, popularity: 50, form: 70, morale: 70, coachTrust: 60, ovr: 75, age: 24, club: { n: 'Testolonia' } };
  const ids = p => EV.filter(e => { try { return !e.cond || e.cond(p); } catch (_) { return false; } }).filter(e => e.cat === 'paese').map(e => e.id);
  const txt = (p, id) => { const e = EV.find(x => x.id === id); return typeof e.txt === 'function' ? e.txt(p) : e.txt; };
  const out = {};
  const gara = (won, extra) => ({ ...base, matchHistory: [{ season: 3, week: 9, opponent: 'Rivalia', won, drew: false, goals: 0, ...extra }] });
  out.vinta = ids(gara(true)); out.persa = ids(gara(false)); out.imp = ids(gara(true, { euro: true }));
  out.vecchia = ids({ ...base, matchHistory: [{ season: 2, week: 9, opponent: 'Rivalia', won: true }] });
  out.nessuna = ids(base);
  out.cento = ids({ ...base, totalGoals: 101 }); out.trofeo = ids({ ...base, trophies: [{ season: base.season || 1 }] });/* [giro 1488] il trofeo ha la sua stagione: la festa vale per il primo trofeo appena vinto */
  out.txtVinta = out.vinta.length ? txt(gara(true), out.vinta[0]) : '';
  return out;
});
await b.close(); srv.close();
const g = [], has = (a, id) => a.includes(id);
if (!has(R.vinta, 'vita_paese_bar_vinto')) g.push('gara vinta: il bar non segue la partita');
if (!has(R.persa, 'vita_paese_bar_perso')) g.push('gara persa: il bar non la difende');
if (has(R.persa, 'vita_paese_bar_vinto')) g.push('gara persa: il bar festeggia una vittoria inventata');
if (!has(R.imp, 'vita_paese_famiglia_gara')) g.push('gara importante: la famiglia non scrive');
if (has(R.vinta, 'vita_paese_famiglia_gara')) g.push('gara qualunque: la famiglia scrive come se fosse importante');
if (R.vecchia.length || R.nessuna.length) g.push('senza gara recente il paese parla di una partita che non c\'e\': ' + R.vecchia.concat(R.nessuna));
if (!has(R.cento, 'vita_paese_festa_gol')) g.push('100 gol: nessuna festa in paese');
if (!has(R.trofeo, 'vita_paese_festa_titolo')) g.push('primo trofeo: nessuna festa in paese');
if (R.vinta.length && !R.txtVinta.includes('Rivalia')) g.push('il testo non cita l\'avversario vero');
console.log(JSON.stringify({ vinta: R.vinta, persa: R.persa, imp: R.imp, cento: R.cento, trofeo: R.trofeo }));
if (g.length) { console.log(`\n❌ FAIL — ${g.length}`); g.forEach(x => console.log('  · ' + x)); process.exit(2); }
console.log('\n✅ PASS — il paese segue la carriera e parla solo di fatti veri');
