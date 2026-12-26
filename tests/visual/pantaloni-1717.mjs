#!/usr/bin/env node
/* [giro 1717 · PO-1944] GUARDIANO: i pantaloni di tuta e abito sono gambe dritte. Dalla geometria vera di ogni gamba vestita (posa di riposo,
   scena ferma): A · punta: la sezione (taglio dei triangoli) fra 0,14 e 0,60 non cambia di piu' di 5,5 mm da un centimetro all'altro;
   B · fessure: spigoli di bordo con un vertice dell'altro lato nel mezzo (li' la gamba piegata si apre e si vede attraverso); C · anelli: i pixel della trama
   dipinti come pantalone sono di una tinta sola (almeno il 95% uguale al colore piu' frequente). Rosso __CPM_NO_G1717: cade la tinta.
   [giro 3071] punta e cuciture nel rosso non si riproducono piu' coi corpi di oggi (4,1 mm e 0, anche spegnendo i nove giri venuti dopo): il metro si prova
   da solo, su una copia della gamba con un gradino e le cuciture staccate a mano, che deve bocciare. */
import { apri } from './braccia-passi-1610.mjs';
import { startServer, launchBrowser } from './lib/harness.mjs';
const SC = ['infermeria', 'bordocampo', 'firma'], srv = await startServer(), b = await launchBrowser(), R = { verde: {}, rosso: {} };
const leggi = () => { const L = [], visti = new Set(); window.__P1610.s.traverse(m => { const M = [].concat(m.material || [])[0]; if (!m.isMesh || !(m.geometry.userData || {}).pantaloni581 || !M || !/^HyperLeg/.test(M.name || '')) return; const chi = m.geometry.uuid + M.uuid; if (visti.has(chi)) return; visti.add(chi);
  const P0 = m.geometry.attributes.position, U = m.geometry.attributes.uv, I = m.geometry.index, n0 = P0.count, T0 = I ? I.count : n0, ix0 = i => I ? I.getX(i) : i;
  const forma = guasta => { let P = P0, n = n0, T = T0, ix = ix0; if (guasta) { /* la gamba sopra i 40 cm da terra spostata di 8 cm (i triangoli sono lunghi: un gradino piccolo si spalma); un lato spezzato a meta' in un triangolo su dieci fra 15 e 70 cm */
    const X = [], J = []; for (let i = 0; i < n0; i++) X.push(P0.getX(i), P0.getY(i), P0.getZ(i)); for (let i = 0; i < n0; i++) if (X[i * 3 + 1] > 0.4) X[i * 3] += 0.08; let k = 0;
    for (let t = 0; t < T0; t += 3) { const [a, b, c] = [ix0(t), ix0(t + 1), ix0(t + 2)], y = X[a * 3 + 1]; if (y > 0.15 && y < 0.7 && k++ % 10 === 0) { const g = X.length / 3; for (let h = 0; h < 3; h++) X.push((X[a * 3 + h] + X[b * 3 + h]) / 2); J.push(a, g, c, g, b, c); } else J.push(a, b, c); }
    P = new THREE.BufferAttribute(new Float32Array(X), 3); n = P.count; T = J.length; ix = i => J[i]; }
  const cen = y => { let q = [1e9, -1e9, 1e9, -1e9]; for (let t = 0; t < T; t += 3) for (let j = 0; j < 3; j++) { const a = ix(t + j), c = ix(t + (j + 1) % 3), ya = P.getY(a), yc = P.getY(c); if ((ya < y) === (yc < y)) continue; const u = (y - ya) / (yc - ya), X = P.getX(a) + (P.getX(c) - P.getX(a)) * u, Z = P.getZ(a) + (P.getZ(c) - P.getZ(a)) * u; q = [Math.min(q[0], X), Math.max(q[1], X), Math.min(q[2], Z), Math.max(q[3], Z)]; } return q[1] < q[0] ? null : [(q[0] + q[1]) / 2, (q[2] + q[3]) / 2, (q[1] - q[0]) / 2, (q[3] - q[2]) / 2]; };
  const S = {}; let max = 0; for (let y = 0.14; y <= 0.60; y += 0.01) { const c = cen(y); if (c) S[Math.round(y * 100)] = c; } const K = Object.keys(S).map(Number);
  /* la punta: quanto cambia la meta' larghezza della sezione da un centimetro all'altro */
  for (const k of K) if (S[k + 1]) max = Math.max(max, Math.abs(S[k + 1][2] - S[k][2]), Math.abs(S[k + 1][3] - S[k][3]), Math.abs(S[k + 1][0] - S[k][0]), Math.abs(S[k + 1][1] - S[k][1]));
  const ch = new Map(), id = new Int32Array(n); for (let i = 0; i < n; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map(q => q.toFixed(5)).join(); if (!ch.has(k)) ch.set(k, i); id[i] = ch.get(k); }
  const E = new Map(); for (let t = 0; t < T; t += 3) for (let j = 0; j < 3; j++) { const a = id[ix(t + j)], c = id[ix(t + (j + 1) % 3)]; if (a !== c) { const k = Math.min(a, c) + ',' + Math.max(a, c); E.set(k, (E.get(k) || 0) + 1); } }
  const bo = [...E].filter(e => e[1] === 1).map(e => e[0].split(',').map(Number)).filter(e => { const y = (P.getY(e[0]) + P.getY(e[1])) / 2; return y > 0.12 && y < 0.75; }), ve = new Set(bo.flat()); let aperte = 0;
  for (const [a, c] of bo) { const p = i => [P.getX(i), P.getY(i), P.getZ(i)], A = p(a), D = p(c).map((q, h) => q - A[h]), l2 = D[0] ** 2 + D[1] ** 2 + D[2] ** 2; for (const i of ve) { if (i === a || i === c) continue; const q = p(i).map((z, h) => z - A[h]), u = (q[0] * D[0] + q[1] * D[1] + q[2] * D[2]) / l2; if (u > 0.05 && u < 0.95 && Math.hypot(...q.map((z, h) => z - u * D[h])) < 0.008) { aperte++; break; } } }
  return { sez: K.length, passo: +(max * 1000).toFixed(1), aperte }; }, T = T0, ix = ix0, P = P0;
  const im = M.map && M.map.image, h = new Map(); let tot = 0; if (im && im.getContext) { const W = im.width, H = im.height, d = im.getContext('2d').getImageData(0, 0, W, H).data, fy = M.map.flipY; for (let t = 0; t < T; t += 3) { const v = [0, 1, 2].map(j => ix(t + j)), y = v.reduce((q, i) => q + P.getY(i), 0) / 3; if (y < 0.2 || y > 0.65) continue; for (const w of [[1, 1, 1], [4, 1, 1], [1, 4, 1], [1, 1, 4]]) { const sw = w[0] + w[1] + w[2], u = v.reduce((q, i, k) => q + U.getX(i) * w[k], 0) / sw, q = v.reduce((r, i, k) => r + U.getY(i) * w[k], 0) / sw, x = Math.min(W - 1, Math.floor((u - Math.floor(u)) * W)), g = q - Math.floor(q), z = Math.min(H - 1, Math.floor((fy ? 1 - g : g) * H)), o = 4 * (z * W + x), c = d[o] + ',' + d[o + 1] + ',' + d[o + 2]; h.set(c, (h.get(c) || 0) + 1); tot++; } } }
  const G = forma(true); L.push({ ...forma(false), passoG: G.passo, aperteG: G.aperte, tinta: tot ? +(Math.max(...h.values()) / tot).toFixed(3) : 0 }); }); return L; };
