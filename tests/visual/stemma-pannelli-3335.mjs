#!/usr/bin/env node
/* GUARDIANO giro 3335 (PO-3562): lo stemma sui pannelli delle scene (interviste, premiazioni, sorteggio) ha la sigla leggibile anche con le strisce.
   Per ogni club a righe o fasce: la tela di stemmaTela1021 ridotta a 34 punti (la grandezza sul fondale delle interviste); sigla = quanto le lettere staccano dal
   fondo, diviso il disordine del fondo sotto le lettere (stessa misura di stemma-righe-2455). Il peggiore deve stare almeno a 1,1.
   I club senza righe restano identici al disegno di prima.
   Rosso: CPM_ROSSO=1 (window.__CPM_NO_G3335) deve uscire 1. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), c = await b.newContext({ viewport: { width: 384, height: 758 } }), p = await c.newPage(); await installCdnRoutes(p);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await p.waitForFunction(() => { try { return typeof stemmaTela1021 === 'function' && CLUBS.length > 50; } catch (_e) { return false; } }, null, { timeout: 90000 }); await p.evaluate(() => document.fonts.ready);
const r = await p.evaluate(async ROSSO => {
  const fai = (q, vecchio) => new Promise((ok, no) => { window.__CPM_NO_G3335 = vecchio ? 1 : 0; const o = setTimeout(() => no(new Error('stemma mai pronto ' + q.id)), 15000), t = stemmaTela1021(q, THREE, 256, () => { clearTimeout(o); ok(t.image); }); });
  const pt = (im, W, fondo) => { const t = document.createElement('canvas'); t.width = W; t.height = Math.round(W * 1.1); const g = t.getContext('2d'); g.fillStyle = fondo; g.fillRect(0, 0, t.width, t.height); g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, t.width, t.height); const D = g.getImageData(0, 0, t.width, t.height).data; return (x, y) => { const i = 4 * (y * W + x); return 0.299 * D[i] + 0.587 * D[i + 1] + 0.114 * D[i + 2]; }; };
  const righe = [], lisci = []; let k = 0;
  for (const q of CLUBS) { const pat = kitPatternFor(q) || 'solid';
    if (!/^(stripes|stripesw|hoops)$/.test(pat)) { if (k++ % 12) continue; const A = pt(await fai(q, ROSSO), 64, '#f7f8fa'), B = pt(await fai(q, true), 64, '#f7f8fa'); let s = 0; for (let y = 0; y < 70; y++) for (let x = 0; x < 64; x++) s += Math.abs(A(x, y) - B(x, y)); lisci.push([q.id, +(s / 4480).toFixed(1)]); continue; }
    const A = pt(await fai(q, ROSSO), 34, '#f7f8fa'), B = pt(await fai({ ...q, abbr: ' ', a: ' ' }, ROSSO), 34, '#f7f8fa'); let s = 0, n = 0; const F = [];
    for (let y = 17; y < 24; y++) for (let x = 9; x < 25; x++) { const d = A(x, y) - B(x, y); if (Math.abs(d) > 25) { s += d; n++; } F.push(B(x, y)); }
    const m = F.reduce((a, v) => a + v, 0) / F.length, sd = Math.sqrt(F.reduce((a, v) => a + (v - m) ** 2, 0) / F.length); righe.push([q.id, +(Math.abs(s / Math.max(1, n)) / (sd + 10)).toFixed(2)]); }
  return { righe: righe.sort((a, b) => a[1] - b[1]), lisci: lisci.sort((a, b) => b[1] - a[1]) }; }, ROSSO);
await b.close(); srv.close(); let ko = 0; const dico = (ok, t) => { if (!ok) ko++; console.log((ok ? '  ok  ' : '  NO  ') + t); };
dico(r.righe.length >= 15, `club a righe giudicati ${r.righe.length} (almeno 15)`);
dico(r.righe[0][1] >= 1.1, `sigla sulle righe: peggiore ${r.righe[0].join(' ')} (almeno 1,1), a meta' ${r.righe[r.righe.length >> 1][1]}`);
dico(r.lisci.length >= 5 && r.lisci[0][1] === 0, `club senza righe ${r.lisci.length}: differenza piu' grande dal disegno di prima ${r.lisci[0].join(' ')} (zero)`);
console.log(ko ? `stemma-pannelli-3335 ${ROSSO ? '(braccio rosso) ' : ''}ROSSO (${ko})` : 'stemma-pannelli-3335 VERDE'); process.exit(ko ? 1 : 0);
