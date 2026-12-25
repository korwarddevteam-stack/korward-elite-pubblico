#!/usr/bin/env node
/* [giro 2569 · PO-2796] GUARDIANO del pezzo comune «la scena 3D dopo una scelta» (fondo di src/16, apriScena2569 in src/18).
   Regola: la prima volta si vede, la seconda no; mai due scene nella stessa settimana; le chiavi `sempre` si vedono comunque; un salvataggio
   senza memoria va bene; il velo si chiude da solo e con «Salta» (un tocco solo = una chiusura sola); una scena che si rompe si chiude da se'.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G2569) = nessuna scena: il braccio e' buono solo se trova i guai. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1'; const guai = []; const ok = (c, t) => { console.log((c ? '  ok   ' : '  ROSSO ') + t); if (!c) guai.push(t); };
const srv = await startServer(), b = await launchBrowser();
const page = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(); await installCdnRoutes(page);
await page.addInitScript(r => { window.__CPM_SCENE2569 = 1; if (r) window.__CPM_NO_G2569 = 1; }, ROSSO);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length && !!window.__CPM_P2569, null, { timeout: 90000 });
const d = await page.evaluate(() => {
  const P = window.__CPM_P2569, reg = eval('registraScene2569'); reg('banco', () => null, { a: { varianti: 3 }, b: {}, c: { sempre: true } });
  let p = { name: 'Marco Ferrante', season: 2, week: 5 }; const r = {}; const vai = (k) => { const x = P.decidi(p, 'banco', k); if (x) p = { ...p, scene2569: x.memoria }; return !!x; };
  r.prima = vai('a'); r.stessaSett = vai('b'); r.sempre = vai('c'); p = { ...p, week: 6 }; r.ripetuta = vai('a'); r.altraSett = vai('b'); r.ignota = !!P.decidi(p, 'banco', 'zzz') || !!P.decidi(p, 'nulla', 'a');
  p = { ...p, week: 7 }; r.sempre2 = vai('c'); r.salvabile = JSON.stringify(p.scene2569 || {}).length; return r; });
ok(d.prima, 'prima volta: si vede'); ok(!d.stessaSett, 'seconda scena nella stessa settimana: no'); ok(d.sempre, 'chiave «sempre»: si vede comunque');
ok(!d.ripetuta, 'la stessa scelta una seconda volta: no'); ok(d.altraSett, 'altra scelta, altra settimana: si vede'); ok(!d.ignota, 'chiave o famiglia ignota: niente'); ok(d.sempre2, '«sempre» si ripete'); ok(d.salvabile < 400, 'memoria piccola: ' + d.salvabile + ' caratteri');
const giro = async (tipo) => { await page.evaluate((tipo) => {
  const V = eval('Velo2569'), reg = eval('registraScene2569'), h = React.createElement; window.__fin = 0;
  reg('prova', tipo === 'rotta' ? () => { throw new Error('scena rotta apposta'); } : ({ onFine }) => h(V, { titolo: 'La casa al mare', riga: 'Prova', durata: tipo === 'tempo' ? 1500 : 60000, onFine }), { x: {} });
  let e = document.getElementById('banco2569'); if (e) { e._r.unmount(); e.remove(); } e = document.createElement('div'); e.id = 'banco2569'; document.body.appendChild(e); e._r = ReactDOM.createRoot(e);
  const A = () => { const [s, ss] = React.useState({ fam: 'prova', k: 'x' }); return s ? h(window.__CPM_P2569.Scelta, { sc: s, player: {}, onFine: () => { window.__fin++; ss(null); } }) : null; }; e._r.render(h(A)); }, tipo); await sleep(500); };
const vivo = () => page.evaluate(() => ({ velo: !!document.querySelector('[data-cpm="scelta2569"]'), fin: window.__fin, come: (window.__CPM_G2569W || {}).fine }));
await giro('salta'); const q = await page.evaluate(() => { const r = document.querySelector('[data-cpm="salta2569"]').getBoundingClientRect(); return [r.width, r.height, r.right, r.top]; }); ok(q[0] >= 44 && q[1] >= 44 && q[2] <= 384 && q[3] >= 0, '«Salta» toccabile e dentro lo schermo: ' + q.map(Math.round));
await page.click('[data-cpm="salta2569"]'); await sleep(300); let v = await vivo(); ok(!v.velo && v.fin === 1 && v.come === 'salta', '«Salta» chiude una volta sola: ' + JSON.stringify(v));
await giro('tempo'); await page.waitForFunction(() => window.__fin >= 1, null, { timeout: 20000 }).catch(() => {}); await sleep(300); v = await vivo(); ok(!v.velo && v.fin === 1 && v.come === 'tempo', 'si chiude da sola a fine tempo: ' + JSON.stringify(v));
await giro('rotta'); await sleep(400); v = await vivo(); ok(!v.velo && v.fin === 1, 'scena rotta: si chiude e la carriera va avanti: ' + JSON.stringify(v));
const altri = pe.filter(x => !/rotta apposta/.test(x)); ok(!altri.length, 'nessun errore in pagina ' + (altri[0] || ''));
await b.close(); srv.close(); if (ROSSO) { console.log(guai.length ? `VERDE braccio rosso scelte-2569: ${guai.length} guai trovati` : 'ROSSO braccio rosso scelte-2569: non separa'); process.exit(guai.length ? 0 : 1); }
console.log(guai.length ? `ROSSO scelte-2569 (${guai.length}): ${guai[0]}` : 'VERDE scelte-2569'); process.exit(guai.length ? 1 : 0);
