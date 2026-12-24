#!/usr/bin/env node
/* [giro 2024 · PO-2251] GUARDIANO: niente frangia di righe scure sulla palpebra di sotto. Si leggono le quattro trame della testa che il gioco usa in partita (PNG e webp) dentro i due contorni della
   palpebra di sotto: frangia = punti piu' scuri di oltre un quinto della pelle attorno, cioe' le righe e non la sfumatura della palpebra (percento). Il rosso e' la trama originale del modello, che le ciglia dipinte le ha ancora (dentro il corpo
   lod0). Verde: ogni trama <= 0,4 x il rosso. Dipende dai file del repo degli asset (tools/ciglia-2024/rifai.py): con le trame vecchie esce rosso. */
import { startServer, launchBrowser, apriPartita780 } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Ciglia Prova' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara: p => p.addInitScript(() => { window.__CPM_GLB = true; }) });
const R = await page.evaluate(async () => {
  const S = 2048, P = [[1520.6, 1183.5, [[232, 92], [212, 130], [198, 165], [186, 205], [178, 245], [172, 285], [150, 300], [135, 260], [140, 200], [160, 150], [195, 100]]], [1183.5, 1458.6, [[285, 105], [250, 140], [215, 160], [188, 182], [160, 212], [130, 238], [112, 245], [110, 210], [150, 165], [200, 130], [250, 105]]]];
  const leggi = im => { if (!im || im.width !== S) return null; const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.drawImage(im, 0, 0); let s = 0, n = 0;
    for (const [ox, oy, q] of P) { const W = 100, X0 = ox | 0, Y0 = oy | 0, d = x.getImageData(X0, Y0, W, W).data, L = i => (d[4 * i] + d[4 * i + 1] + d[4 * i + 2]) / 3, t = new Path2D(); q.forEach(([a, b], i) => (i ? t.lineTo(a / 3.255, b / 3.255) : t.moveTo(a / 3.255, b / 3.255))); t.closePath();
      const dentro = (a, b) => x.isPointInPath(t, a, b); x.setTransform(1, 0, 0, 1, 0, 0); for (let y = 4; y < W - 4; y++) for (let z = 4; z < W - 4; z++) { if (!dentro(z, y)) continue; const v = []; for (let j = -3; j <= 3; j++) for (let k = -3; k <= 3; k++) if (dentro(z + k, y + j)) v.push(L((y + j) * W + z + k)); v.sort((p, r) => p - r); const chiaro = v[v.length * .85 | 0]; if (L(y * W + z) < .8 * chiaro) s++; n++; } }
    return n > 500 ? 100 * s / n : null; };
  const img = u => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; }), out = {};
  const g = await loadGLB('./assets/cgtrader-review-lod0-kit-adapter.glb?prova2024'); let m = null; g.scene.traverse(o => { if (o.isMesh && o.material && o.material.name === 'Material.002') m = o.material.map; }); out.rosso = leggi(m && m.image);
  for (const k of ['brown', 'black', 'blond', 'auburn']) { out[k] = leggi(await img('./assets/hair-colors/source-textures/HEAD_hair_' + k + '.png')); out[k + ' webp'] = leggi(await img('./assets/hair-colors/webp/HEAD_hair_' + k + '.webp')); } return out; });
await b.close(); srv.close(); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
console.log(Object.entries(R).map(([k, v]) => k + ' ' + (v === null ? 'non letta' : v.toFixed(1) + '%')).join(' · '));
for (const [k, v] of Object.entries(R)) { if (v === null) no(k + ': non giudicato'); else if (k !== 'rosso' && !(v <= .4 * R.rosso)) no(k + ': la palpebra ha ancora la frangia'); }
console.log(`ciglia-2024: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