await Promise.all(['verde', 'rosso'].map(async br => { for (const s of SC) { const b2 = { newContext: async a => { const c = await b.newContext(a), cl = c.close.bind(c); c.close = async () => { R[br][s] = await c.pages()[0].evaluate(leggi).catch(e => String(e)); await cl(); }; return c; } }; await apri(b2, srv.address().port, s, { sec: 1.5, flag: br === 'rosso' ? ['__CPM_NO_G1717'] : [], eti: '-g1717' + br }); } }));
await b.close(); srv.close(); let ok = true; const no = t => { ok = false; console.log('  ✗ ' + t); };
for (const s of SC) { const v = R.verde[s], r = R.rosso[s]; if (!Array.isArray(v) || !Array.isArray(r) || v.length < 2 || r.length < 2) { no(`${s}: gambe vestite non misurate`); continue; }
  const M = (L, k) => Math.max(...L.map(q => q[k])), m = (L, k) => Math.min(...L.map(q => q[k]));
  console.log(`${s}: verde passo ${M(v, 'passo')} mm · cuciture aperte ${M(v, 'aperte')} · tinta unica ${m(v, 'tinta')} | rosso ${M(r, 'passo')} mm · ${M(r, 'aperte')} · ${m(r, 'tinta')}`);
  if (m(v, 'sez') < 40 || M(v, 'passo') > 5.5) no(`${s}: punta nella gamba`); if (M(v, 'aperte') > 2) no(`${s}: cuciture aperte`); if (m(v, 'tinta') < 0.95) no(`${s}: righe del calzettone`);
  console.log(`   gamba guastata a mano: passo ${m(v, 'passoG')} mm · cuciture aperte ${m(v, 'aperteG')}`); if (!(m(v, 'passoG') > 7)) no(`${s}: il metro non vede il gradino`); if (!(m(v, 'aperteG') >= 10)) no(`${s}: il metro non vede le cuciture aperte`);
  if (!(m(r, 'tinta') < 0.7)) no(`${s}: il rosso non ha le righe`); }
console.log(`pantaloni-1717: ${ok ? 'PASS (verde VERDE, rosso cade)' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
