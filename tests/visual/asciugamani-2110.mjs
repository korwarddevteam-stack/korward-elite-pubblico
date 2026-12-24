#!/usr/bin/env node
/* [giro 2110 · PO-2337] GUARDIANO: LE RIGHE DEGLI ASCIUGAMANI. Nello spogliatoio le righe del club sugli asciugamani appesi avevano pieghe diverse dal telo:
   ne entravano e uscivano, coi bordi strappati. Qui si prendono i vertici veri di telo e righe (testimone __CPM_SPOG1752.righe2110) e su una griglia di punti di
   ogni riga si misura quanto sta davanti alla stoffa. Verde: nessun punto dietro il telo e mai oltre 8 mm davanti. Rosso __CPM_NO_G2110: molti punti dietro. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const OUT = new URL('./out/asciugamani-2110/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(), b = await launchBrowser();
/* profondita' di una griglia (17 colonne, righe dall'alto in basso) nel punto (x,y), coi suoi triangoli */
function prof(m, x, y) {
  const n = 17, r = m.p.length / 3 / n, v = i => [m.p[3 * i], m.p[3 * i + 1] + m.y, m.p[3 * i + 2] + m.z];
  for (let j = 0; j < r - 1; j++) for (let c = 0; c < n - 1; c++) {
    const a = j * n + c, d = a + 1, e = a + n, f = e + 1;
    for (const t of [[a, e, d], [e, f, d]]) {
      const [A, B, C] = t.map(v), D = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]);
      const u = ((B[1] - C[1]) * (x - C[0]) + (C[0] - B[0]) * (y - C[1])) / D, w = ((C[1] - A[1]) * (x - C[0]) + (A[0] - C[0]) * (y - C[1])) / D, k = 1 - u - w;
      if (u >= -1e-9 && w >= -1e-9 && k >= -1e-9) return u * A[2] + w * B[2] + k * C[2];
    }
  }
  return null;
}
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_FERMA854 = 1; if (r) window.__CPM_NO_G2110 = 1; }, rosso);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(club => {
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o), d = r.render.bind(r); r.render = (s, c) => { d(s, c); if (s && s.isScene) window.__R2110 = { r, s, d }; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:758px;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(Spogliatoio854, { club, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby', compagni: ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel', 'Pinto', 'Moretti', 'Greco', 'Leone'].map((name, i) => ({ name, num: i + 1 })), onClose: () => {} }));
  }, CLUB);
  await page.waitForFunction(() => window.__CPM_G854 && window.__CPM_G854.pronta && window.__CPM_SPOG1752 && window.__R2110, null, { timeout: 120000 });
  const q = await page.evaluate(() => {
    const { r, s, d } = window.__R2110, c = new THREE.PerspectiveCamera(30, 384 / 758, 0.05, 20); c.position.set(1.1, 1.4, -1.6); c.lookAt(1.1, 1.3, -3.03); c.updateMatrixWorld(true); d(s, c);
    return { righe: window.__CPM_SPOG1752.righe2110 || [], img: r.domElement.toDataURL('image/png') };
  });
  fs.writeFileSync(new URL(rosso ? 'rosso.png' : 'verde.png', OUT), Buffer.from(q.img.split(',')[1], 'base64'));
  let punti = 0, dietro = 0, min = 9, max = -9;
  for (const [telo, ...ri] of q.righe) for (const m of ri) for (let j = 0; j <= 4; j++) for (let k = 1; k < 80; k++) {
    const x = -0.17 + 0.34 * k / 80 * 1, ys = m.p.filter((_, i) => i % 3 === 1), y = m.y + Math.min(...ys) + (Math.max(...ys) - Math.min(...ys)) * (0.05 + 0.9 * j / 4), a = prof(m, x, y), t = prof(telo, x, y);
    if (a == null || t == null) continue; const g = 1000 * (a - t); punti++; if (g < 0) dietro++; min = Math.min(min, g); max = Math.max(max, g);
  }
  const R = { teli: q.righe.length, punti, dietro: +(100 * dietro / Math.max(1, punti)).toFixed(1), min: +min.toFixed(1), max: +max.toFixed(1), pe }; await ctx.close(); console.log(rosso ? 'rosso' : 'verde', JSON.stringify(R)); return R;
}
const err = [];
try {
  const V = await braccio(false), R = await braccio(true);
  for (const [n, a] of [['verde', V], ['rosso', R]]) { if (a.teli !== 6 || a.punti < 3000) err.push(`${n}: non giudicato (${a.teli} teli, ${a.punti} punti)`); if (a.pe.length) err.push(`${n}: ${a.pe[0]}`); }
  if (V.dietro > 0 || V.max > 8) err.push(`verde: ${V.dietro}% dei punti dietro il telo, massimo ${V.max} mm davanti`);
  if (!(R.dietro > 10)) err.push(`il rosso non separa: ${R.dietro}% dietro`);
} catch (e) { err.push(String(e.stack).slice(0, 400)); }
await b.close(); srv.close(); console.log(err.length ? '❌ asciugamani-2110\n  · ' + err.join('\n  · ') : '✅ asciugamani-2110 verde (le righe seguono le pieghe del telo)'); process.exit(err.length ? 1 : 0);
