/* [giro 3714 · PO-3941, Antonio 28/12 «il caricamento e' molto lento, a volte diversi secondi»] L'INTERVISTA DELLA SETTIMANA PASSA PRIMA DELL'UFFICIO. Sala stampa e ufficio del mister pronti, esce la zona mista:
   non trovava mai posto e si apriva fredda (robot, club nuovo, 2,6 s). Funzioni vere del gioco (preparaPoi3489), telefono da 4 GB (due posti).
     Z · la zona mista diventa pronta, la sala resta, cede l'ufficio; nei sei secondi dopo nessuno si rimonta da capo
     U · aperta l'intervista, l'ufficio torna pronto mentre la si guarda
   Uso: npm run zona-ufficio-3714 · CPM_ROSSO=1 (__CPM_NO_G3714) deve bocciare Z e U, e solo loro */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), ko = [], ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); }; let ec = 1;
try {
  const p = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(), err = []; await installCdnRoutes(p); p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(r => { Object.assign(window, { __CPM_GLB: true }, r ? { __CPM_NO_G3714: 1 } : {}); Object.defineProperty(Navigator.prototype, 'deviceMemory', { configurable: true, get: () => 4 }); }, ROSSO);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await p.evaluate(() => { const club = CLUBS.find(c => c.lg === 'Lega A'), G = window.__F = {}, visti = new Set();
    setInterval(() => { for (const [k, P] of _PR3441) if (!visti.has(P)) { visti.add(P); G[k] = (G[k] || 0) + 1; } }, 40);
    const zona = React.createElement(ZonaMista2048, { avatarId: 2, club, eroe: 'Prova', testate: [], jName: 'Prova' });
    window.__X = { zona, sala: () => preparaScena3441('stampa', React.createElement(SalaStampa1187, { club, avatarId: 2, ctx: 'presentazione', eroe: 'Prova', testate: [] }), 's'),
      ufficio: () => preparaPoi3489('ufficio', () => React.createElement(UfficioStage862, { club, coachName: 'Bruni', tema: 'fiducia' }), 'u'), intervista: () => preparaPoi3489('zona', () => zona, 'z') }; __X.sala(); });
  const pronta = (k, ms = 40000) => p.waitForFunction(k => { const W = (window.__CPM_W3441 || {})[k], P = _PR3441.get(k); return !!(W && W.pronta && P && !P.preso); }, k, { timeout: ms, polling: 100 }).then(() => true).catch(() => false);
  if (!await pronta('stampa')) throw new Error('la sala non e\' mai pronta: non giudicato'); await p.evaluate(() => { __X.ufficio(); }); if (!await pronta('ufficio')) throw new Error('l\'ufficio non e\' mai pronto: non giudicato');
  await p.evaluate(() => { __X.intervista(); }); const z = await pronta('zona', ROSSO ? 15000 : 40000); await sleep(6000);
  const r = await p.evaluate(() => ({ sala: _PR3441.has('stampa'), ufficio: _PR3441.has('ufficio'), zona: _PR3441.has('zona'), m: { ...__F } }));
  ok('Z', z && r.zona && r.sala && !r.ufficio && r.m.zona === 1 && r.m.stampa === 1 && r.m.ufficio === 1, `zona mista ${z && r.zona ? 'pronta' : 'fredda'}, sala ${r.sala ? 'pronta' : 'buttata'}, ufficio ${r.ufficio ? 'pronto' : 'in fila'}, montaggi ${JSON.stringify(r.m)}`);
  await p.evaluate(() => { const d = document.createElement('div'); d.id = 'iv3714'; d.setAttribute('role', 'dialog'); d.style.cssText = 'position:fixed;inset:0;z-index:50;background:#000'; document.body.appendChild(d); ReactDOM.createRoot(d).render(React.createElement(ScenaPronta3441, { k: 'zona', firma: 'z' }, __X.zona)); });
  await sleep(300); const presa = await p.evaluate(() => { const P = _PR3441.get('zona'); return !!(P && P.preso); }), uf = await pronta('ufficio', 30000), v = await p.evaluate(() => [!!document.querySelector('#iv3714 canvas'), _PR3441.has('stampa'), __F.ufficio]);
  ok('U', presa && uf && v[0] && v[1] && v[2] === 2, `l'intervista si apre pronta ${presa}, l'ufficio torna pronto mentre la si guarda ${uf && v[0]}, la sala resta ${v[1]}`);
  if (err.length) ok('errori', false, err.slice(0, 3).join(' | '));
  ec = ko.join() === (ROSSO ? 'Z,U' : '') ? 0 : 1; console.log(ec ? `FAIL [${ROSSO ? 'rosso] attesi Z,U' : 'verde]'}, falliti: ${ko.join() || 'nessuno'}` : ROSSO ? 'PASS [rosso] senza il 3714 la zona mista resta fredda' : 'PASS [verde] la zona mista e\' pronta e l\'ufficio si rimonta sotto');
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
