/* [giro 3451 · PO-3678, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] NIENTE CONTI A VUOTO MENTRE UNA SCENA SI APRE.
   Gioco vero (senza ?cpmtest=1), due pagine una accanto all'altra: com'e' oggi e col rosso __CPM_NO_G3451.
   A casa, auto e barca: la mano che abbraccia cerca la spalla al massimo 8 volte (prima 40, quasi tutte uguali e a vuoto) e la trova;
   B dallo stesso punto di partenza i conti nuovi e quelli di prima danno gli stessi punti e la stessa posa, numero per numero;
   C infermeria: a scena aperta nessuno conta i vertici dentro gli oggetti (serve solo ai controlli).
   Il braccio rosso e' nella stessa corsa: deve cercare almeno 30 volte e contare i vertici. Durata circa un minuto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
/* le stesse scene, con gli stessi dati, del censimento 1029 */
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const srv = await startServer(), b = await launchBrowser(), MANO = ['casa2', 'auto3', 'barca2'];
async function pagina(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(), err = [], F = {};
  page.on('pageerror', e => err.push(e.message.slice(0, 160))); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_NO_TESTE496 = 1; if (r) window.__CPM_NO_G3451 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.React && window.THREE && document.getElementById('root').children.length, null, { timeout: 60000 });
  await page.evaluate(() => { const f = _posaA3358, K = _punti3358, B = THREE.SkinnedMesh.prototype.boneTransform; window.__V = 0;
    let A = null; _punti3358 = (...a) => { A = [a[0], a[1].clone(), a[2]]; return K(...a); };
    /* trovata la posa, si rimette tutto com'era e si rifa' con i conti di prima: stessi punti di partenza, quindi i due risultati devono coincidere */
    _posaA3358 = function (av, m, P, e) { window.__N++; const O = [], a = [...m.a], c = [...m.c], E = { ...e, c: e.c.clone() }, W = m.w.clone(); av.traverse(o => { if (o.isBone) O.push([o, o.position.clone(), o.quaternion.clone(), o.scale.clone()]); });
      const dice = r => [...m.a, ...m.c, ...r.sposta.toArray(), ...r.dita.flatMap(d => d[1].toArray())], r = f(av, m, P, e); if (!r) return r; const S = dice(r), fatto = O.map(o => [o[0].position.clone(), o[0].quaternion.clone(), o[0].scale.clone()]), m1 = [[...m.a], [...m.c]];
      const no = window.__CPM_NO_G3451, metti = L => { O.forEach((o, i) => { o[0].position.copy(L[i][0]); o[0].quaternion.copy(L[i][1]); o[0].scale.copy(L[i][2]); }); av.updateMatrixWorld(true); };
      metti(O.map(o => o.slice(1))); m.a = a; m.c = c; m.w.copy(W); window.__CPM_NO_G3451 = !no; const P2 = K(...A), r2 = f(av, m, P2, E), S2 = r2 ? dice(r2) : []; window.__CPM_NO_G3451 = no; metti(fatto); [m.a, m.c] = m1;
      window.__P = { punti: P.length, uguali: P.length === P2.length && P.every((x, i) => x === P2[i]), scarto: S.length === S2.length && S.length > 40 ? Math.max(...S.map((x, i) => Math.abs(x - S2[i]))) : 9 }; return r; };
    THREE.SkinnedMesh.prototype.boneTransform = function (i, v) { window.__V++; return B.call(this, i, v); }; });
  for (const n of [...MANO, 'infermeria']) {
    F[n] = await page.evaluate(async ([comp, props, mano]) => { const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99999'; document.body.appendChild(el); window.__N = 0; window.__P = null;
      const R = ReactDOM.createRoot(el), P = { onDone() {}, onClose() {}, onFine() {}, onContinue() {}, onChiudi() {}, ...props }, t0 = performance.now(), dt = ms => new Promise(k => setTimeout(k, ms));
      R.render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, P)); let v = null;
      while (performance.now() - t0 < 30000) { await dt(100); if (mano ? window.__P : el.querySelector('canvas') && performance.now() - t0 > 500 && !_veloAttivo1029()) break; }
      if (!mano) { await dt(700); const a = window.__V; let f = 0; const g = () => { f++; requestAnimationFrame(g); }; g(); while (f < 75 && performance.now() - t0 < 60000) await dt(100); v = { fot: f, vert: window.__V - a }; }
      const o = { n: window.__N, p: window.__P, v, aperta: !_veloAttivo1029() }; R.unmount(); el.remove(); await dt(400); return o; }, [SCENE[n][0], SCENE[n][1], MANO.includes(n)]);
  }
  await ctx.close(); return { F, err };
}
const [V, R] = await Promise.all([pagina(false), pagina(true)]), E = [], dice = (ok, t) => { E.push(ok); console.log(`${ok ? '✓' : '✗'} ${t}`); };
for (const n of MANO) { const v = V.F[n], r = R.F[n]; dice(!!v.p && v.n >= 1 && v.n <= 8, `A ${n}: ricerche della mano ${v.n} (al massimo 8), trovata ${v.p ? 'si' : 'no'}`); dice(!!r.p && r.n >= 30, `A rosso ${n}: ${r.n} ricerche (almeno 30)`);
dice(v.p && v.p.uguali && v.p.scarto === 0, `B ${n}: conti nuovi e vecchi dallo stesso punto, ${v.p ? v.p.punti / 3 : 0} punti ${v.p && v.p.uguali ? 'uguali' : 'DIVERSI'}, scarto della posa ${v.p ? v.p.scarto : '-'} (atteso 0)`); }
const iv = V.F.infermeria.v, ir = R.F.infermeria.v; dice(iv && iv.fot >= 75 && V.F.infermeria.aperta && iv.vert === 0, `C infermeria: vertici contati a scena aperta ${iv.vert} in ${iv.fot} fotogrammi (attesi 0)`); dice(ir.fot >= 75 && ir.vert > 1000, `C rosso: ${ir.vert} vertici in ${ir.fot} fotogrammi`);
dice(!V.err.length && !R.err.length, `errori nella pagina: ${V.err.length + R.err.length} ${[...V.err, ...R.err][0] || ''}`);
await b.close(); srv.close(); const ko = E.filter(x => !x).length; console.log(ko ? '✗ posa-svelta-3451' : '✅ posa-svelta-3451'); process.exit(ko ? 1 : 0);
