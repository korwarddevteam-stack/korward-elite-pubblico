#!/usr/bin/env node
/* [giro 1029 · PO-1219 «scene 3D molto credibili e di qualita' alta»] GUARDIANO: PRIMO PIANO DELLA FIRMA CREDIBILE. La scena della firma
   (FirmaStage1019) si monta da sola sul banco (?cpmtest=1, corpi accesi, 412x915), pagina nuova per braccio. Nella fase «firma»:
   (A) la penna segue la mano (testimone window.__CPM_F1029M.n > 0: l'asse passa dal pizzico fra pollice e indice verso l'incavo);
   (B) la camera del primo piano sta ad almeno 0,75 m dalla mano che scrive (misurato 0,82-1,06 m; prima 0,40-0,58 m: la mano riempiva lo schermo e si vedevano
   poligoni e dita storte); (C) l'inchiostro resta sul foglio (testimone __CPM_F1019.inchiostro > 0); (D) nessun errore di pagina.
   ROSSO window.__CPM_NO_G1029M: penna a direzione fissa (A rosso) e camera sotto 0,65 m (B rosso). Foto out/firma-1029/{prima,dopo}.jpg. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OUT = new URL('./out/firma-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1029M = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(CLUB => { try { const W = window.__D1029 = { max: 0, min: 99 }, O = THREE.WebGLRenderer;
    const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { try { if (window.__CPM_F1019 && window.__CPM_F1019.fase === 'firma') { let h = null; s.traverse(x => { if (!h && x.isBone && x.name === 'hand_r' && x.parent) { let p = x; while (p.parent && !p.userData.nb1019) p = p.parent; if (p.userData.nb1019) h = x; } });
      if (h) { const v = new THREE.Vector3(); h.getWorldPosition(v); const d = v.distanceTo(c.position); W.min = Math.min(W.min, d); W.max = Math.max(W.max, d); } } } catch (_e) {} return R(s, c); }; return r; };
    N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(FirmaStage1019, { club: CLUB, tipo: 'trasferimento', nome: 'Marco Ferrante', avatarId: 3, heroNum: 9 })); return true; } catch (e) { return String(e && e.message || e); } }, CLUB);
  const R = { rosso, mont };
  if (mont === true) {
    await page.waitForFunction(() => window.__CPM_F1019 && window.__CPM_F1019.fase === 'firma', null, { timeout: 150000 }).catch(() => {});
    await sleep(2500); await page.screenshot({ path: new URL(rosso ? 'prima.jpg' : 'dopo.jpg', OUT).pathname, type: 'jpeg', quality: 80 });
    await page.waitForFunction(() => window.__CPM_F1019 && window.__CPM_F1019.fase !== 'firma', null, { timeout: 60000 }).catch(() => {});
    R.m = await page.evaluate(() => ({ penna: window.__CPM_F1029M || null, cam: window.__D1029, ink: window.__CPM_F1019 && window.__CPM_F1019.inchiostro, fase: window.__CPM_F1019 && window.__CPM_F1019.fase }));
  }
  R.pe = pe; await ctx.close(); return R;
}
const V = await braccio(false), Ro = await braccio(true); await b.close(); srv.close();
console.log(JSON.stringify({ V, Ro }));
const ok = x => x.mont === true && x.m;
const A = ok(V) && V.m.penna && V.m.penna.n > 0, B = ok(V) && V.m.cam.min >= 0.75 && V.m.cam.min < 99, C = ok(V) && V.m.ink > 0, D = V.pe.length === 0;
const rossoOk = ok(Ro) && !Ro.m.penna && Ro.m.cam.min < 0.65;
console.log('esiti', JSON.stringify({ A, B, C, D }), rossoOk ? 'rosso ok' : 'ROSSO NON SEPARA');
if (A && B && C && D && rossoOk) console.log(`✅ firma-1029 VERDE: penna che segue la mano (${V.m.penna.n} fotogrammi), camera a ${V.m.cam.min.toFixed(2)} m dalla mano (rosso ${Ro.m.cam.min.toFixed(2)})`);
else { console.log('❌ firma-1029 ROSSO'); process.exit(1); }
