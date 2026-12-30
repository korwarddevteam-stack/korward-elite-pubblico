#!/usr/bin/env node
/* [giri 3961-3964 · PO-4188-4191, Antonio 30/12 «tutte le scene… devono essere tutte super curate e di qualità»] GUARDIANO dei difetti trovati guardando le scene ingrandite:
   3961 le invitate bionde e rosse hanno capelli e pelle caldi · 3962 ombrellone e sdraio poggiano sulla sabbia · 3963 nuvole e foglie senza orli tagliati · 3964 tenuta coi cipressi pieni e la vigna leggera.
   VERDE tutte e quattro. ROSSO (CPM_ROSSO=1, __CPM_NO_G3961..3964) tutte e quattro col difetto di prima. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pezzo = src.slice(src.indexOf('const CLUB ='), src.indexOf('/* [giro 2508 · PO-2735]'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pezzo + '\nexport {SCENE};').toString('base64'));
const R = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), esiti = [], pe = [];
for (const nome of ['mare1', 'scuola', 'casa3']) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 700 } })).newPage(); await installCdnRoutes(page); page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_TIENI1095: 1, __CPM_TETTO1050: 90000, __CPM_SCENE2569: 1 }); if (r) for (const n of [3961, 3962, 3963, 3964]) window['__CPM_NO_G' + n] = 1; }, R);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  if (nome === 'mare1') { /* le figurine: quante bionde e quante rosse, e di che colore */
    const d = await page.evaluate(() => { const rgb = v => Array.isArray(v) ? v : _rgb573(v), o = { bionde: 0, verdi: 0, rosse: 0, grigie: 0 }; for (let i = 0; i < 400; i++) { const a = volto2570('Giulia Prova ' + i); if (!a) continue; if (a.h === 'biondi') { o.bionde++; if (String(a.hair).toLowerCase() !== '#dca468') o.verdi++; } if (a.h === 'rossi' && a.p) { const c = rgb(a.p); o.rosse++; if (c[2] > c[0] * 0.60) o.grigie++; o.es = c; } } return o; });
    esiti.push(['3961 capelli e pelle', d.bionde > 5 && d.rosse > 5 ? d.verdi + d.grigie === 0 : null, JSON.stringify(d)]); }
  const [comp, props] = SCENE[nome];
  await page.evaluate(([comp, props]) => { const W = window.__D = { n: 0 }, O = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new O(o), f = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && !s.userData.sagome1895) { W.n++; W.s = s; W.r = r; } return f(s, c); }; return r; }; THREE.WebGLRenderer.prototype = O.prototype;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); W.R = ReactDOM.createRoot(el); W.R.render(React.createElement(window[comp] || eval(comp), props)); }, [comp, props]);
  const ok = await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return window.__D.n > 3 && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 90000 }).then(() => 1, () => 0); if (!ok) { esiti.push([nome + ' non pronta', null, '']); continue; } await sleep(1500);
  const q = await page.evaluate(nome => { const S = window.__D.s, o = { tri: window.__D.r.info.render.triangles, foglie: 0, tagliate: 0 }; S.updateMatrixWorld(true);
    S.traverse(m => { const t = m.material && m.material.map, c = t && t.image; if (/^fronde/.test(m.name)) { o.foglie++; if (!m.material.alphaToCoverage) o.tagliate++; }
      if (nome === 'scuola' && c && c.width === 384 && c.height === 192 && c.getContext && o.orlo === undefined) { const d = c.getContext('2d').getImageData(0, 0, 384, 192).data; let salti = 0, orlo = 0; for (let i = 4; i < d.length; i += 4) { const a = d[i + 3]; if (a > 12 && a < 243) orlo++; if (i / 4 % 384 && Math.abs(a - d[i - 1]) > 40) salti++; } o.orlo = orlo; o.salti = salti; } });
    if (nome === 'mare1') { const terra = []; S.traverse(m => { if (m.isMesh && m.renderOrder === 2 && m.geometry.index && m.geometry.index.count === 44 * 16 * 6) terra.push(m); }); const rc = new THREE.Raycaster(); o.terra = terra.length; o.quote = [[-2, -8.6], [-2.62, -8.1], [-2.9, -7.7], [-1.38, -8.25], [-1.6, -7.8]].map(([x, z]) => { rc.set(new THREE.Vector3(x, 5, z), new THREE.Vector3(0, -1, 0)); const h = rc.intersectObjects(terra)[0]; return h ? +h.point.y.toFixed(2) : -9; }); }
    return o; }, nome);
  if (nome === 'mare1') esiti.push(['3962 sdraio sulla sabbia', q.terra ? Math.min(...q.quote) > -0.40 : null, JSON.stringify(q.quote)]);
  if (nome === 'scuola') esiti.push(['3963 nuvole e foglie', q.orlo && q.foglie ? q.salti < 60 && !q.tagliate : null, JSON.stringify(q)]);
  if (nome === 'casa3') esiti.push(['3964 tenuta leggera', q.tri < 300000, q.tri + ' triangoli']);
  await page.context().close();
}
await b.close(); srv.close(); for (const [n, v, d] of esiti) console.log(`  ${v === null ? 'NON GIUDICATO' : v ? '✓' : '✗'} ${n} · ${d}`); if (pe.length) console.log('errori di pagina:', pe.join(' | '));
const v = esiti.length === 4 && !pe.length && esiti.every(e => e[1] === !R); console.log(`${v ? 'VERDE' : 'ROSSO'} dettagli-3961${R ? ' (braccio rosso: i difetti di prima si vedono)' : ''}: ${esiti.filter(e => e[1]).length} su 4 a posto`); process.exit(v ? 0 : 1);
