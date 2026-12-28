#!/usr/bin/env node
/* [giro 3390 · PO-3617, prestazioni] IL MISTER DELLA PREMIAZIONE IN TUTA NON PREPARA LA MAPPA DELLA GIACCA. Dal 9/12 il mister e' in tuta, ma durante la partita (dal minuto 80) si
   calcolava ancora la mappa del busto a 1024 della giacca, che nessuno usava e restava in memoria. Partita vera di carriera portata al minuto 81. Verde: nessuna mappa a 1024
   (__CPM_MAPPE1024) e lo stesso vestito, trame confrontate punto per punto col braccio rosso. Rosso __CPM_NO_G3390: almeno una mappa. Tempi e memoria sono stampati, non giudicati.
   Uso: node mister-leggero-3390.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url))), srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
async function braccio(rosso) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  try {
    await p.addInitScript(([s, r]) => { Object.assign(window, { __CPM_GLB: true, __CPM_PRESENT: 1, __CPM_TOD: 'night', __CPM_NO_G3390: r }); localStorage.setItem('cpm-v3', JSON.stringify(s)); }, [SAVE, rosso]);
    await p.goto(url, { waitUntil: 'load', timeout: 90000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 60000 }); await sleep(800);
    await p.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
    await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} const W = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new W(o), R = r.render; r.render = function (s, c) { if (s && s.isScene && c.isPerspectiveCamera) window.__S = s; return R.call(r, s, c); }; return r; }; window.__CPM_CAREER.playMatch(); });
    await p.waitForFunction(() => !!window.__CPM_AUTOPLAY, null, { timeout: 40000 }); await p.evaluate(() => window.__CPM_AUTOPLAY(true, { seed: 712, policy: 'shot', tickMs: 150 }));
    await p.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing' && window.__CPM_BENCH293 && window.__CPM_SOSP917, null, { timeout: 60000 }); await p.evaluate(() => window.__CPM_AUTOPLAY(false));
    await p.evaluate(() => { window.__CPM_SALTA297(81, 1, 0); }); await p.waitForFunction(() => window.__CPM_G3258 && window.__CPM_G3258.v, null, { timeout: 40000 });
    const cd = await x.newCDPSession(p); await cd.send('HeapProfiler.collectGarbage'); const h = await cd.send('Runtime.getHeapUsage');
    const pre = await p.evaluate(() => { const c = window.__CPM_G3258, L = [], g = c.v; (g && g.visual || g).traverse(o => { if (o.isSkinnedMesh) [].concat(o.material).forEach(m => { let h = 0; const im = m.map && m.map.image; if (im && im.getContext) { const D = im.getContext('2d').getImageData(0, 0, im.width, im.height).data; for (let i = 0; i < D.length; i++) h = (Math.imul(h, 31) + D[i]) | 0; } L.push((m.name || o.name) + ':' + (m.color ? m.color.getHexString() : '') + (im ? '+' + im.width + '#' + h : '')); }); });
      return { min: window.__CPM_CLOCK(), mappe: window.__CPM_MAPPE1024 | 0, ms: Math.round(c.ms.reduce((a, v) => a + v, 0)), max: Math.round(c.msMax), vesti: L.sort().join(' ') }; });
    return { ...pre, mb: Math.round((h.usedSize + (h.backingStorageSize || 0)) / 1048576) };
  } catch (e) { return { err: String(e.message || e).slice(0, 200) }; } finally { await x.close(); } }
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close();
for (const [n, q] of [['verde', v], ['rosso', r]]) console.log(`  ${n}: ` + (q.err ? 'errore ' + q.err : `al ${q.min}' mappe grandi ${q.mappe} · preparazione del mister ${q.ms} ms, il pezzo più lungo ${q.max} · memoria ${q.mb} MB`));
if (v.err || r.err) { console.log('❌ mister-leggero-3390: NON GIUDICATO'); process.exit(1); }
const A = v.mappe === 0, B = v.vesti === r.vesti && /#/.test(v.vesti), R = r.mappe >= 1;
console.log(`${A && B && R ? '✅' : '❌'} mister-leggero-3390: nessuna mappa della giacca ${A} · vestito identico punto per punto ${B} · rosso separa ${R}`); process.exit(A && B && R ? 0 : 1);
