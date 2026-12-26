#!/usr/bin/env node
/* [giro 2817 · PO-3044, Antonio 26/12 «2/3 cose fondamentali ci devono essere per città»] GUARDIANO: I MONUMENTI DELLE CITTA' ESTERE.
   (A) ognuna delle 24 citta' estere ha 2 o 3 monumenti con la loro forma, senza doppioni; (B) ogni forma si costruisce: un disegno solo, da 80 a 4.000 triangoli, base a
   terra, dentro l'altezza e la larghezza chieste, nessun numero rotto; (C) i monumenti aggiunti al panorama dipinto si VEDONO, di giorno e di notte: accesi e spenti,
   intorno al loro posto cambia almeno lo 0,12% della tela, e il disegno resta sotto i 400 ms.
   ROSSO: npm run monumenti-2817:rosso (window.__CPM_NO_G2817) → (C) deve fallire su tutte. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_NO_G2817 === '1', srv = await startServer(), b = await launchBrowser(), page = await b.newPage({ viewport: { width: 384, height: 758 } });
let male = 0; const no = m => { male++; console.log('✗ ' + m); }, pe = [];
await installCdnRoutes(page); page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(400);
const r = await page.evaluate(rosso => {
  const CITTA = eval('CITTA2817'), FORME = eval('MON2817'), SEGNI = eval('SEGNI2817'), fa = eval('monumento2817'), pan = eval('panorama2508'), citta = eval('citta2508'), estere = Object.keys(CITTA);
  const forme = [...new Set(estere.flatMap(id => CITTA[id]))].map(n => {
    if (!FORME[n]) return { n, manca: 1 };
    const m = fa(THREE, n, 16, 28, 1), g = m.geometry, p = g.attributes.position; g.computeBoundingBox(); const B = g.boundingBox; let rotti = 0; for (const v of p.array) if (!Number.isFinite(v)) rotti++;
    return { n, mesh: !!m.isMesh && !m.children.length && !Array.isArray(m.material), tri: (g.index ? g.index.count : p.count) / 3, y0: B.min.y, h: B.max.y, w: B.max.x - B.min.x, rotti };
  });
  const W = 900, H = 250, tela = (id, ora, no) => { window.__CPM_NO_G2817 = no; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }), t = performance.now(); pan(g, W, H, citta({ id }), ora, { az0: -27, az1: 27, el0: -3, seme: 7 }); return { ms: performance.now() - t, d: g.getImageData(0, 0, W, H).data }; };
  const visti = [];
  for (const id in SEGNI) for (const ora of ['day', 'night']) {
    const a = tela(id, ora, rosso), z = tela(id, ora, true);
    for (const [nome, az, , h] of SEGNI[id]) { const cx = (az + 27) / 54 * W, r = Math.max(30, h * W / 54); let n = 0; for (let y = 0; y < H; y++) for (let x = Math.max(0, cx - r | 0); x < Math.min(W, cx + r); x++) { const i = (y * W + x) * 4; if (Math.abs(a.d[i] - z.d[i]) + Math.abs(a.d[i + 1] - z.d[i + 1]) + Math.abs(a.d[i + 2] - z.d[i + 2]) > 24) n++; } visti.push({ id, nome, ora, q: 100 * n / (W * H), ms: a.ms }); }
  }
  return { citta: estere.map(id => ({ id, m: CITTA[id], paese: !!citta({ id }) })), forme, visti };
}, ROSSO);
if (r.citta.length !== 24) no(`(A) citta' estere ${r.citta.length}, attese 24`);
for (const c of r.citta) if (!c.paese || c.m.length < 2 || c.m.length > 3 || new Set(c.m).size !== c.m.length) no(`(A) ${c.id}: ${c.m.join(', ')}`);
for (const f of r.forme) if (f.manca || !f.mesh || f.rotti || f.tri < 80 || f.tri > 4000 || f.h > 16.01 || f.w > 28.01 || f.y0 < -1.5 || f.h < 2) no(`(B) ${JSON.stringify(f)}`);
for (const v of r.visti) { if (v.q < 0.12) no(`(C) ${v.id} ${v.nome} ${v.ora}: si vede lo ${v.q.toFixed(3)}% della tela`); if (v.ms > 400) no(`(C) ${v.id} ${v.ora}: disegno ${Math.round(v.ms)} ms`); }
if (pe.length) no('errori di pagina: ' + pe.join(' | '));
const m = [...r.visti].sort((a, b) => a.q - b.q)[0], T = r.forme.map(f => f.tri || 0);
console.log(`citta' ${r.citta.length} · forme ${r.forme.length}, triangoli ${Math.min(...T)}-${Math.max(...T)} · panorama: ${r.visti.length} prove, il meno visibile ${m.id} ${m.nome} ${m.ora} ${m.q.toFixed(3)}%, disegno piu' lento ${Math.round(Math.max(...r.visti.map(v => v.ms)))} ms`);
await b.close(); srv.close();
if (ROSSO) { console.log(male ? `ROSSO come atteso: ${male} prove fallite` : 'il rosso NON e\' diventato rosso'); process.exit(male ? 1 : 0); }
console.log(male ? `✗ monumenti-2817: ${male} problemi` : '✓ monumenti-2817 verde'); process.exit(male ? 1 : 0);
