#!/usr/bin/env node
/* [giro 3864 · PO-4091] GUARDIANO: accademia e festa aperte subito preparano il primo disegno a tratti sotto la schermata d'attesa, e la scena scoperta e' quella di prima.
     T · almeno 2 tratti (nel rosso __CPM_NO_G3864 nessuno: tutto in un disegno);
     U · a scena scoperta gli stessi oggetti visibili del braccio rosso: nessuno resta spento dopo i tratti;
     V · finche' va a tratti la tela resta coperta;
     L · la lite non passa di qui (si apriva 0,6 s dopo);
     X · chiusa durante i tratti non lascia attese aperte ne' errori.
   Uso: npm run disegno-3864 · CPM_ROSSO=1 mette il rosso al posto del verde: deve uscire rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), testo = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8'), ko = [];
const ok = (l, c, m) => { if (!c) ko.push(l); console.log((c ? '  ✓ ' : '  ✗ ') + l + ' · ' + m); };
async function braccio(rosso, giri) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage(), R = { err: [] }; p.on('pageerror', e => R.err.push(String(e.message).slice(0, 160)));
  await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_TOD: 'night', __CPM_SCENE2569: 1 }, r ? { __CPM_NO_G3864: 1 } : {}); localStorage.setItem('cpm-v3', s); }, [testo, rosso]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => !!window.__CPM_P2569 && typeof Spogliatoio854 === 'function', null, { timeout: 90000 }); await sleep(2500);
  for (const [n, meta] of giri) R[n + (meta ? '-meta' : '')] = await p.evaluate(([n, meta, s]) => new Promise(fine => {
    const P = JSON.parse(s).player, e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;z-index:99999'; document.body.appendChild(e); const Q = ReactDOM.createRoot(e), t = performance.now(), f = () => (window.__CPM_VELO1029 || {}).fette3864 | 0, f0 = f(); let sc = null;
    const pr = THREE.Object3D.prototype, a = pr.add; pr.add = function (...x) { if (this.isScene) sc = this; return a.apply(this, x); };
    Q.render(n === 'festa' ? React.createElement(Spogliatoio854, { club: P.club, avatarId: 3, heroNum: 9, heroName: P.name, compagni: [], tipo: 'festa', onFine: () => {}, festa: datiFestaTitolo387(P, { kind: 'title', name: 'Lega', rem: 1, gap: 4 }, 'Rinaldi') })
      : React.createElement(window.__CPM_P2569.Scelta, { sc: { fam: n === 'lite' ? 'tensione' : 'gente', k: n === 'lite' ? 'lite' : 'accademia2', variante: 0, tipo: n, liv: 2 }, player: P, onFine: () => {} }));
    let su = 0, nudi = 0, prec = f0; const chiudi = r => { clearInterval(iv); pr.add = a; Q.unmount(); e.remove(); setTimeout(() => fine({ ...r, aperte: _TIENI1521, veste: _VESTE3791, veli: _veloAttivo1029() }), 2500); };
    const iv = setInterval(() => { const q = performance.now() - t, v = _veloAttivo1029(), k = f(); if (v) su = 1; if (k > prec) { prec = k; if (!v) nudi++; }
      if (meta && k > f0) return chiudi({ tratti: k - f0 });
      if (su && !v && !_TIENI1521 || q > 80000) { let vis = 0, spenti = 0; if (sc) sc.traverse(o => { if (!o.isMesh || o.isSkinnedMesh) return; for (let q = o; q; q = q.parent) if (q.isBone || (q.userData && q.userData.chi240)) return;/* teste e capelli arrivano coi loro tempi */ let k = o, w = true; for (; k; k = k.parent) w = w && k.visible; w ? vis++ : spenti++; }); chiudi({ tratti: k - f0, vis, spenti, nudi, s: +(q / 1000).toFixed(1) }); } }, 15); }), [n, meta, testo]);
  await ctx.close(); return R;
}
try {
  const [v, r] = await Promise.all([braccio(ROSSO, [['accademia'], ['festa'], ['lite'], ['accademia', 1]]), braccio(true, [['accademia'], ['festa']])]);
  for (const n of ['accademia', 'festa']) { const a = v[n], c = r[n];
    ok('T ' + n, a.tratti >= 2 && c.tratti === 0, `tratti ${a.tratti}, nel rosso ${c.tratti} · scoperta dopo ${a.s} e ${c.s} s, non giudicato`);
    ok('U ' + n, a.vis > 10 && a.vis === c.vis && a.spenti === c.spenti, `oggetti visibili ${a.vis}/${c.vis}, spenti ${a.spenti}/${c.spenti}`);
    ok('V ' + n, a.nudi === 0, `tratti a tela scoperta ${a.nudi}`); }
  ok('L', v.lite.tratti === 0 && v.lite.vis > 10, `lite: tratti ${v.lite.tratti}, oggetti ${v.lite.vis}`);
  const x = v['accademia-meta']; ok('X', x.tratti > 0 && !x.aperte && !x.veste && !x.veli, `chiusa a ${x.tratti} tratti: attese ${x.aperte}, volti fermi ${x.veste}, velo ${x.veli}`);
  const e = [...v.err, ...r.err]; ok('E', !e.length, `errori ${e.length}${e[0] ? ' · ' + e[0] : ''}`);
} catch (e) { ko.push('sonda'); console.log('  ✗ errore della sonda: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko.length ? `FAIL ${ko.join()}` : 'PASS il primo disegno va a tratti'); process.exit(ko.length ? 1 : 0);
