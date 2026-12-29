#!/usr/bin/env node
/* [giro 3553 · PO-3780, Antonio 28/12 «il caricamento è molto lento, a volte diversi secondi»] UNA SCENA NON SI APRE SENZA LE PERSONE.
   Col telefono lento i corpi arrivavano dopo i 10 s del tetto: il velo si alzava su una scena vuota e le persone comparivano dopo.
   COME MISURA: il tetto del velo e' accorciato a 6 s (gancio __CPM_TETTO1050) e i modelli dei corpi arrivano con 7,5 s di ritardo, provocati dalla sonda; si legge quanti
   corpi si vedono nel primo disegno senza velo e quando accade.
     A · verde: le persone ci sono gia' al primo disegno, e l'attesa resta entro il doppio del tetto
     B · modello che non arriva mai: la scena si apre lo stesso entro il doppio del tetto
     C · rosso (__CPM_NO_G3553): la scena si apre senza persone
   Uso: npm run corpi-apertura-3553 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const TETTO = 6000, RITARDO = 7500, NOMI = (process.argv[2] || 'presentazione0,primavera2').split(',');
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
let ok = true; const dici = (c, m) => { if (!c) ok = false; console.log((c ? '  ✓ ' : '  ✗ ') + m); };
async function scena(n, braccio) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  let ritardati = 0;
  await x.route('**/cgtrader-review-*.glb', async r => { ritardati++; if (braccio === 'mai') return;/* resta appesa */ await new Promise(f => setTimeout(f, RITARDO)); await r.fallback().catch(() => {}); });
  try {
    await p.addInitScript(([t, no]) => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_SCENE2569: 1, __CPM_TETTO1050: t }, no ? { __CPM_NO_G3553: 1 } : {}); }, [TETTO, braccio === 'rosso']);
    await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
    await p.evaluate(([comp, props]) => {
      const L = window.__L3553 = { t0: 0, su: 0, corpi: 0 }, G = THREE.WebGLRenderer;
      THREE.WebGLRenderer = function (o) { const r = new G(o), R = r.render; r.render = function (s, c) {
        const z = R.apply(r, arguments), V = r.__velo1029; if (!(s && s.isScene && c.isPerspectiveCamera) || L.su) return z; if (!L.t0) L.t0 = performance.now();
        if (V && V.fatto) { L.su = performance.now() - L.t0; L.velo = V.t0 ? performance.now() - V.t0 : 0; s.traverse(o => { if (!o.isSkinnedMesh || o.geometry.attributes.position.count < 1500) return; for (let q = o; q; q = q.parent) if (!q.visible) return; L.corpi++; }); }
        return z; }; return r; }; THREE.WebGLRenderer.prototype = G.prototype;
      document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      ReactDOM.createRoot(el).render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, props));
    }, SCENE[n]);
    await p.waitForFunction(() => window.__L3553.su, null, { timeout: 60000, polling: 100 });
    return { ...await p.evaluate(() => window.__L3553), ritardati };
  } catch (e) { return { err: String(e.message).slice(0, 140), ritardati }; } finally { await x.close(); }
}
const R = {}, Q = NOMI.flatMap(n => ['verde', 'rosso', 'mai'].map(k => [n, k]));
await Promise.all([0, 1].map(async () => { while (Q.length) { const [n, k] = Q.shift(); R[n + k] = await scena(n, k); } }));
const MAX = 2 * TETTO + 3000;/* 3 s: l'ultimo disegno di prova sotto il velo, sul banco */
for (const n of NOMI) { const [v, r, m] = ['verde', 'rosso', 'mai'].map(k => R[n + k]), s = q => (q.velo / 1000).toFixed(1) + ' s';
  if (v.err || r.err || m.err || !v.ritardati || !r.ritardati || !m.ritardati) { dici(false, `${n}: NON GIUDICATA, ${v.err || r.err || m.err || 'nessun modello chiesto'}`); continue; }
  dici(v.corpi > 0 && v.velo <= MAX, `A · ${n}: al primo disegno ${v.corpi} parti di corpo, velo ${s(v)} (massimo ${MAX / 1000})`);
  dici(m.velo <= MAX, `B · ${n}: modello mai arrivato, si apre dopo ${s(m)} con ${m.corpi} parti`);
  dici(r.corpi === 0, `C · rosso ${n}: al primo disegno ${r.corpi} parti di corpo, velo ${s(r)}`); }
await b.close(); srv.close(); console.log(ok ? 'PASS le persone ci sono quando la scena si apre' : 'FAIL'); process.exit(ok ? 0 : 1);
