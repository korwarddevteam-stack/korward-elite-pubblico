#!/usr/bin/env node
/* [giro 2455 · PO-2682] GUARDIANO: lo stemma si legge anche sulle maglie a righe (npm run stemma-righe-2455).
   Ogni club a righe o a cerchi: la tela che va sul petto, posata sulla sua maglia e ridotta a 30 punti per 13 cm (la distanza delle scene).
   · sigla = quanto le lettere staccano dal fondo (differenza di luce con e senza sigla) diviso il disordine del fondo sotto le lettere;
   · bordo = quanto il filo attorno allo stemma stacca, in ogni direzione, dalla riga di maglia che gli sta accanto (differenza piu' forte fra filo chiaro e giro scuro), peggiore decimo dei punti.
   Verde: il club peggiore sta sopra le soglie. Rosso (FL=__CPM_NO_G2455): meno. Le maglie senza righe non cambiano: stessa impronta della tela coi due bracci (stampata). Meno di 15 club = non giudicato = rosso. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const FL = process.env.FL, srv = await startServer(), b = await launchBrowser(), c = await b.newContext({ viewport: { width: 384, height: 758 } }), p = await c.newPage(); await installCdnRoutes(p);
if (FL) await p.addInitScript(f => { window[f] = 1; }, FL);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await p.waitForFunction(() => { try { return typeof _telaStemma1838 === 'function' && CLUBS.length > 50; } catch (_e) { return false; } }, null, { timeout: 90000 }); await p.evaluate(() => document.fonts.ready);
const r = await p.evaluate(() => { const R = []; let imp = 0, lisci = 0;
  const maglia = (q, tela, S) => { const t = document.createElement('canvas'); t.width = t.height = S; const g = t.getContext('2d'), m = S / 0.13, pat = kitPatternFor(q), P = 0.0754; g.fillStyle = q.c; g.fillRect(0, 0, S, S); g.fillStyle = q.c2; for (let k = -2; k < 4; k++) if (pat === 'hoops') g.fillRect(0, k * P * m, S, P / 2 * m); else g.fillRect((k * P + 0.0245) * m, 0, P / 2 * m, S);
    g.imageSmoothingQuality = 'high'; if (tela) g.drawImage(tela, 0.027 * m, 0.0235 * m, 0.076 * m, 0.083 * m); const D = g.getImageData(0, 0, S, S).data; return { l: (x, y) => { const o = 4 * (y * S + x); return 0.299 * D[o] + 0.587 * D[o + 1] + 0.114 * D[o + 2]; }, D }; };
  for (const q of CLUBS) { const pat = kitPatternFor(q) || 'solid'; if (!/^(stripes|stripesw|hoops)$/.test(pat)) { if (lisci++ % 12 === 0) { const D = _telaStemma1838(q).image.getContext('2d').getImageData(0, 0, 128, 128).data; for (let i = 0; i < D.length; i += 7) imp = (imp * 31 + D[i]) | 0; } continue; }
    const T = _telaStemma1838(q).image, V = _telaStemma1838({ ...q, abbr: ' ', a: ' ' }).image, S = 30, A = maglia(q, T, S), B = maglia(q, V, S); let s = 0, n = 0; const F = [];
    for (let y = 12; y < 19; y++) for (let x = 8; x < 22; x++) { const d = A.l(x, y) - B.l(x, y); if (Math.abs(d) > 25) { s += d; n++; } F.push(B.l(x, y)); } const mf = F.reduce((a, v) => a + v, 0) / F.length, sd = Math.sqrt(F.reduce((a, v) => a + (v - mf) ** 2, 0) / F.length);
    /* bordo: raggi dal centro, tela piena; il primo punto pieno e i 7 seguenti contro la maglia appena fuori */
    const G = maglia(q, T, 220), al = T.getContext('2d').getImageData(0, 0, 128, 128).data, m = 220 / 0.13, E = []; for (let a = 0; a < 48; a++) { const ux = Math.cos(a * Math.PI / 24), uy = Math.sin(a * Math.PI / 24); let k = 78; while (k > 10) { const tx = Math.round(63 + ux * k), ty = Math.round(63 + uy * k); if (tx >= 0 && ty >= 0 && tx < 128 && ty < 128 && al[4 * (ty * 128 + tx) + 3] > 200) break; k--; }
      const px = j => { const tx = 63 + ux * j, ty = 63 + uy * j; const x = Math.round((0.027 + tx / 128 * 0.076) * m), y = Math.round((0.0235 + ty / 128 * 0.083) * m); return G.l(Math.min(219, Math.max(0, x)), Math.min(219, Math.max(0, y))); }; const f = px(k + 4); let mx = 0; for (let j = 0; j < 7; j++) mx = Math.max(mx, Math.abs(px(k - j) - f)); E.push(mx); }
    E.sort((x, y) => x - y); R.push({ id: q.id, sigla: +(Math.abs(s / Math.max(n, 1)) / (sd + 10)).toFixed(2), bordo: Math.round(E[4]) }); }
  return { R, imp }; });
await b.close(); srv.close(); const R = r.R, pS = [...R].sort((a, c2) => a.sigla - c2.sigla), pB = [...R].sort((a, c2) => a.bordo - c2.bordo), med = L => L[L.length >> 1];
console.log(`${R.length} club a righe o cerchi · sigla: peggiore ${pS[0].sigla} (${pS[0].id}), a meta' ${med(pS).sigla} · bordo: peggiore ${pB[0].bordo} (${pB[0].id}), a meta' ${med(pB).bordo} · impronta delle maglie lisce ${r.imp}`);
const ok = R.length >= 15 && (FL ? med(pS).sigla < 0.9 && pB[0].bordo < 60 : pS[0].sigla >= 1.1 && pB[0].bordo >= 80);
console.log(ok ? (FL ? '✅ ROSSO come atteso' : '✅ VERDE stemma-righe-2455') : '❌ stemma-righe-2455' + (FL ? ' (rosso): non separa' : '') + (R.length < 15 ? ' NON GIUDICATO' : '')); process.exit(ok ? 0 : 1);
