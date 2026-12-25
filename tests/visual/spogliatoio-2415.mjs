#!/usr/bin/env node
/* [giro 2415 · PO-2642] GUARDIANO: LO SPOGLIATOIO CAMBIA COL CLUB. Spogliatoio854 (derby) a 384 x 758, corpi accesi, cronologia ferma a 1 s: piccolo (p 44),
   medio (p 70), grande (p 90) e rosso __CPM_NO_G2413 sul piccolo.
   A livello giusto e vetrina coi trofei di quel club (rosso: medio, senza vetrina); una Nazionale non scende mai sotto il medio;
   B le stanze si vedono diverse (differenza media dei pixel >= 15 su 255 fra ogni coppia, e fra piccolo e rosso);
   C COSTO: chiamate e triangoli del piccolo e del grande non oltre il medio col 6%; disegno (mediana di 25, giro migliore di due in ordine rovesciato) non oltre x1,08 del medio;
   D in trasferta la vetrina non si passa (regola del sorgente); nessun errore. Foto in out/spogliatoio-2415/. */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/spogliatoio-2415/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(), ko = [];
const no = (x, m) => { console.log(`  ${x ? 'ok ' : 'NO '} ${m}`); if (!x) ko.push(m); };
async function braccio(nome, p, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), page = await ctx.newPage(); await installCdnRoutes(page); const err = []; page.on('pageerror', e => err.push(String(e.message).slice(0, 140)));
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_FERMA854 = 1; if (r) window.__CPM_NO_G2413 = 1; }, !!rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  const naz = await page.evaluate(q => { const W = window.__R2415 = { n: 0 }, Or = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r); r.render = (s, k) => { W.n++; W.a = [s, k, r, R]; return R(s, k); }; return r; };
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:384px;height:758px;background:#000;overflow:hidden'; document.body.appendChild(el);
    const n = 'FC Lariano', T = (s, l, t, c) => ({ season: s, club: c || n, league: l, type: t }), trofei = [T(1, 'Lega A'), T(2, 'Coppa', 'cup'), T(1, 'Lega A', undefined, 'Altro Club'), { ...T(2, 'Europeo', 'int'), isNational: true }];
    ReactDOM.createRoot(el).render(React.createElement(Spogliatoio854, { club: { id: 'pr2415', n, a: 'LAR', c: '#1d6b3f', c2: '#ffffff', p: q, lg: 'ita' }, trofei, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby', compagni: ['Marin', 'Bertelli', 'Costa', 'Ruggeri', 'Sala', 'Donadel', 'Pinto', 'Moretti', 'Villa', 'Greco'].map((x, i) => ({ name: 'P. ' + x, num: i + 2 })) }));
    return livello2413({ id: 'xx-nt', p: 40 }); }, p);
  await page.waitForFunction(() => window.__CPM_G854 && window.__CPM_G854.pronta && window.__CPM_G854.tScena >= 1 && window.__R2415.n > 3, null, { timeout: 120000 }); 
  /* la scena e' coperta dal velo nero finche' i corpi non sono pronti: si aspetta che si veda, non un tempo fisso */
  let buf = null; for (let i = 0; i < 40; i++) { await sleep(1000); buf = await page.screenshot(); const q = PNG.sync.read(buf); let l = 0, n = 0; for (let k = 0; k < q.data.length; k += 400) { l += q.data[k + 1]; n++; } if (l / n > 30) break; } await sleep(1500); buf = await page.screenshot(); fs.writeFileSync(new URL(`${nome}.png`, OUT), buf);
  const m = await page.evaluate(() => { const [s, k, r, R] = window.__R2415.a, g = r.getContext(), u = new Uint8Array(4), L = []; for (let i = 0; i < 25; i++) { const t = performance.now(); R(s, k); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, u); L.push(performance.now() - t); } L.sort((a, c) => a - c); return { ms: +L[12].toFixed(1), calls: r.info.render.calls, tri: r.info.render.triangles, g: window.__CPM_G854.g2415, errore: window.__CPM_G854.errore }; });
  await ctx.close(); return { nome, naz, err, png: PNG.sync.read(buf), ...m };
}
const diff = (a, c) => { let s = 0; for (let i = 0; i < a.data.length; i += 4) s += (Math.abs(a.data[i] - c.data[i]) + Math.abs(a.data[i + 1] - c.data[i + 1]) + Math.abs(a.data[i + 2] - c.data[i + 2])) / 3; return +(s / (a.width * a.height)).toFixed(1); };
try {
  const P = await braccio('piccolo', 44), M = await braccio('medio', 70), G = await braccio('grande', 90), X = await braccio('rosso', 44, true), G2 = await braccio('grande', 90), M2 = await braccio('medio', 70), P2 = await braccio('piccolo', 44);
  for (const [r, z] of [[P, P2], [M, M2], [G, G2]]) r.ms = Math.min(r.ms, z.ms);/* il tempo e' il giro migliore di due, in ordine rovesciato: la prima pagina e' sempre piu' lenta */
  for (const [r, l] of [[P, 0], [M, 1], [G, 2]]) no(r.g.liv === l && r.g.trofei === 2 && r.g.vetrina && r.g.vetrina.n === 2 && !r.errore && r.naz === 1, `A ${r.nome}: livello ${r.g.liv}, trofei ${r.g.trofei}, Nazionale ${r.naz}, errore ${r.errore || 'no'}`);
  no(X.g.liv === 1 && !X.g.vetrina, `A rosso: livello ${X.g.liv}, vetrina ${X.g.vetrina ? 'si' : 'no'}`);
  for (const [a, c] of [[P, M], [M, G], [P, G], [P, X]]) { const d = diff(a.png, c.png); no(d >= 15, `B ${a.nome}/${c.nome}: ${d}`); }
  for (const r of [P, G]) no(r.calls <= M.calls * 1.06 && r.tri <= M.tri * 1.06 && r.ms <= M.ms * 1.08, `C ${r.nome}: chiamate ${r.calls} contro ${M.calls}, triangoli ${r.tri} contro ${M.tri}, disegno ${r.ms} ms contro ${M.ms} (di prima ${X.calls}, ${X.tri}, ${X.ms})`);
  const src = fs.readFileSync(new URL('../../src/15-live-match.jsx', import.meta.url), 'utf8'); no((src.match(/<Spogliatoio854 /g) || []).length === (src.match(/<Spogliatoio854 trofei=\{isMatchHome===false\?null:/g) || []).length, 'D in trasferta niente vetrina');
  const e = [P, M, G, X, G2, M2, P2].flatMap(r => r.err); no(!e.length, 'nessun errore di pagina ' + e.slice(0, 2).join(' | '));
} catch (e) { no(false, 'ERRORE ' + String(e.message).slice(0, 300)); }
await b.close(); srv.close(); console.log(`spogliatoio-2415: ${ko.length ? 'ROSSO · ' + ko.join(' · ').slice(0, 500) : 'VERDE'}`); process.exit(ko.length ? 1 : 0);
