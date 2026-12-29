#!/usr/bin/env node
/* [giro 3559 · PO-3786, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento»] LE SCENE PREPARATE IN ANTICIPO FANNO LA FILA.
   Le schermate chiedono di preparare piu' scene insieme e il posto era uno: si buttavano fuori a vicenda e si aprivano fredde. Qui si chiamano le funzioni vere (preparaScena3441, preparaPoi3489)
   nello stesso ordine visto nella carriera vera (censo-3559.mjs), con scene vere dentro (galà, preparatore, sala stampa):
     A · la zona mista si sta montando e arriva la riunione: la zona resta, la riunione comincia dopo, alla fine sono pronte tutte e due
     B · arriva il presidente con la fila occupata: si prepara anche lui (prima rinunciava); mai piu' di due pronte, mai due che si montano insieme
     C · una scena che si apre da sola (impegno) passa davanti a quella che si sta montando, che poi riprende da sola
     D · chi butta una scena in fila la toglie davvero; aprirla in fretta la monta davanti una volta sola; chi si montava dietro si ferma e riprende quando la scena si chiude
     E · telefono da 4 GB: una pronta sola, e nessun giro a vuoto (non si butta e rimonta in continuazione)
   Uso: npm run fila-3559 · CPM_ROSSO=1 (__CPM_NO_G3559, regole di prima) deve fallire A e B. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), ko = []; let ec = 1;
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
const apri = async gb => { const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), p = await ctx.newPage(); await installCdnRoutes(p); p.err = []; p.on('pageerror', e => p.err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(([r, gb]) => { Object.assign(window, { __CPM_GLB: true }, r ? { __CPM_NO_G3559: 1 } : {}); Object.defineProperty(navigator, 'deviceMemory', { get: () => gb }); }, [ROSSO, gb]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  await p.evaluate(() => { const club = CLUBS.find(c => c.lg === 'Lega A'), pl = { name: 'Fila Prova', avatarId: 2, season: 3, week: 10, club, jerseyNum: 9, stats: {} };
    const X = { gala: () => React.createElement(GalaStage3D, { beat: 0, act: 0, heroWins: false, avatarId: 2, seed: 7, senzaCorpi: false }), staff: () => React.createElement(SceltaScena2569, { sc: { fam: 'staff', k: 'prep1', tipo: 'prep', liv: 1, variante: 0 }, player: pl, onFine: () => {}, dietro: true }), stampa: () => React.createElement(SalaStampa1187, { club, avatarId: 2, ctx: 'pre', eroe: 'Fila Prova', testate: [] }) };
    const G = window.__F = { X, montaggi: {}, buttate: [], insieme: 0, pronte: 0 }, b0 = buttaScena3441; window.buttaScena3441 = k => { const P = _PR3441.get(k); if (P && !P.preso) G.buttate.push(k); return b0(k); }; const visti = new Set();
    setInterval(() => { let m = 0, n = 0; for (const [k, P] of _PR3441) { if (!visti.has(P)) { visti.add(P); G.montaggi[k] = (G.montaggi[k] || 0) + 1; } if (P.preso) continue; const W = __CPM_W3441[k]; if (W && W.pronta) n++; else m++; } G.insieme = Math.max(G.insieme, m); G.pronte = Math.max(G.pronte, n); }, 40);
    window.__stato = k => { const P = _PR3441.get(k), W = P && __CPM_W3441[k]; return !P ? 'manca' : W && W.pronta ? 'pronta' : 'monta'; }; }); return p; };
const st = (p, ...k) => p.evaluate(k => k.map(x => x + ':' + window.__stato(x)).join(' '), k), aspetta = (p, ks, ms = 60000) => p.waitForFunction(ks => ks.every(k => window.__stato(k) === 'pronta'), ks, { timeout: ms, polling: 200 }).then(() => true).catch(() => false);
const dati = p => p.evaluate(() => { const { X, ...d } = window.__F; return d; });
try {
  { const p = await apri(8);
    await p.evaluate(() => { preparaScena3441('zona', __F.X.gala(), 'z'); setTimeout(() => preparaScena3441('riunione', __F.X.staff(), 'r'), 600); }); await sleep(900); const s = await st(p, 'zona', 'riunione'), due = await aspetta(p, ['zona', 'riunione'], ROSSO ? 20000 : 60000), d = await dati(p);
    ok('A', due && d.montaggi.zona === 1 && !d.buttate.length, `dopo 0,9 s ${s} · alla fine ${await st(p, 'zona', 'riunione')} · montaggi ${JSON.stringify(d.montaggi)} buttate ${d.buttate.join() || 'nessuna'}`);
    await p.evaluate(() => { buttaScena3441('zona'); window.__via = preparaPoi3489('presidente', () => __F.X.stampa(), 'p'); }); const tre = await aspetta(p, ['riunione', 'presidente'], ROSSO ? 20000 : 60000), e = await dati(p);
    ok('B', tre && e.insieme === 1 && e.pronte <= 2, `${await st(p, 'riunione', 'presidente')} · insieme in montaggio al massimo ${e.insieme}, pronte al massimo ${e.pronte}`);
    if (!ROSSO) { await p.evaluate(() => { __via(); buttaScena3441('riunione'); __F.buttate.length = 0; __F.montaggi = {}; preparaScena3441('riunione', __F.X.gala(), 'r2'); setTimeout(() => preparaScena3441('impegno', __F.X.staff(), 'i'), 500); }); await sleep(900); const s1 = await st(p, 'riunione', 'impegno'), q = await aspetta(p, ['impegno', 'riunione']), f = await dati(p);
      ok('C', /impegno:(monta|pronta)/.test(s1) && /riunione:manca/.test(s1) && q && f.insieme === 1, `dopo 0,9 s ${s1} · alla fine ${await st(p, 'impegno', 'riunione')}`);
      await p.evaluate(() => { buttaScena3441('impegno'); buttaScena3441('riunione'); __F.montaggi = {}; preparaScena3441('zona', __F.X.gala(), 'z'); preparaScena3441('riunione', __F.X.staff(), 'r'); preparaScena3441('fascia', __F.X.staff(), 'f'); buttaScena3441('riunione');
        const d = document.createElement('div'); d.id = 'davanti'; d.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(d); (window.__R = ReactDOM.createRoot(d)).render(React.createElement(ScenaPronta3441, { k: 'fascia', firma: 'f' }, __F.X.staff())); });
      const leggi = () => p.evaluate(() => ({ coda: [..._CODA3559.keys()].join(), davanti: document.querySelectorAll('#davanti canvas').length, tele: document.querySelectorAll('[data-pronta3441]').length }));
      await sleep(6000); const t = await leggi(), g = await dati(p); /* si chiude la scena davanti: quella in fila riparte */
      await p.evaluate(() => { __R.unmount(); document.getElementById('davanti').remove(); }); const z = await aspetta(p, ['zona']), t2 = await leggi();
      ok('D', !g.montaggi.riunione && !g.montaggi.fascia && t.coda === 'zona' && t.davanti === 1 && t.tele === 0 && z && !t2.coda && t2.tele === 1, `scena aperta: fila ${t.coda || 'vuota'}, davanti ${t.davanti}, copie dietro ${t.tele} · chiusa: zona ${z ? 'pronta' : 'manca'}, fila ${t2.coda || 'vuota'}, copie ${t2.tele}`); }
    if (p.err.length) ok('errori', false, p.err.slice(0, 3).join(' | ')); await p.context().close(); }
  if (!ROSSO) { const p = await apri(2); /* [giro 3678] il posto solo vale sotto i 4 GB */ await p.evaluate(() => { preparaScena3441('riunione', __F.X.gala(), 'r'); preparaScena3441('presidente', __F.X.staff(), 'p'); }); await aspetta(p, ['riunione']); await sleep(8000); const s = await st(p, 'riunione', 'presidente'); await p.evaluate(() => buttaScena3441('riunione')); const poi = await aspetta(p, ['presidente'], 40000), d = await dati(p);
    ok('E', s === 'riunione:pronta presidente:manca' && poi && d.pronte === 1 && d.montaggi.riunione === 1 && d.montaggi.presidente === 1, `${s} · liberato il posto: ${await st(p, 'presidente')} · montaggi ${JSON.stringify(d.montaggi)}, pronte al massimo ${d.pronte}`); if (p.err.length) ok('errori', false, p.err.slice(0, 3).join(' | ')); }
  if (ROSSO) { ec = ko.join() === 'A,B' ? 0 : 1; console.log(ec ? `FAIL [rosso] atteso A,B, falliti: ${ko.join() || 'nessuno'}` : 'PASS [rosso] con le regole di prima le scene si buttano fuori a vicenda'); }
  else { ec = ko.length ? 1 : 0; console.log(ec ? `FAIL [verde] ${ko.join()}` : 'PASS [verde] le scene preparate in anticipo fanno la fila'); }
} catch (e) { console.log(`FAIL [${ROSSO ? 'rosso' : 'verde'}] errore della sonda: ${String(e && e.message || e).slice(0, 300)}`); }
await b.close(); srv.close(); process.exit(ec);
