#!/usr/bin/env node
/* [giro 2087 · PO-2314] GUARDIANO: niente taglietto scuro sulla nuca. La cucitura del modello corre sul bordo del disegno della trama: se subito fuori c'e' il nero vuoto, la trama rimpicciolita lo
   mescola alla pelle. Si leggono le quattro trame della testa che il gioco usa (PNG e webp): nella fascia da 2 a 8 punti fuori dal disegno, quota di punti vuoti (neri o trasparenti), percento.
   Il rosso e' la trama originale del modello (corpo lod0), che fuori dal disegno e' nera. Verde: ogni trama <= 5% e rosso >= 60%. Dipende dai file del repo degli asset (tools/nuca-2087/rifai.py). */
import { startServer, launchBrowser, apriPartita780 } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Nuca Prova' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara: p => p.addInitScript(() => { window.__CPM_GLB = true; }) });
const R = await page.evaluate(async () => {
  const S = 2048, dati = im => { if (!im || im.width !== S) return null; const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(0, 0, S, S).data; };
  const vuoto = (d, i) => d[4 * i + 3] < 128 || Math.max(d[4 * i], d[4 * i + 1], d[4 * i + 2]) <= 6;
  const img = u => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = u; }), out = {};
  const g = await loadGLB('./assets/cgtrader-review-lod0-kit-adapter.glb?prova2087'); let m = null; g.scene.traverse(o => { if (o.isMesh && o.material && o.material.name === 'Material.002') m = o.material.map; });
  const O = dati(m && m.image); if (!O) return { rosso: null };
  /* fuori dal disegno = i due grandi vuoti della trama originale (almeno 100.000 punti); passi di distanza dal bordo per strati */
  const N = S * S, V = new Uint8Array(N), G = new Uint8Array(N), pila = new Int32Array(N); for (let i = 0; i < N; i++) V[i] = vuoto(O, i) ? 1 : 0;
  for (let s = 0; s < N; s++) { if (V[s] !== 1) continue; let n = 0, k = 0; pila[n++] = s; V[s] = 2; while (k < n) { const i = pila[k++], x = i % S; for (const j of [x ? i - 1 : -1, x < S - 1 ? i + 1 : -1, i - S, i + S]) if (j >= 0 && j < N && V[j] === 1) { V[j] = 2; pila[n++] = j; } } if (n > 1e5) for (let q = 0; q < n; q++) G[pila[q]] = 99; }
  const F = []; for (let l = 1; l <= 8; l++) { const nuovi = []; for (let i = S; i < N - S; i++) if (G[i] === 99 && (G[i - 1] === l - 1 || G[i + 1] === l - 1 || G[i - S] === l - 1 || G[i + S] === l - 1)) nuovi.push(i); for (const i of nuovi) { G[i] = l; if (l > 1) F.push(i); } }
  const quota = d => d && F.length > 5000 ? 100 * F.reduce((s, i) => s + (vuoto(d, i) ? 1 : 0), 0) / F.length : null;
  out.rosso = quota(O); for (const k of ['brown', 'black', 'blond', 'auburn']) { out[k] = quota(dati(await img('./assets/hair-colors/source-textures/HEAD_hair_' + k + '.png'))); out[k + ' webp'] = quota(dati(await img('./assets/hair-colors/webp/HEAD_hair_' + k + '.webp'))); }
  return out; });
await b.close(); srv.close(); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
console.log(Object.entries(R).map(([k, v]) => k + ' ' + (v === null ? 'non letta' : v.toFixed(1) + '%')).join(' · '));
if (Object.keys(R).length < 9) no('trame mancanti: non giudicato');
for (const [k, v] of Object.entries(R)) { if (v === null) no(k + ': non giudicato'); else if (k === 'rosso' ? v < 60 : v > 5) no(k + (k === 'rosso' ? ': il rosso non separa' : ': fuori dal disegno c\'e\' ancora il nero')); }
console.log(`nuca-2087: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
