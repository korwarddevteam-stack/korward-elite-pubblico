#!/usr/bin/env node
/* [giro 3069 · PO-3296, Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!»] CHI CHIUDE PRESTO UNA SCENA NON BUTTA I VOLTI.
   COME MISURA: disco delle teste acceso e vuoto; la fila della cottura e' tenuta occupata dal banco (come su un telefono lento), si apre l'infermeria,
   si chiude, si aspetta che i suoi corpi escano dalla memoria e si libera la fila.
     A  i due volti finiscono lo stesso sul disco, e non restano in memoria;
     B  la scena chiusa non e' trattenuta: tutti i suoi corpi sono spariti prima della cottura;
     C  alla riapertura nessuna testa si cuoce di nuovo;
     D  al massimo 8 per volta, le piu' grandi nel quadro; in partita non si segna nessuno.
   ROSSO CPM_ROSSO=1 (__CPM_NO_G3069): A, C e D bocciano, B resta vero. «Non giudicato» (corpi ancora in memoria) = rosso.
   Uso: node volti-chiusa-3069.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8'), ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(), b = await launchBrowser(), x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(), errori = [];
await installCdnRoutes(x); p.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await p.addInitScript(r => { localStorage.setItem('cpm-intro-seen', '1'); Object.assign(window, { __CPM_GLB: true, __CPM_NO_G3396: 1/* [giro 3396] si prova la strada di riserva: il telefono che prepara il volto da se' */, __CPM_DISCO502: 1 }, r ? { __CPM_NO_G3069: 1 } : {}); }, ROSSO);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
await p.waitForFunction(() => typeof InfermeriaStage1018 === 'function', null, { timeout: 90000 }); await sleep(500);
const cd = await x.newCDPSession(p), aspetta = async (f, ms) => { for (const t = Date.now(); Date.now() - t < ms; await sleep(300)) if (await p.evaluate(f)) return true; return false; };
await p.evaluate(save => {
  const pl = JSON.parse(save).player, T = window.testa470, C = window._cotto496; window.__N = new Set(); window.__W = []; window.__cotte = 0;
  window.testa470 = function (av, f) { __N.add(typeof f === 'object' ? f.n : f); __W.push(new WeakRef(av)); return T.apply(this, arguments); };
  window._cotto496 = function () { window.__cotte++; return C.apply(this, arguments); };
  window.__apri = () => { const e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99'; document.body.appendChild(e); const r = ReactDOM.createRoot(e);
    r.render(React.createElement(InfermeriaStage1018, { tipo: 'visita', club: pl.club, avatarId: 0, nome: pl.name, heroNum: 9 })); window.__chiudi = () => { r.unmount(); e.remove(); }; };
  window.__tappo = () => { _turno496(fatto => { window.__stappa = fatto; }); };
  window.__disco = () => new Promise(ok => _apri502(db => { const q = db.transaction('teste').objectStore('teste').getAllKeys(); q.onsuccess = () => ok(q.result.map(k => String(k).split('|')[0])); }));
}, SAVE);
/* il tappo scade da solo dopo 20 s (tetto della fila): si mette quando i corpi hanno gia' chiesto la testa */
await p.evaluate(() => { __tappo(); __apri(); });
const chiesti = await aspetta(() => __N.size >= 2, 60000); await p.evaluate(() => { __tappo(); __stappa(); }); await sleep(300); await p.evaluate(() => __chiudi());
let morti = false; for (const t = Date.now(); Date.now() - t < 18000 && !morti; await sleep(250)) { await cd.send('HeapProfiler.collectGarbage'); morti = await p.evaluate(() => __W.length > 0 && __W.every(w => !w.deref())); }
const prima = await p.evaluate(() => ({ cotte: window.__cotte, corpi: __W.length })); await p.evaluate(() => __stappa());
await aspetta(async () => { const D = await __disco(); return [...__N].every(n => D.includes(n + '')); }, ROSSO ? 9000 : 90000); await sleep(1200);
const A = await p.evaluate(async () => { const D = await __disco(), N = [...__N].map(String); return { volti: N, disco: N.filter(n => D.includes(n)).length, memoria: N.filter(n => TESTE470.rit[n] && TESTE470.rit[n].tex).length, riprese: (window.__CPM_G3069 || {}).riprese || [] }; });
const C = await p.evaluate(async () => { const c0 = window.__cotte, L = []; const T = window.testa470; window.testa470 = function (av) { L.push(av); return T.apply(this, arguments); }; __apri(); const t0 = performance.now();
  while (!(L.length > 1 && L.every(a => a.userData.testa470 && a.userData.testa470.pronta)) && performance.now() - t0 < 60000) await new Promise(r => setTimeout(r, 100)); __chiudi(); window.testa470 = T; return { cotte: window.__cotte - c0, pronti: L.filter(a => a.userData.testa470 && a.userData.testa470.pronta).length, corpi: L.length }; });
const D = await p.evaluate(async () => { const P = window.preparaTeste502; let chiesti = null; window.preparaTeste502 = l => { chiesti = l.map(q => q.n); }; if (typeof _R3069 !== 'undefined') _R3069.m.clear();
  const morto = new WeakRef({}); morto.deref = () => undefined; const nota = (n, px) => { _nota3069(n, 'f', null, morto); const e = _R3069.m.get(n + ''); if (e) e.px = px; };
  for (let i = 0; i < 12; i++) nota(9000 + i, i); const segnati = _R3069.m.size; _giro3069(); window.__CPM_FASE496 = 'playing'; nota(9100, 1); const inPartita = _R3069.m.size; window.__CPM_FASE496 = ''; window.preparaTeste502 = P; return { segnati, chiesti, inPartita }; });
const es = { A: chiesti && A.disco === A.volti.length && A.volti.length >= 2 && A.memoria === 0, B: morti && prima.cotte === 0, C: C.cotte === 0 && C.pronti === C.corpi && C.corpi > 1,
  D: D.segnati === 12 && !!D.chiesti && D.chiesti.join() === '9011,9010,9009,9008,9007,9006,9005,9004' && D.inPartita === 0 };
console.log(`A sul disco ${A.disco}/${A.volti.length} (${A.volti}), in memoria ${A.memoria}, ripresi ${A.riprese}`); console.log(`B corpi ${prima.corpi}, spariti ${morti}, cotte prima ${prima.cotte}`);
console.log(`C riapertura: cotte ${C.cotte}, pronti ${C.pronti}/${C.corpi}`); console.log(`D segnati ${D.segnati}, chiesti ${D.chiesti}, in partita ${D.inPartita}`); if (errori.length) console.log('errori', errori);
await b.close(); srv.close();
const ok = ROSSO ? es.B && !es.A && !es.C && !es.D : es.A && es.B && es.C && es.D && !errori.length;
console.log(JSON.stringify(es)); console.log(ok ? `✅ volti-chiusa-3069 ${ROSSO ? 'ROSSO come atteso' : 'VERDE'}` : `❌ volti-chiusa-3069 ${ROSSO ? 'il braccio rosso non boccia' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
