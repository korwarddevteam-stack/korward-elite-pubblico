/* [giro 3285 · PO-3512] AGLI AUTOGRAFI NESSUN TELEFONO SULLA TESTA DI UN ALTRO. Nella foto ricordo il tifoso dietro l'eroe alzava la mano col telefono:
   il rettangolo nero spuntava appena sopra i capelli dell'eroe e sembrava un cappello.
   COME MISURA: monta la scena per quattro club, aspetta tutti i tifosi, poi porta l'orologio della pagina a 40 ms per fotogramma (sul banco lento la clip farebbe
   solo un pezzo del gesto) e a ogni fotogramma della foto proietta con la camera della scena il centro di ogni telefono e di ogni testa. «In testa» = il telefono sta
   dietro quella testa, entro 13 cm di lato dal suo centro e fra il centro e 32 cm piu' su (misure prese alla distanza di quella testa).
   VERDE  nessun fotogramma con un telefono in testa all'eroe o a un tifoso, ne' con una mano sopra la testa dell'eroe, e almeno due tifosi col telefono in mano (la correzione non li toglie a tutti).
   ROSSO (__CPM_NO_G3285) telefono in testa a qualcuno in almeno MINR fotogrammi.
   Uso: node telefono-testa-3285.mjs · CPM_FOTO=1 scrive out/g3285/. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const FOTO = process.env.CPM_FOTO === '1', MINR = 10, CASI = [['juve', 'Marco Ferrante'], ['alm', 'Omar Santos'], ['milan', 'Luca Serra'], ['roma', 'Ivan Conti']];
const OUT = new URL('./out/g3285/', import.meta.url).pathname; if (FOTO) fs.mkdirSync(OUT, { recursive: true });

async function braccio(b, url, rosso, k) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: FOTO ? 2 : 1, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, __CPM_G2794: 1, __CPM_TETTO1050: 90000, __CPM_NO_TESTE496: 1, ...(rosso ? { __CPM_NO_G3285: 1 } : {}) });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => { try { return typeof AutografiStage883 === 'function' && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await page.evaluate(([cid, nome, k, foto]) => {
    document.getElementById('root').style.display = 'none';
    const W = window.__W3285 = { p: [], esiti: [], mani: [], n: 0, tel: 0, club: null }, V = () => new THREE.Vector3(), F = window.figurina240, M = window.misuraPelle240;
    window.__CPM_G240W = { chiedi: false, scena: 'x', esiti: [], foto: [], fotoMax: 0 };
    window.figurina240 = function (av, ch, sc, ru) { if (sc === 'autografi-883') W.p.push({ av, ru }); return F.apply(this, arguments); };
    window.misuraPelle240 = function (sc, re, s, c) {
      const a = window.__CPM_AUT883; if (!a || !W.via) return M.apply(this, arguments);
      if (!W.orol) { const N = performance.now.bind(performance); W.orol = W.r0 = N(); performance.now = () => W.orol + Math.min(20, N() - W.r0);/* fra un fotogramma e l'altro cammina ancora: chi lavora «per 8 ms» deve finire */ W.N = N; if (!foto) re.render = () => {}; }
      W.orol += 40; W.r0 = W.N();
      if (a.fase !== 'foto') return; W.n++; c.updateMatrixWorld(true);
      const T = W.p.map((x, i) => { if (!x.h) x.av.traverse(o => { if (o.isBone && o.name === 'head') x.h = x.h || o; if (o.isMesh && o.geometry && o.geometry.type === 'BoxGeometry' && o.parent && o.parent.name === 'hand_r') x.t = o; });
        x.av.updateMatrixWorld(true); const z = x.h.getWorldPosition(V()); z.y += .09; return { i, z, t: x.t ? x.t.getWorldPosition(V()) : null, vis: !!x.t && x.t.visible }; });
      W.tel = T.filter(x => x.vis).length; const cp = c.getWorldPosition(V());
      const sopra = (o, z) => { if (o.distanceTo(cp) < z.distanceTo(cp)) return false; const q = z.clone().project(c), p = o.clone().project(c), su = z.clone(); su.y += 1; const m = su.project(c).y - q.y, dx = (p.x - q.x) * c.aspect / m, dy = (p.y - q.y) / m; return Math.abs(dx) < .13 && dy > 0 && dy < .32; };
      for (const x of T) if (x.vis) for (const y of T) { if (y.i === x.i || !sopra(x.t, y.z)) continue; { W.esiti.push([W.p[y.i].ru === 'eroe' ? 'eroe' : 'tifoso' + (y.i - 1), x.i - 1]); if (foto && !W.scatto) { W.scatto = 1; W.img = re.domElement.toDataURL('image/jpeg', .92); } } }
      const E = T[0], h = W.p.slice(1).flatMap((x, i) => { if (!x.m) { x.m = []; x.av.traverse(o => { if (o.isBone && /^middle_01_[lr]$/.test(o.name)) x.m.push(o); }); } return x.m.map(o => [i, o.getWorldPosition(V())]); });
      for (const [i, m] of h) if (sopra(m, E.z)) W.mani.push(i);
      if (foto && W.n === 30) W.img30 = re.domElement.toDataURL('image/jpeg', .92);
    };
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el);
    const club = CLUBS.find(c => c.id === cid) || CLUBS[k * 37 % CLUBS.length]; W.club = club.id;
    ReactDOM.createRoot(el).render(React.createElement(AutografiStage883, { club, avatarId: 3 + k, nome, heroNum: 9, stagione: 1, gradino: 2 }));
  }, [...CASI[k], k, FOTO]);
  const pronta = await page.waitForFunction(() => { const v = window.__CPM_VELO1029, a = window.__CPM_AUT883; return v && v.velate > 0 && v.rivelate >= v.velate && a && a.pronta; }, null, { timeout: 100000 }).then(() => true, () => false);
  await page.evaluate(() => { window.__W3285.via = 1; });
  await page.waitForFunction(() => window.__W3285.n >= 95, null, { timeout: 90000 }).catch(() => {});
  const R = await page.evaluate(() => { const W = window.__W3285; return { club: W.club, n: W.n, corpi: W.p.length, tel: W.tel, esiti: W.esiti, mani: W.mani.length, img: W.img, img30: W.img30 }; }); await ctx.close();
  if (FOTO) for (const [f, u] of [['testa', R.img], ['f30', R.img30]]) if (u) fs.writeFileSync(`${OUT}${rosso ? 'rosso' : 'verde'}-${R.club}-${f}.jpg`, Buffer.from(u.split(',')[1], 'base64'));
  const c = {}; for (const [y, x] of R.esiti) { const s = `${x} su ${y}`; c[s] = (c[s] || 0) + 1; }
  console.log(`  ${rosso ? 'rosso' : 'verde'} ${R.club.padEnd(6)} fotogrammi ${R.n} · corpi ${R.corpi} · telefoni ${R.tel} · in testa ${R.esiti.length} ${JSON.stringify(c)} · mani sulla testa dell'eroe ${R.mani}${pronta ? '' : ' (scena non pronta)'}`);
  return { ok: pronta && R.n >= 95 && R.corpi === 9, tel: R.tel, male: R.esiti.length + R.mani };
}
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), V = [], R = [];
const J = CASI.flatMap((_, k) => [[true, k], [false, k]]);
await Promise.all([0, 1, 2].map(async () => { while (J.length) { const [r, k] = J.shift(); try { (r ? R : V).push(await braccio(b, url, r, k)); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } } })); await b.close(); srv.close();
if (V.length + R.length !== CASI.length * 2 || [...V, ...R].some(x => !x.ok)) { console.log('❌ telefono-testa-3285: NON GIUDICATO (scena o tifosi mancanti)'); process.exit(1); }
const mv = V.reduce((s, x) => s + x.male, 0), mr = R.reduce((s, x) => s + x.male, 0), tel = Math.min(...V.map(x => x.tel)), si = mv === 0 && mr >= MINR && tel >= 2;
console.log(`${si ? '✅' : '❌'} telefono-testa-3285: telefoni o mani sopra una testa, verde ${mv} · rosso ${mr} (almeno ${MINR}) · telefoni in mano ${tel}`); process.exit(si ? 0 : 1);
