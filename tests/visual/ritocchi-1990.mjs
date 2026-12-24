#!/usr/bin/env node
/* [giro 1990 · PO-2217] GUARDIANO: i ritocchi dell'orlo (giro 1586) e del colletto (giro 1817) sono piu' veloci e scrivono le stesse identiche geometrie. Si caricano i tre livelli
   di dettaglio del corpo, a pagina ferma, tre volte per braccio alternando i bracci (mai insieme: si confrontano tempi). Per ogni geometria il testimone
   porta tempo e impronta di posizioni, ossa e pesi. Impronte uguali una per una; sul corpo piu' fitto tempo verde <= 0,5 x rosso
   (minimo di tre). Rosso __CPM_NO_G1990 = ricerca su tutta la maglia. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), R = { v: [], r: [] }; let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
for (const k of ['v', 'r', 'v', 'r', 'v', 'r']) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }), page = await ctx.newPage(); await installCdnRoutes(page);
  await page.addInitScript(rosso => { window.__CPM_G1990W = 1; if (rosso) window.__CPM_NO_G1990 = 1; }, k === 'r');
  page.on('pageerror', e => no('errore di pagina ' + String(e.message).slice(0, 160)));
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => typeof loadGLB === 'function' && window.THREE && THREE.GLTFLoader, null, { timeout: 60000 });
  R[k].push(await page.evaluate(async () => { const n = []; for (const l of [0, 1, 2]) { const L = window.__CPM_G1990L = []; await loadGLB(`./assets/cgtrader-review-lod${l}-kit-adapter.glb`); const f = Date.now() + 8000; while (L.length < 2 && Date.now() < f) await new Promise(a => setTimeout(a, 50)); n.push(['orlo', 'colletto'].map(q => L.find(x => x.nome === q) || null)); } return n; }));
  await ctx.close();
}
await b.close(); srv.close();
if ([...R.v, ...R.r].some(g => g.some(l => l.some(x => !x)))) no('non misurato ' + JSON.stringify(R));
else for (const l of [0, 1, 2]) for (const q of [0, 1]) {
  const t = k => Math.min(...R[k].map(g => g[l][q].ms)), h = new Set([...R.v, ...R.r].map(g => g[l][q].h)); console.log(`lod${l} ${R.v[0][l][q].nome}: ${R.v[0][l][q].punti} punti · verde ${t('v').toFixed(1)} ms · rosso ${t('r').toFixed(1)} ms · impronte ${[...h].map(x => x.toString(16))}`);
  if (h.size !== 1) no(`lod${l}: la geometria scritta e' cambiata`); if (l === 0 && !(t('v') <= 0.5 * t('r'))) no('sul corpo piu\' fitto non e\' veloce il doppio');
}
console.log(`ritocchi-1990: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
