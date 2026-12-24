#!/usr/bin/env node
/* [giri 1897-1898 · PO-2124-2125] LE OMBRE NON COSTANO E I FONDALI SI DISEGNANO PER ULTIMI. In ogni scena fuori dal campo, a 384x758 densita' 2, coi corpi accesi
   e l'orologio fermo: (A) la stessa immagine con i fondali per ultimi e nell'ordine di prima (al piu' lo 0,1% dei punti); (B) tempo di un disegno, mediana di 15
   alternati: con ombre e fondali per ultimi non piu' lento del 4% di senza ombre e ordine di prima; (C) nelle scene quasi ferme le sagome dei corpi non si
   ridisegnano di continuo (al piu' un fotogramma su sei). Rosso (CPM_ROSSO=1, __CPM_NO_G1897 e __CPM_NO_G1898): nessun fondale spostato, ridisegno uno su tre. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', chi = (process.env.CPM_SCENE || 'spogliatoio,firma,ufficio,infermeria,ospedale,autografi,gala,presentazione,pullman').split(','), FERME = ['firma', 'ufficio', 'infermeria'];
const srv = await startServer(), b = await launchBrowser(), righe = []; const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function prova(n) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) { window.__CPM_NO_G1897 = 1; window.__CPM_NO_G1898 = 1; } }, ROSSO);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
  await page.evaluate(([c, p, h]) => { const Or = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r); r.render = (s, k) => { if (s.isScene && k.isPerspectiveCamera) window.__SC = [s, k, r, R]; return R(s, k); }; return r; };
    const C = (0, eval)(c); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = `position:fixed;left:0;right:0;top:0;height:${h < 800 ? h : 758}px;background:#000`; document.body.appendChild(el); const f = () => {};
    ReactDOM.createRoot(el).render(React.createElement(C, { ...p, onDone: f, onClose: f, onFine: f, onChiudi: f })); }, Z[n]);
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000 }).catch(() => {}); await sleep(8000);
  const r = await page.evaluate(async () => { const [s, k, r, R] = window.__SC, G = r.getContext(), w = G.drawingBufferWidth, h = G.drawingBufferHeight, U = s.userData.luce1895;
    const n0 = U ? U.n : 0, g0 = U ? U.giri : 0; await new Promise(z => setTimeout(z, 6000)); const giri = U ? (U.giri - g0) / Math.max(1, U.n - n0) : null;
    const foto = () => { const A = new Uint8Array(w * h * 4); R(s, k); G.readPixels(0, 0, w, h, G.RGBA, G.UNSIGNED_BYTE, A); return A; }, px = new Uint8Array(4), pn = performance.now.bind(performance), tempo = () => { const t = pn(); R(s, k); G.readPixels(0, 0, 1, 1, G.RGBA, G.UNSIGNED_BYTE, px); return pn() - t; }, med = x => x.sort((p, q) => p - q)[x.length >> 1];
    const L = []; let velo = null; s.traverse(o => { if (o.name === 'velo1895') velo = o; if (o.isMesh && !o.isSkinnedMesh && o.renderOrder >= 3 && !o.material.transparent) L.push([o, o.renderOrder]); }); const ord = x => L.forEach(([o, n]) => { o.renderOrder = x ? n : 0; });
    let sag = 0; if (U) { const t = []; for (let i = 0; i < 7; i++) { const a = pn(); U.disegna(r, false); G.readPixels(0, 0, 1, 1, G.RGBA, G.UNSIGNED_BYTE, px); t.push(pn() - a); } sag = med(t); }
    const V = [], P = []; for (let i = 0; i < 15; i++) { ord(1); if (velo) velo.visible = true; V.push(tempo()); ord(0); if (velo) velo.visible = false; P.push(tempo()); } if (velo) velo.visible = true;
    Math.random = () => 0.5; performance.now = () => 1e5; Date.now = () => 1e12; ord(1); foto(); const A = foto(); ord(0); const B = foto(); let d = 0; for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 6) d++;
    return { fondali: L.length, diversi: d / (w * h) * 100, nuovo: med(V) + sag * (giri || 0), prima: med(P), giri }; });
  const o = { n, ...r, rap: r.nuovo / r.prima }; o.ok = r.fondali >= 2 && r.diversi <= 0.1 && o.rap <= 1.04 && (!FERME.includes(n) || r.giri <= 1 / 6); o.rosso = r.fondali === 0 && (!FERME.includes(n) || r.giri > 0.25); righe.push(o); await page.close();
}
for (const n of chi) { for (let g = 0; g < 2; g++) { try { await prova(n); } catch (e) { righe.push({ n, ok: false, rosso: false, err: String(e.message).slice(0, 160) }); } if (ROSSO || righe[righe.length - 1].ok || g) break; const r = righe.pop(); console.log(`   ${n}: si ripete una volta (${r.err || 'rapporto ' + r.rap.toFixed(2)})`); } }
await b.close(); srv.close();
for (const r of righe) console.log(`${r.ok ? 'ok ' : 'NO '} ${r.n}: ${r.err || `fondali ${r.fondali}, punti diversi ${r.diversi.toFixed(3)}%, ${r.nuovo.toFixed(0)} ms contro ${r.prima.toFixed(0)} (x${r.rap.toFixed(2)}), sagome ridisegnate ${r.giri == null ? '-' : (r.giri * 100).toFixed(0) + '%'}`}`);
const passa = righe.length === chi.length && righe.every(r => ROSSO ? r.rosso : r.ok);
console.log(`[${ROSSO ? 'rosso' : 'verde'}] fondali-1898 → ${passa ? (ROSSO ? 'il rosso separa' : 'VERDE') : 'ROSSO'}`); process.exit(passa ? 0 : 1);
