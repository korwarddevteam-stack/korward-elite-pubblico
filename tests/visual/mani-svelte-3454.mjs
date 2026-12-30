/* [giro 3454 · PO-3681, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] POSARE LE MANI: STESSI NUMERI, MENO TEMPO.
   Tre scene vere (spogliatoio, Natale, saluto) coi compagni seduti. Ogni volta che il gioco misura la pelle di una mano si rifa' il conto coi due modi, a turno: quello di oggi e
   quello di prima (__CPM_NO_G3454), sullo stesso corpo e nello stesso istante. A numeri uguali fino all'ultima cifra (punti, quote, centro) in ogni misura, almeno 40 a scena;
   B l'elenco dei punti si cerca poche volte e si riprende le altre; C il tempo di tutte le misure e' al massimo il 60% di prima (misurato 25-50%).
   CPM_GUASTO=1 sposta un punto dell'elenco: deve uscire rosso. Durata circa 40 secondi. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
/* le stesse scene, con gli stessi dati, del censimento 1029 */
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const srv = await startServer(), b = await launchBrowser(), E = [], dice = (ok, t) => { E.push(ok); console.log(`${ok ? '✓' : '✗'} ${t}`); };
const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(), err = [];
page.on('pageerror', e => err.push(e.message.slice(0, 160))); await installCdnRoutes(page);
await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_NO_TESTE496 = 1; });
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => window.React && window.THREE && document.getElementById('root').children.length, null, { timeout: 60000 });
if (process.env.CPM_GUASTO === '1') await page.evaluate(() => { const f = _elenco3454; _elenco3454 = (...a) => { const E = f(...a); if (E.I.length > 9 && !E.rotto) { E.rotto = 1; E.Q[0] += 0.2; } return E; }; });
await page.evaluate(() => { const f = _pelleMano1882; window.__MIS = null; let k = 0; _pelleMano1882 = (...a) => { const M = window.__MIS; if (!M) return f(...a);
  const fai = r => { window.__CPM_NO_G3454 = r; const t = performance.now(), v = f(...a); M[r ? 'p' : 'o'] += performance.now() - t; window.__CPM_NO_G3454 = 0; return v; };
  let v, w; if (k++ % 2) { v = fai(0); w = fai(1); } else { w = fai(1); v = fai(0); } M.n++; if (v && v.n > 20) M.piene++; const st = q => q && a[4] ? JSON.stringify([q.n, q.min]) : JSON.stringify(q);/* [giro 3789] chi chiede solo il punto piu' basso (quinto dato) non riceve altro: li' si confrontano punti e minimo */ if (st(v) !== st(w)) { M.diversi++; M.es = M.es || JSON.stringify([v, w]); } return v; }; });
let o = 0, pr = 0; for (const n of ['spogliatoiopiccolo', 'natale2', 'grazie2']) {
  const r = await page.evaluate(async ([comp, props]) => { const M = window.__MIS = { n: 0, piene: 0, diversi: 0, o: 0, p: 0 }, W = window.__CPM_G3454; W.elenchi = W.ripresi = 0;
    const dt = ms => new Promise(k => setTimeout(k, ms)), el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99999'; document.body.appendChild(el);
    const R = ReactDOM.createRoot(el), P = { onDone() {}, onClose() {}, onFine() {}, onContinue() {}, onChiudi() {}, ...props }, t0 = performance.now(); R.render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, P));
    let u = 0, fermo = 0; while (performance.now() - t0 < 30000 && fermo < 12) { await dt(150); fermo = M.n > 40 && M.n === u ? fermo + 1 : 0; u = M.n; }
    window.__MIS = null; R.unmount(); el.remove(); await dt(300); return { ...M, W: { ...W } }; }, SCENE[n]);
  dice(r.n >= 40 && r.piene === r.n && r.diversi === 0, `A ${n}: ${r.n} misure, ${r.diversi} diverse ${r.es || ''}`);
  dice(r.W.ripresi > 3 * r.W.elenchi, `B ${n}: elenchi cercati ${r.W.elenchi}, ripresi ${r.W.ripresi}`); o += r.o; pr += r.p; console.log(`  ${n}: ${r.p.toFixed(0)} → ${r.o.toFixed(0)} ms`);
}
dice(o > 0 && o / pr <= 0.6, `C tutte le misure: ${pr.toFixed(0)} → ${o.toFixed(0)} ms, rapporto ${(o / pr).toFixed(2)} (max 0,60)`);
dice(!err.length, `errori nella pagina: ${err.length} ${err[0] || ''}`);
await b.close(); srv.close(); const ko = E.filter(x => !x).length; console.log(ko ? '✗ mani-svelte-3454' : '✅ mani-svelte-3454'); process.exit(ko ? 1 : 0);
