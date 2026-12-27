#!/usr/bin/env node
/* [giro 1817 · PO-2044] GUARDIANO: la pelle del petto non buca la maglia sotto il colletto. Eroe che palleggia col capo chino (spot), orologio a
   passi, cinque momenti; due disegni a colori piatti (testa verde, maglia rossa, resto nero) inquadrati sul petto. I pixel verdi staccati dalla
   testa e circondati da maglia sono pelle che buca. Rosso __CPM_NO_G1817: la chiazza c'e'.
   [giro 1990] Nel rosso e' spento anche il giro 1740 (pelle coperta tolta dal disegno): oggi nasconde da solo anche questa, e il rosso faceva 0.
   [giro 3071] Il verde e' il gioco com'e', col 1740 acceso: misurarlo spento giudicava una maglia che nessuno vede (178 px gia' sulla 744, 0 nel gioco). Soglie invariate. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
function conto() { const P = window.__P1610, B = window.__B80; if (!P.s || !B) return; const n = window.__N1817 = (window.__N1817 || 0) + 1; if (![150, 180, 210, 240, 258].includes(n)) return;
  const T = THREE, L = 512, S = P.s, M = []; let testa = null, collo = null; S.traverseVisible(o => { if (o.isMesh || o.isSprite || o.isPoints || o.isLine) M.push([o, o.material]); if (!collo && o.isBone && o.name === 'neck_01') collo = o; });
  const mat = (c, s) => new T.MeshBasicMaterial({ color: c, skinning: s, side: T.DoubleSide, fog: false }), bg = S.background, on = B.on; B.on = false; S.background = new T.Color(0);
  for (const [o, m] of M) { const nm = (Array.isArray(m) ? m[0] : m).name || ''; if (!o.isMesh) { o.material = m; continue; } const c = /^KorwardNativeHair|^Material\.002/.test(nm) ? 0x00ff00 : /Shirt/.test(nm) ? 0xff0000 : 0; if (c === 0x00ff00) testa = nm; o.material = mat(c, !!o.isSkinnedMesh); }
  const w = collo.getWorldPosition(new T.Vector3()), c = new T.PerspectiveCamera(14, 1, 0.05, 50), d = P.c.getWorldPosition(new T.Vector3()).sub(w).normalize(); c.position.copy(w).addScaledVector(d, 2.6); c.lookAt(w.x, w.y - 0.04, w.z); c.updateMatrixWorld(true);
  const rt = new T.WebGLRenderTarget(L, L), px = new Uint8Array(L * L * 4), r0 = P.r.getRenderTarget(), sl = P.salta; P.salta = false; P.r.setRenderTarget(rt); P.r.clear(); P.r.render(S, c); P.r.readRenderTargetPixels(rt, 0, 0, L, L, px); P.r.setRenderTarget(r0); P.salta = sl; rt.dispose();
  for (const [o, m] of M) o.material = m; S.background = bg; B.on = on;
  const v = new Uint8Array(L * L), vis = new Uint8Array(L * L); let maglia = 0, tot = 0; for (let i = 0; i < L * L; i++) { if (px[4 * i + 1] > 100 && px[4 * i] < 100) { v[i] = 1; tot++; } else if (px[4 * i] > 100) maglia++; }
  const isole = []; for (let i = 0; i < L * L; i++) if (v[i] && !vis[i]) { const q = [i]; vis[i] = 1; let k = 0, bordo = 0; while (q.length) { const a = q.pop(); k++; const x = a % L, y = (a / L) | 0; for (const [e, f] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + e, Y = y + f; if (X < 0 || Y < 0 || X >= L || Y >= L) { bordo++; continue; } const j = Y * L + X; if (v[j]) { if (!vis[j]) { vis[j] = 1; q.push(j); } } else if (!(px[4 * j] > 100)) bordo++; } } isole.push([k, bordo]); }
  isole.sort((a, b) => b[0] - a[0]); (B.F1817 = B.F1817 || []).push({ testa, tot, maglia, buca: isole.slice(1).filter(x => !x[1]).reduce((s, x) => s + x[0], 0) }); }
const srv = await startServer(), b = await launchBrowser(); const [V, X] = await Promise.all([[], ['__CPM_NO_G1740', '__CPM_NO_G1817']].map((flag, i) => apri(b, srv.address().port, 'spot', { sec: 9, flag, conta: `(${conto})()`, eti: '-g1817' + 'vr'[i] }))); await b.close(); srv.close();
let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); }; const f = V.F1817 || [], x = X.F1817 || [];
if (f.length < 5 || x.length < 5 || [...f, ...x].some(r => !(r.tot > 5000 && r.maglia > 20000))) no('non misurato ' + JSON.stringify([f, x, V.err1610])); else {
  const v = Math.max(...f.map(r => r.buca)), r = Math.max(...x.map(r => r.buca)); console.log(`verde ${f.map(r => r.buca)} px · rosso ${x.map(r => r.buca)} px (su ${L0(f)} di maglia)`); if (!(v <= 12)) no(`pelle che buca la maglia: ${v} px`); if (!(r >= 60)) no(`il rosso non e' rosso (${r})`); }
function L0(a) { return a[0].maglia; }
for (const r of [V, X]) if (r.pe && r.pe.length) no('errori di pagina ' + r.pe);
console.log(`colletto-1817: ${ok ? 'PASS' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
