/* [giro 3695 · PO-3922, Antonio 28/12 «il caricamento e' molto lento, a volte diversi secondi»] LA PRESENTAZIONE AL CLUB NUOVO NON PERDE IL POSTO. Sala stampa e ufficio pronti, arriva la scelta della settimana:
   si buttava la sala e la presentazione si apriva fredda (robot 5,2 s). Funzioni vere, 8 GB dichiarati.
     A · sala della presentazione: resta pronta, cede l'ufficio
     U · aperta l'intervista, l'ufficio torna pronto mentre la si guarda
     B · sala della conferenza prima della partita (si apre dopo l'ufficio): cede lei, come prima
   Uso: npm run pronta-3695 · CPM_ROSSO=1 (__CPM_NO_G3695) deve bocciare A e U, e solo loro */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); }; let ec = 1;
async function caso(L, ctxS = 'presentazione') {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), p = await ctx.newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(r => { Object.assign(window, { __CPM_GLB: true }, r ? { __CPM_NO_G3695: 1 } : {}); Object.defineProperty(navigator, 'deviceMemory', { get: () => 8 }); }, ROSSO);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await p.evaluate(ctxS => { const club = CLUBS.find(c => c.lg === 'Lega A'), pl = { name: 'Fila Prova', avatarId: 2, season: 3, week: 10, club, jerseyNum: 9, stats: {} }, G = window.__F = { m: {}, buttate: [], ordine: [] }, b0 = buttaScena3441, visti = new Set(), dette = new Set();
    window.buttaScena3441 = k => { const P = _PR3441.get(k); if (P && !P.preso) G.buttate.push(k); return b0(k); };
    setInterval(() => { for (const [k, P] of _PR3441) { if (!visti.has(P)) { visti.add(P); G.m[k] = (G.m[k] || 0) + 1; } const W = __CPM_W3441[k]; if (W && W.pronta && !dette.has(k)) { dette.add(k); G.ordine.push(k); } } }, 40);
    const sala = React.createElement(SalaStampa1187, { club, avatarId: 2, ctx: ctxS, eroe: 'Fila Prova', testate: [] });
    window.__X = { sala, stampa: () => preparaScena3441('stampa', sala, 's'), ufficio: () => preparaScena3441('ufficio', React.createElement(UfficioStage862, { club, coachName: 'Bruni', tema: 'fiducia' }), 'u'),
      scelta: () => preparaScena3441('scelta', React.createElement(SceltaScena2569, { sc: { fam: 'staff', k: 'prep1', tipo: 'prep', liv: 1, variante: 0 }, player: pl, onFine: () => {}, dietro: true }), 'c') }; __X.stampa(); }, ctxS);
  const pronta = k => p.waitForFunction(k => { const W = __CPM_W3441[k], P = _PR3441.get(k); return !!(W && W.pronta && P && !P.preso); }, k, { timeout: 45000, polling: 100 }).then(() => true).catch(() => false);
  if (!await pronta('stampa')) throw new Error('la sala non e\' mai pronta: non giudicato'); await p.evaluate(() => __X.ufficio()); if (!await pronta('ufficio')) throw new Error('l\'ufficio non e\' mai pronto: non giudicato');
  await p.evaluate(() => __X.scelta()); const sc = await pronta('scelta'), r = await p.evaluate(() => ({ sala: _PR3441.has('stampa'), ufficio: _PR3441.has('ufficio'), m: __F.m, via: __F.buttate }));
  const giusto = L === 'B' ? !r.sala && r.ufficio : r.sala && !r.ufficio;
  ok(L, sc && giusto, `quando la scelta e' pronta: sala ${r.sala ? 'pronta' : 'buttata'}, ufficio ${r.ufficio ? 'pronto' : 'in fila'} (montaggi ${JSON.stringify(r.m)}, cedute ${r.via.join() || 'nessuna'})`);
  if (L === 'A') { const aperta = await p.evaluate(() => { const d = document.createElement('div'); d.id = 'iv3695'; d.setAttribute('role', 'dialog'); d.style.cssText = 'position:fixed;inset:0;z-index:50;background:#000'; document.body.appendChild(d); const w = __CPM_W3441.stampa, era = !!(w && w.pronta && _PR3441.has('stampa')); ReactDOM.createRoot(d).render(React.createElement(ScenaPronta3441, { k: 'stampa', firma: 's' }, __X.sala)); return era; });
    await sleep(300); const presa = await p.evaluate(() => { const P = _PR3441.get('stampa'); return !!(P && P.preso); }), uf = await pronta('ufficio'), ancora = await p.evaluate(() => !!document.querySelector('#iv3695 canvas'));
    ok('U', aperta && presa && uf && ancora, `l'intervista si apre pronta ${aperta && presa}, l'ufficio torna pronto mentre la si guarda ${uf && ancora}`); }
  if (err.length) ok(L + ' errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
try { await caso('A'); await caso('B', 'prematch'); ec = ko.join() === (ROSSO ? 'A,U' : '') ? 0 : 1;
  console.log(ec ? `FAIL [${ROSSO ? 'rosso] attesi A,U' : 'verde]'}, falliti: ${ko.join() || 'nessuno'}` : ROSSO ? 'PASS [rosso] senza il 3695 la sala della presentazione si butta' : 'PASS [verde] la sala della presentazione resta pronta, l\'ufficio si rimonta sotto');
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
