/* [giro 3453 · PO-3680, Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D»] COLORARE UNA PERSONA DELLE SCENE DI VITA: STESSI PIXEL, MENO TEMPO.
   Una pagina sola, scena casa2 vera (la compagna): il suo corpo appena arrivato si ricolora coi conti di oggi e con quelli di prima (__CPM_NO_G3453), a turno.
   A in sette casi (capelli rossi, biondi, grigi, rasati, pelle chiara e scura, senza pelle, senza capelli) le trame sono identiche pixel per pixel, e davvero ricolorate;
   B la scena usa la strada nuova, e col rosso no; C mediana di nove coppie alternate: oggi al massimo l'85% di prima (misurato 45-70%). Durata circa mezzo minuto.
   CPM_GUASTO=1 sposta di un punto una tinta: deve uscire rosso. */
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
if (process.env.CPM_GUASTO === '1') await page.evaluate(() => { const f = _tinta3453; _tinta3453 = k => { const L = f(k); if (L) L[1][180]++; return L; }; });
const r = await page.evaluate(async ([comp, props]) => {
  const g = tingiAttoreFigura948g; let C = null; tingiAttoreFigura948g = function (av, asp, l, resa) { if (!C) { const O = []; av.traverse(o => { if (o.isMesh) O.push({ geometry: o.geometry, material: o.material, isMesh: true }); }); C = { O, asp: { ...asp }, resa }; } return g(av, asp, l, resa); };
  const dt = ms => new Promise(k => setTimeout(k, ms)), el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99999'; document.body.appendChild(el);
  const R = ReactDOM.createRoot(el), P = { onDone() {}, onClose() {}, onFine() {}, onContinue() {}, onChiudi() {}, ...props }, t0 = performance.now();
  R.render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, P)); while (performance.now() - t0 < 40000 && !(C && window.__CPM_G3453.righe)) await dt(100);
  if (!C) return { cieco: 1 }; const scena = window.__CPM_G3453.righe;
  const px = c => c.getContext ? c.getContext('2d').getImageData(0, 0, c.width, c.height).data : c.data;
  const fai = (rosso, asp, resa) => { window.__CPM_NO_G3453 = rosso ? 1 : 0; const O = C.O.map(o => ({ ...o })), l = [], t = performance.now(), e = tingiAttoreFigura948({ traverse: f => O.forEach(f) }, asp, l, resa); return { ms: performance.now() - t, D: l.filter(x => x.isTexture).map(x => px(x.image)), e: JSON.stringify(e) }; };
  const base = {}; for (const o of C.O) for (const m of [].concat(o.material)) if (m.map && m.map.image) { const im = m.map.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); (base[im.width] = base[im.width] || []).push(px(c)); }
  const A = C.asp, V = { com_e: [A, C.resa], rossa_chiara: [{ ...A, hair: '#b5491f', p: 'f3d6c4' }, C.resa], bionda_scura: [{ ...A, hair: '#d8b36a', p: '5f3c28' }, C.resa], grigi: [{ ...A, h: 'brizzolati' }, null], rasato: [{ ...A, rasato: true }, C.resa], senza_pelle: [{ ...A, p: null }, C.resa], senza_capelli: [{ ...A, hair: null }, C.resa] }, casi = {};
  for (const [n, [a, q]] of Object.entries(V)) { const v = fai(0, a, q), p = fai(1, a, q); let d = 0, mossi = n === 'senza_pelle' ? 0 : 1e9; v.D.forEach((D, i) => { let k = 1e9; for (let z = 0; z < D.length; z++) if (D[z] !== p.D[i][z]) d++; for (const B of base[Math.sqrt(D.length / 4)] || []) { let c = 0; for (let z = 0; z < D.length; z++) if (D[z] !== B[z]) c++; k = Math.min(k, c); } mossi = n === 'senza_pelle' ? Math.max(mossi, k) : Math.min(mossi, k);/* senza pelle il corpo resta com'e': basta la testa */ }); casi[n] = { trame: v.D.length, d, stesse: v.D.length === p.D.length && v.e === p.e, mossi }; }
  const q0 = window.__CPM_G3453.righe; fai(1, A, C.resa); const rosso = window.__CPM_G3453.righe - q0; const T = []; for (let i = 0; i < 9; i++) { let v, p; if (i % 2) { v = fai(0, A, C.resa).ms; p = fai(1, A, C.resa).ms; } else { p = fai(1, A, C.resa).ms; v = fai(0, A, C.resa).ms; } T.push([v, p, v / p]); }
  const med = k => T.map(x => x[k]).sort((a, b) => a - b)[4]; R.unmount(); el.remove(); return { scena, rosso, casi, T: [med(0), med(1), med(2)] };
}, SCENE.casa2);
if (r.cieco) dice(false, 'la compagna non e\' arrivata: niente da giudicare'); else {
  for (const [n, c] of Object.entries(r.casi)) dice(c.trame >= 2 && c.stesse && c.d === 0 && c.mossi > 1000, `A ${n}: ${c.trame} trame, ${c.d} valori diversi, almeno ${c.mossi} ricolorati`);
  dice(r.scena > 0 && r.rosso === 0, `B righe fatte dalla strada nuova: scena ${r.scena}, rosso ${r.rosso}`);
  dice(r.T[2] <= 0.85, `C una persona: ${r.T[1].toFixed(0)} → ${r.T[0].toFixed(0)} ms, rapporto ${r.T[2].toFixed(2)} (max 0,85)`);
}
dice(!err.length, `errori nella pagina: ${err.length} ${err[0] || ''}`);
await b.close(); srv.close(); const ko = E.filter(x => !x).length; console.log(ko ? '✗ persone-svelte-3453' : '✅ persone-svelte-3453'); process.exit(ko ? 1 : 0);
