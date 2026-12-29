/* [giro 3452 · PO-3679, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] I CALZETTONI NON SI RICALCOLANO A OGNI SCENA, E SONO GLI STESSI.
   Gioco vero (senza ?cpmtest=1), due pagine una accanto all'altra: com'e' oggi e col rosso __CPM_NO_G3452. Quattro scene di fila.
   A oggi la forma della gamba si calcola in tutto al massimo due volte (una per disegno di partenza), nel rosso almeno una volta per scena;
   B ogni trama di calzettone montata sui corpi e' identica nelle due pagine, pixel per pixel, anche quando nasce dalla forma tenuta da parte;
   C la memoria tenuta fra una scena e l'altra resta sotto 6 MB e, col gioco in secondo piano, si libera. Durata circa un minuto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
/* le stesse scene, con gli stessi dati, del censimento 1029 */
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const srv = await startServer(), b = await launchBrowser(), SC = ['infermeria', 'bordocampo', 'scuola', 'ufficio'];
async function pagina(rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(), err = [], F = {};
  page.on('pageerror', e => err.push(e.message.slice(0, 160))); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_NO_TESTE496 = 1; window.__CPM_NO_G3319 = 1; /* [unione 3319] le calze conservate sul telefono toglierebbero i calcoli di entrambi i bracci: qui si misura la sola forma della gamba */ window.__CPM_NO_G3577 = 1; /* [giro 3577] sotto un abito i calzettoni non si dipingono piu': qui servono, in entrambi i bracci */ if (r) window.__CPM_NO_G3452 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => window.React && window.THREE && document.getElementById('root').children.length, null, { timeout: 60000 });
  await page.evaluate(() => { const c = _calza1745, a = _antiZ1241; window.__N = 0; _calza1745 = (...x) => { window.__N++; return c(...x); }; _antiZ1241 = (s, ...x) => { window.__SC = s; return a(s, ...x); }; });
  for (const n of SC) F[n] = await page.evaluate(async ([comp, props]) => { const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99999'; document.body.appendChild(el); window.__N = 0; window.__SC = null;
    const R = ReactDOM.createRoot(el), P = { onDone() {}, onClose() {}, onFine() {}, onContinue() {}, onChiudi() {}, ...props }, t0 = performance.now(), dt = ms => new Promise(k => setTimeout(k, ms));
    R.render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, P)); while (performance.now() - t0 < 30000) { await dt(100); if (window.__SC && performance.now() - t0 > 500 && !_veloAttivo1029()) break; }
    const T = new Map(); window.__SC && window.__SC.traverse(o => { for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m && /^HyperLeg/.test(m.name) && m.map && m.map.isCanvasTexture && m.map.image.width === 512) T.set(m.map.image, 1); });
    const H = [...T.keys()].map(c => { const D = c.getContext('2d').getImageData(0, 0, 512, 512).data; let h = 7, col = 0; for (let i = 0; i < D.length; i++) { h = Math.imul(h ^ D[i], 16777619); if (i % 4 === 0 && D[i] !== D[0]) col++; } return (h >>> 0).toString(36) + (col > 1000 ? '' : ' vuota'); }).sort();
    const o = { n: window.__N, H }; R.unmount(); el.remove(); await dt(400); return o; }, SCENE[n]);
  const kb = await page.evaluate(() => { const a = window.__CPM_G3452.kb, n = _C3452.m.size; Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); return [a, n, _C3452.m.size]; });
  await ctx.close(); return { F, err, kb };
}
const [V, R] = await Promise.all([pagina(false), pagina(true)]), E = [], dice = (ok, t) => { E.push(ok); console.log(`${ok ? '✓' : '✗'} ${t}`); }, tot = X => SC.reduce((a, n) => a + X.F[n].n, 0);
dice(tot(V) >= 1 && tot(V) <= 2, `A calcoli della gamba in ${SC.length} scene: ${SC.map(n => V.F[n].n).join(' ')} (in tutto al massimo 2)`); dice(SC.every(n => R.F[n].n >= 1), `A rosso: ${SC.map(n => R.F[n].n).join(' ')} (almeno 1 per scena)`);
for (const n of SC) { const v = V.F[n].H, r = R.F[n].H; dice(v.length > 0 && v.join() === r.join() && !/vuota/.test(v.join()), `B ${n}: ${v.length} trame di calzettoni, ${v.join() === r.join() ? 'identiche' : 'DIVERSE ' + v + ' / ' + r}`); }
dice(V.kb[0] > 0 && V.kb[0] < 6144 && V.kb[1] > 0 && V.kb[2] === 0, `C tenuti da parte ${V.kb[0]} KB (sotto 6144), dopo il secondo piano ${V.kb[2]} gambe`);
dice(!V.err.length && !R.err.length, `errori nella pagina: ${V.err.length + R.err.length} ${[...V.err, ...R.err][0] || ''}`);
await b.close(); srv.close(); const ko = E.filter(x => !x).length; console.log(ko ? '✗ calze-svelte-3452' : '✅ calze-svelte-3452'); process.exit(ko ? 1 : 0);
