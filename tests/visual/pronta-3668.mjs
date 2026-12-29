/* [giro 3668 · PO-3895, Antonio 28/12 «il caricamento e' molto lento, a volte diversi secondi»] LA CONFERENZA QUASI PRONTA NON SI BUTTA. Durante «Vai al prossimo momento» ufficio e scelta passavano davanti alla sala
   stampa mentre si montava, e l'intervista si apriva fredda (robot, cambio di club: 5,4 s). Funzioni vere, come fila-3559.
     A · la sala ha gia' i corpi (o si monta da 3 s) e arrivano l'ufficio e la scelta: la sala finisce con un montaggio solo, poi si preparano loro
     B · la sala e' appena partita: l'ufficio passa davanti come prima, la sala riprende dopo
   Uso: npm run pronta-3668 · CPM_ROSSO=1 (__CPM_NO_G3668) deve bocciare A, e solo lei */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); }; let ec = 1;
async function caso(L) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), p = await ctx.newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(r => { Object.assign(window, { __CPM_GLB: true }, r ? { __CPM_NO_G3668: 1 } : {}); Object.defineProperty(navigator, 'deviceMemory', { get: () => 8 }); }, ROSSO);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await p.evaluate(() => { const club = CLUBS.find(c => c.lg === 'Lega A'), pl = { name: 'Fila Prova', avatarId: 2, season: 3, week: 10, club, jerseyNum: 9, stats: {} }, G = window.__F = { m: {}, buttate: [], ordine: [] }, b0 = buttaScena3441, visti = new Set(), dette = new Set();
    window.buttaScena3441 = k => { const P = _PR3441.get(k); if (P && !P.preso) G.buttate.push(k); return b0(k); };
    setInterval(() => { for (const [k, P] of _PR3441) { if (!visti.has(P)) { visti.add(P); G.m[k] = (G.m[k] || 0) + 1; } const W = __CPM_W3441[k]; if (W && W.pronta && !dette.has(k)) { dette.add(k); G.ordine.push(k); } } }, 40);
    window.__X = { stampa: () => preparaScena3441('stampa', React.createElement(SalaStampa1187, { club, avatarId: 2, ctx: 'pre', eroe: 'Fila Prova', testate: [] }), 's'), ufficio: () => preparaScena3441('ufficio', React.createElement(UfficioStage862, { club, coachName: 'Bruni', tema: 'fiducia' }), 'u'),
      scelta: () => preparaScena3441('scelta', React.createElement(SceltaScena2569, { sc: { fam: 'staff', k: 'prep1', tipo: 'prep', liv: 1, variante: 0 }, player: pl, onFine: () => {}, dietro: true }), 'c') }; __X.stampa(); });
  let quando = 'subito';
  if (L === 'A') { await p.waitForFunction(() => { const P = _PR3441.get('stampa'), W = __CPM_W3441.stampa; return W && (W.pronta || W.corpi || performance.now() - P.t > 3100); }, null, { timeout: 40000, polling: 30 }); quando = await p.evaluate(() => JSON.stringify(__CPM_W3441.stampa)); if (await p.evaluate(() => !!__CPM_W3441.stampa.pronta)) throw new Error('la sala era gia\' pronta: non giudicato'); }
  await p.evaluate(() => __X.ufficio()); if (L === 'A') { await sleep(150); await p.evaluate(() => __X.scelta()); }
  const due = await p.waitForFunction(() => __F.ordine.includes('stampa') && __F.ordine.includes('ufficio'), null, { timeout: 45000, polling: 100 }).then(() => true).catch(() => false), r = await p.evaluate(() => __F);
  if (L === 'A') ok('A', due && r.m.stampa === 1 && r.ordine[0] === 'stampa', `montaggi ${JSON.stringify(r.m)} · pronte nell'ordine ${r.ordine} · buttate ${r.buttate.join() || 'nessuna'} (${quando})`);
  else ok('B', due && r.ordine[0] === 'ufficio', `montaggi ${JSON.stringify(r.m)} · pronte nell'ordine ${r.ordine}`);
  if (err.length) ok(L + ' errori', false, err.slice(0, 3).join(' | ')); await ctx.close();
}
try { await caso('A'); await caso('B'); ec = ko.join() === (ROSSO ? 'A' : '') ? 0 : 1;
  console.log(ec ? `FAIL [${ROSSO ? 'rosso] attesa A' : 'verde]'}, falliti: ${ko.join() || 'nessuno'}` : ROSSO ? 'PASS [rosso] senza il 3668 la sala si butta e ricomincia' : 'PASS [verde] la conferenza quasi pronta finisce, le altre dopo');
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
