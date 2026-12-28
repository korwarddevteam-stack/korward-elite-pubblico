/* [giro 3459 · PO-3686] IL MOTORE PIU' LEGGERO GIOCA LE STESSE PARTITE. Nella stessa pagina gioca le partite simulate coi due calcoli della
   distanza e confronta i tabellini completi, carattere per carattere; poi confronta le distanze da sole su coppie a caso.
     A. 160 partite (forze, semi, stadio, eroe in campo o no, tattica) uguali fra il calcolo nuovo e Math.hypot
     B. un milione di distanze uguali, casi limite compresi (zero, segni, infinito, non numero)
     C. braccio rotto (__CPM_ROTTO3459, distanze dell'uno per mille piu' lunghe): almeno una partita DEVE venire diversa, o il confronto A non vede niente
   Il tempo si stampa e non si giudica (dipende dal banco). CPM_ROSSO=1 spegne il giro: B non trova la funzione in uso ed esce 1. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', N = +(process.env.CPM_N || 160);
const srv = await startServer(), port = srv.address().port, browser = await launchBrowser();
let ok = true; const dico = (v, t) => { console.log(`${v ? '✓' : '✗'} ${t}`); if (!v) ok = false; };
try {
  const page = await browser.newPage(), err = []; page.on('pageerror', e => err.push(e.message)); await installCdnRoutes(page);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => !!window.__CPM_SIM_MOTORE, null, { timeout: 60000 });
  const r = await page.evaluate(([N, ROSSO]) => {
    const gioca = (i) => { const t = performance.now(); const x = window.__CPM_SIM_MOTORE({ forzaH: 35 + (i * 13) % 60, forzaA: 35 + (i * 29) % 60, seed: 1000 + i * 97, ovr: 55 + i % 40, stadio: i % 2 ? 'away' : 'home', eroeAttivo: i % 3 !== 0, tattica: i % 4 === 0 ? { press: 1, ment: 1 } : null, dettaglio: true }); return [JSON.stringify(x), performance.now() - t]; };
    const giro = (nome) => { window.__CPM_NO_G3459 = nome === 'prima' || (ROSSO && nome === 'ora') ? 1 : undefined; window.__CPM_ROTTO3459 = nome === 'rotto' ? 1 : undefined; };
    let div = 0, rotte = 0, gol = 0; const tO = [], viste = new Set();
    for (let i = 0; i < N; i++) { const L = i % 2 ? ['ora', 'prima'] : ['prima', 'ora'], R = {}; for (const n of L) { giro(n); R[n] = gioca(i); }
      if (R.ora[0] !== R.prima[0]) div++; tO.push(R.ora[1]); viste.add(R.ora[0]); const x = JSON.parse(R.ora[0]); gol += x.home + x.away;
      if (i < 40) { giro('rotto'); if (gioca(i)[0] !== R.prima[0]) rotte++; } }
    giro('ora'); const f = !window.__CPM_NO_G3459 && typeof _ipo3459 === 'function' ? _ipo3459 : null; let d = 0, semplice = 0;
    if (f) { const uguali = (a, b) => Object.is(a, b); let h = 12345; const rnd = () => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; };
      for (let i = 0; i < 1e6; i++) { const a = (rnd() - 0.5) * 200, b = (rnd() - 0.5) * (i % 3 ? 200 : 0.01), v = Math.hypot(a, b); if (!uguali(f(a, b), v)) d++; if (!uguali(Math.sqrt(a * a + b * b), v)) semplice++; }
      for (const a of [0, -0, 1, -3, 4, 1e-320, 1e300, Infinity, -Infinity, NaN]) for (const b of [0, -0, 1, -3, 4, 1e-320, 1e300, Infinity, NaN]) if (!uguali(f(a, b), Math.hypot(a, b))) d++; }
    const med = a => a.sort((x, y) => x - y)[a.length >> 1];
    return { div, rotte, gol, diverse: viste.size, f: !!f, d, semplice, ora: med(tO) };
  }, [N, ROSSO]);
  dico(r.div === 0 && r.gol > 0 && r.diverse > N * 0.95, `A. ${N} partite, ${r.diverse} diverse fra loro, ${r.gol} gol: ${r.div} cambiate dal calcolo nuovo`);
  dico(r.f && r.d === 0 && r.semplice > 0, r.f ? `B. un milione di distanze: ${r.d} diverse (con la radice semplice ${r.semplice})` : 'B. il calcolo nuovo e\' spento');
  dico(r.rotte > 0, `C. con distanze dell'uno per mille piu' lunghe cambiano ${r.rotte} partite su 40 (il confronto vede)`);
  console.log(`· una partita: ${r.ora.toFixed(1)} ms (non giudicato)`);
  dico(!err.length, `nessun errore di pagina${err.length ? ' — ' + err[0] : ''}`);
} finally { await browser.close(); srv.close(); }
console.log(`\nmotore-3459${ROSSO ? ' [giro spento]' : ''}: ${ok ? 'VERDE' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
