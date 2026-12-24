#!/usr/bin/env node
/* [giro 1798 · PO-2025] GUARDIANO dell'attaccatura dei capelli: misura le quattro trame della testa (assets/hair-colors/webp, repo degli asset).
   buchi = gocce staccate color pelle dentro la calotta e lungo le tempie; pozzi = pixel spenti in mezzo alla chioma. Misurato: trame vecchie buchi 11-24 e pozzi 650-1066,
   nuove 1-2 e 2-4. Rosso atteso: FL=__CPM_NO_G1798 (il banco buca le trame come prima: quaranta gocce di pelle e circa cinquecento pixel spenti). DIR=<cartella> misura altri file. */
import fs from 'node:fs';
import { launchBrowser } from './lib/harness.mjs';
const ROSSO = (process.env.FL || '').includes('__CPM_NO_G1798'), DIR = process.env.DIR || '../../assets/hair-colors/webp';
const b = await launchBrowser(), page = await b.newPage(); let ok = true, n = 0;
for (const k of ['black', 'brown', 'blond', 'auburn']) { const f = `${DIR}/HEAD_hair_${k}.webp`; if (!fs.existsSync(f)) { console.log(`${k}: NON GIUDICATO, manca ${f}`); ok = false; continue; } n++;
  const r = await page.evaluate(async ([u, rosso]) => { const im = new Image(); im.src = u; await im.decode(); const c = document.createElement('canvas'); c.width = c.height = 2048; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
    let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    if (rosso) { for (let i = 0; i < 40; i++) { g.fillStyle = 'rgb(160,110,92)'; g.beginPath(); g.arc(1030 + rnd() * 250, 1800 + rnd() * 130, 3, 0, 7); g.fill(); } g.fillStyle = '#000'; for (let i = 0; i < 1000; i++) g.fillRect(1100 + rnd() * 180, 1800 + rnd() * 130, 1, 1); }
    const Z = [[800, 1680, 1330, 1960], [1730, 860, 1980, 1330]]; let buchi = 0, pozzi = 0;
    for (const [x0, y0, x1, y1] of Z) { const W = x1 - x0, H = y1 - y0, d = g.getImageData(x0, y0, W, H).data, L = new Float32Array(W * H), P = new Uint8Array(W * H);
      for (let i = 0; i < W * H; i++) { const R = d[i * 4], G = d[i * 4 + 1], B = d[i * 4 + 2]; L[i] = (R + G + B) / 3; P[i] = d[i * 4 + 3] > 127 && B > 62 && B > R * 0.47 && R > 100 ? 1 : 0; }
      const V = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) { if (!P[i] || V[i]) continue; const q = [i]; V[i] = 1; let bordo = false; for (let h = 0; h < q.length; h++) { const p = q[h], x = p % W, y = (p / W) | 0; if (!x || !y || x === W - 1 || y === H - 1) bordo = true;
          for (const [a, e] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + e, j = Y * W + X; if (X >= 0 && Y >= 0 && X < W && Y < H && P[j] && !V[j]) { V[j] = 1; q.push(j); } } } if (!bordo && q.length >= 4 && q.length < 1500) buchi++; }
      for (let y = 3; y < H - 3; y++) for (let x = 3; x < W - 3; x++) { const i = y * W + x, a = [L[i - 3], L[i + 3], L[i - 3 * W], L[i + 3 * W]].sort((p, q) => p - q); if (a[1] > 11 && L[i] < a[1] * 0.45) pozzi++; } }
    return { buchi, pozzi }; }, ['data:image/webp;base64,' + fs.readFileSync(f).toString('base64'), ROSSO]);
  const buono = r.buchi <= 6 && r.pozzi <= 60; console.log(`${k}: buchi ${r.buchi} · pozzi ${r.pozzi} ${buono ? 'ok' : 'ROTTA'}`); if (buono === ROSSO) ok = false; }
if (!ok && !ROSSO) console.log('le trame della testa sono quelle vecchie? Serve il commit del giro 1798 nel repo degli asset');
console.log(ok && n === 4 ? (ROSSO ? '✅ ROSSO come atteso' : '✅ PASS capelli-1798') : '❌ FAIL capelli-1798'); await b.close(); process.exit(ok && n === 4 ? 0 : 1);
