// Guardiano giro 1029 (PO-1219), pezzo 15: le ombre a disco sotto i corpi (impegni, autografi, ritiro) sfumano sul bordo.
// Misura nella scena dello spot (pavimento chiaro): profilo di luminosita' lungo la riga che passa per il centro dell'ombra dell'eroe;
// il salto piu' grande fra due pixel vicini sul bordo e' piccolo col verde, netto col rosso (__CPM_NO_G1029S = dischi uniformi).
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e)));
  await page.addInitScript(r => { window.__CPM_NO_G1773 = 1;/* gli oggetti a terra del giro 1773 cadono sulla riga misurata */ if (r) window.__CPM_NO_G1029S = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(c => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const R = r.render.bind(r); r.render = (s, cm) => { window.__SC = s; window.__CM = cm; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(ImpegnoStage863, { tipo: 'spot', club: c, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1 })); }, CLUB);
  await page.waitForFunction(() => !!window.__SC, null, { timeout: 60000 }); await sleep(7000);
  const o = await page.evaluate(() => { let m = null; window.__SC.traverse(x => { if (!m && x.isMesh && x.geometry.parameters && x.geometry.parameters.radius === 0.42 && x.material.transparent) m = x; });
    if (!m) return null; const p = new THREE.Vector3(); m.getWorldPosition(p); const q = p.clone(); q.x += 0.42 * m.scale.x; p.project(window.__CM); q.project(window.__CM);
    const W = innerWidth, H = innerHeight; return { cx: (p.x + 1) / 2 * W, cy: (1 - p.y) / 2 * H, r: Math.abs(q.x - p.x) / 2 * W, n: window.__CPM_OMBS1029 || 0 }; });
  const png = PNG.sync.read(await page.screenshot({ type: 'png' })); await page.close();
  if (!o) return { errori, o };
  const y = Math.round(o.cy), L = x => { const i = (y * png.width + Math.round(x)) * 4; return 0.299 * png.data[i] + 0.587 * png.data[i + 1] + 0.114 * png.data[i + 2]; };
  let salto = 0; for (const s of [-1, 1]) for (let d = o.r * 0.5; d < o.r * 1.3; d++) { const x = o.cx + s * d; if (x < 1 || x > png.width - 2) continue; salto = Math.max(salto, Math.abs(L(x + s) - L(x))); }
  return { ...o, salto: +salto.toFixed(1), centro: +L(o.cx - o.r * 0.55).toFixed(0), fuori: +L(o.cx - o.r * 1.4).toFixed(0), errori };
}
const v = await braccio(false), r = await braccio(true); await b.close(); srv.close();
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = v.o !== null && v.n >= 1 && r.n === 0 && v.salto <= 10 && r.salto >= 20 && v.fuori - v.centro >= 25 && !v.errori.length && !r.errori.length;
console.log(ok ? 'ombre-morbide-1029 VERDE (braccio rosso distinto)' : 'ombre-morbide-1029 ROSSO'); process.exit(ok ? 0 : 1);
