#!/usr/bin/env node
/* [giro 1899 · PO-2126] OMBRE SUL PIANO DELLA SCRIVANIA E DIETRO I QUADRI in sala stampa, ufficio e firma, a 384x758 coi corpi accesi. Sullo STESSO
   fotogramma fermo si disegna con e senza ogni velo e si contano i punti che scurisce di 12 su 255 o piu' (il massimo in piu' momenti: la camera si muove).
   Verde: il piano almeno lo 0,25% dello schermo in tutte e tre, gli aloni a muro almeno lo 0,25% in ufficio e firma, niente di piu' chiaro, il traliccio della
   sala in una maglia sola, lo stemma della firma al centro della sua cornice. Rosso (CPM_ROSSO=1, window.__CPM_NO_G1899): niente di tutto questo. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z0 } from './zfight-scene-1241.mjs';
const Z = { ...Z0, sala: ['SalaStampa1187', { avatarId: 3, club: Z0.ufficio[1].club, ctx: 'win', jName: 'Laura Benni', opp: Z0.pullman[1].opp, eroe: 'Marco Ferrante', testate: [] }, 250] };
const ROSSO = process.env.CPM_ROSSO === '1', chi = (process.env.CPM_SCENE || 'sala,ufficio,firma').split(',');
const srv = await startServer(), b = await launchBrowser(), righe = []; const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
async function prova(n) {
  const page = await b.newPage({ viewport: { width: 384, height: 758 }, isMobile: true, hasTouch: true }); await installCdnRoutes(page);
  await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1899 = 1; }, ROSSO);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
  await page.evaluate(([c, p, h]) => { const Or = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new Or(o), R = r.render.bind(r); r.render = (s, k) => { if (s.isScene && k.isPerspectiveCamera) window.__SC = [s, k, r, R]; return R(s, k); }; return r; };
    const C = (0, eval)(c); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = `position:fixed;left:0;right:0;top:0;height:${h < 800 ? h : 758}px;background:#000`; document.body.appendChild(el); const f = () => {};
    ReactDOM.createRoot(el).render(React.createElement(C, { ...p, onDone: f, onClose: f, onFine: f, onChiudi: f })); }, Z[n]);
  await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 60000 }).catch(() => {});
  /* si aspettano i corpi e qualche decina di fotogrammi: la sagoma si aggiorna mentre arrivano */
  await page.waitForFunction(() => { let k = 0; window.__SC && window.__SC[0].traverse(o => { if (o.isSkinnedMesh) k++; }); return k > 0; }, null, { timeout: 60000 }).catch(() => {}); await sleep(600);
  const max = { piano: 0, aloni: 0, su: 0 }; let fermo = {};
  for (let g = 0; g < 30 && !(g > 11 && (max.piano >= 0.25 || ROSSO)); g++) { const m = await page.evaluate(() => { const [s, k, r, R] = window.__SC, G = r.getContext(), w = G.drawingBufferWidth, h = G.drawingBufferHeight, U = {}; s.traverse(o => { if (/^(piano1899|aloni1899|traliccio1899|stemma1775)$/.test(o.name)) U[o.name] = o; });
      const leggi = () => { const A = new Uint8Array(w * h * 4); R(s, k); G.readPixels(0, 0, w, h, G.RGBA, G.UNSIGNED_BYTE, A); return A; };
      const conta = o => { if (!o) return [0, 0]; const A = leggi(); o.visible = false; const B = leggi(); o.visible = true; const D = leggi(); let giu = 0, su = 0; for (let i = 0; i < A.length; i += 4) { if (Math.abs(A[i] - D[i]) + Math.abs(A[i + 1] - D[i + 1]) + Math.abs(A[i + 2] - D[i + 2]) > 6) continue; const d = (B[i] + B[i + 1] + B[i + 2] - A[i] - A[i + 1] - A[i + 2]) / 3; if (d >= 12) giu++; if (d <= -12) su++; } return [giu / (w * h) * 100, su / (w * h) * 100]; };
      const p = conta(U.piano1899), a = conta(U.aloni1899); return { piano: p[0], aloni: a[0], su: Math.max(p[1], a[1]), traliccio: !!U.traliccio1899, stemma: U.stemma1775 && window.__CPM_FIRMA1754 ? Math.abs(+(U.stemma1775.position.x - window.__CPM_FIRMA1754.cornice).toFixed(2)) : null }; });
    for (const c of ['piano', 'aloni', 'su']) max[c] = Math.max(max[c], m[c]); fermo = m; await sleep(400); }
  const extra = { sala: fermo.traliccio, ufficio: max.aloni >= 0.25, firma: max.aloni >= 0.25 && fermo.stemma === 0 }[n], extraR = { sala: !fermo.traliccio, ufficio: max.aloni === 0, firma: max.aloni === 0 && fermo.stemma !== 0 }[n];
  righe.push({ n, ...max, traliccio: fermo.traliccio, stemma: fermo.stemma, ok: max.piano >= 0.25 && max.su < 0.05 && !!extra, zero: max.piano === 0 && !!extraR }); await page.close();
}
const coda = [...chi]; await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const n = coda.shift(); try { await prova(n); } catch (e) { righe.push({ n, ok: false, zero: false, err: String(e.message).slice(0, 140) }); } } }));
await b.close(); srv.close();
for (const r of righe) console.log(`${r.ok ? 'ok ' : 'NO '} ${r.n}: ${r.err || `piano ${r.piano.toFixed(2)}%, aloni ${r.aloni.toFixed(2)}%, piu' chiaro ${r.su.toFixed(2)}%${r.n === 'sala' ? `, traliccio unito ${r.traliccio}` : ''}${r.n === 'firma' ? `, stemma a ${r.stemma} m dal centro della cornice` : ''}`}`);
const passa = righe.length === chi.length && righe.every(r => ROSSO ? r.zero : r.ok);
console.log(`[${ROSSO ? 'rosso' : 'verde'}] piano-1899 → ${passa ? (ROSSO ? 'il rosso separa' : 'VERDE') : 'ROSSO'}`); process.exit(passa ? 0 : 1);
