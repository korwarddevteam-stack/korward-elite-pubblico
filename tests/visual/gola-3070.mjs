#!/usr/bin/env node
/* [giro 3070 · PO-3297] LA GOLA SENZA PUNTE NERE NE' PUNTINI. Un volto preparato in anticipo si calcola prima che la maglia rifinisca il collo: il collo restava strappato sopra il colletto.
   COME MISURA (firma: eroe e presidente, colletti bassi; tre livelli di dettaglio, geometria e non pixel):
     A  il bordo di sotto del collo indossato sta almeno 4 cm dentro la maglia, tutt'intorno davanti;
     B  un volto calcolato prima e uno calcolato dopo la maglia hanno lo stesso collo (al decimo di millimetro);
     C  i punti doppi della cucitura hanno gli stessi pesi (prima, sui livelli 1 e 2, si aprivano a testa girata).
   ROSSO CPM_ROSSO=1 (__CPM_NO_G3070): A, B e C bocciano. Foto: CPM_FOTO=prefisso. Uso: node gola-3070.mjs */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(), errori = [];
await installCdnRoutes(x); p.on('pageerror', e => errori.push(String(e.message).slice(0, 140)));
await p.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G3070 = 1; }, ROSSO);
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
await p.waitForFunction(() => typeof FirmaStage1019 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(500);
/* i colli com'erano prima della maglia, poi la scena */
await p.evaluate(async S => {
  window.__R = {}; await new Promise(ok => _prep470(ok)); for (const l of ['lod0', 'lod1', 'lod2']) await new Promise(ok => _geo470(l, g => { __R[l] = { pos: new Float32Array(g.attributes.position.array), intatta: !g.userData.sotto1740 }; ok(); }));
  window.__L = []; const T = window.testa470; window.testa470 = function (a) { const r = T.apply(this, arguments); __L.push(a); return r; };
  document.getElementById('root').style.display = 'none'; const e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(e); ReactDOM.createRoot(e).render(React.createElement(FirmaStage1019, S)); }, SCENE.firma[1]);
const pronti = await p.waitForFunction(() => __L.length > 1 && __L.every(a => a.userData.testa470 && a.userData.testa470.pronta) && _COL1740.sc, null, { timeout: 90000 }).then(() => true).catch(() => false); await sleep(1500);
const R = pronti ? await p.evaluate(() => {
  const sc = _COL1740.sc, out = { volti: __L.map(a => a.userData.testa470.n), lod: {} }, k = (Q, i) => Math.round(Q.getX(i) * 1e4) + ',' + Math.round(Q.getY(i) * 1e4) + ',' + Math.round(Q.getZ(i) * 1e4);
  for (const l of ['lod0', 'lod1', 'lod2']) { const G = TESTE470.geo[l]; _collo1740(G); const M0 = __L[0].userData.testa470.mod, crea = pos => { const g = new THREE.BufferGeometry(); for (const a in G.attributes) g.setAttribute(a, G.attributes[a]); if (pos) g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3)); g.setIndex(G.index); g.userData = { ...G.userData }; return g; };
    const intera = () => { const g = crea(__R[l].pos); for (const n of ['uv', 'normal', 'skinIndex', 'skinWeight']) if (g.attributes[n]) g.setAttribute(n, g.attributes[n].clone()); g.setIndex(G.index.clone()); g.userData = {}; return g; };
    const fai = (H, prima) => { const M = Object.create(M0); let P; if (prima) P = _pos502x(H, M0); (typeof _collo3070 === 'function' ? _collo3070 : _collo1740)(H); M.pos502 = { [l]: P || _pos502x(H, M0) }; const v = TESTE470.geo[l]; TESTE470.geo[l] = H; try { return _chioma470(H, M, null); } finally { TESTE470.geo[l] = v; } }, prima = fai(intera(), true), dopo = fai(intera(), false), P = prima.attributes.position, D = dopo.attributes.position, Q = G.attributes.position;
    let diff = 0; for (let i = 0; i < Q.count; i++) if (Q.getY(i) < 1.5) diff = Math.max(diff, Math.hypot(P.getX(i) - D.getX(i), P.getY(i) - D.getY(i), P.getZ(i) - D.getZ(i)));
    const I = prima.index.array, E = new Map(); for (let t = 0; t < I.length; t += 3) for (let e = 0; e < 3; e++) { const a = I[t + e], c = I[t + (e + 1) % 3], x = k(P, a), y = k(P, c); if (x === y) continue; const z = x < y ? x + '|' + y : y + '|' + x, w = E.get(z); if (w) w.n++; else E.set(z, { n: 1, a, c }); }
    let bordo = 9, nb = 0; for (const { n, a, c } of E.values()) if (n === 1) for (const i of [a, c]) { const X = P.getX(i), Y = P.getY(i), Z = P.getZ(i); if (Math.abs(X) < 0.05 && Z > -0.01 && Y < 1.5 && Y > 1.3) { nb++; bordo = Math.min(bordo, sc(X, Y, Z)); } }
    const V = new Map(), W = G.attributes.skinWeight, J = G.attributes.skinIndex, u = W.array.BYTES_PER_ELEMENT === 4 ? 1 : W.array.BYTES_PER_ELEMENT === 2 ? 65535 : 255, B = i => { const o = {}; for (const c of ['X', 'Y', 'Z', 'W']) { const w = W['get' + c](i) / u; if (w) o[J['get' + c](i)] = (o[J['get' + c](i)] || 0) + w; } return o; };
    let aperti = 0, doppi = 0; const S = new Set(I), rq = { getX: i => __R[l].pos[i * 3], getY: i => __R[l].pos[i * 3 + 1], getZ: i => __R[l].pos[i * 3 + 2] }; for (const i of S) { const c = k(rq, i), j = V.get(c); if (j === undefined) { V.set(c, i); continue; } if (sc(rq.getX(i), rq.getY(i), rq.getZ(i)) > 0.02) continue; doppi++; const a = B(i), q = B(j); let d = 0; for (const n of new Set([...Object.keys(a), ...Object.keys(q)])) d = Math.max(d, Math.abs((a[n] || 0) - (q[n] || 0))); if (d > 0.0005) aperti++; }
    out.lod[l] = { intatta: __R[l].intatta, bordoMm: +(bordo * 1000).toFixed(1), punti: nb, diffMm: +(diff * 1000).toFixed(2), doppi, aperti }; }
  return out; }) : null;
if (process.env.CPM_FOTO) await p.screenshot({ path: process.env.CPM_FOTO + (ROSSO ? '-rosso' : '-verde') + '.png' });
await b.close(); srv.close();
if (!R) { console.log('❌ gola-3070: non giudicato, i volti non sono arrivati'); process.exit(1); }
const L = Object.entries(R.lod); console.log('volti', R.volti.join(',')); for (const [l, r] of L) console.log(`${l}: bordo ${r.bordoMm} mm dentro la maglia (${r.punti} punti) · prima/dopo ${r.diffMm} mm · cuciture aperte ${r.aperti}/${r.doppi}${r.intatta ? '' : ' · NON GIUDICATO: collo gia\' tagliato'}`);
const g = L.every(([, r]) => r.intatta && r.punti > 0 && r.doppi > 10), A = L.every(([, r]) => r.bordoMm >= 40), B = L.every(([, r]) => r.diffMm <= 0.1), C = L.every(([, r]) => r.aperti === 0);
if (errori.length) console.log('errori', errori);
const ok = g && (ROSSO ? !A && !B && !C : A && B && C && !errori.length); console.log(JSON.stringify({ A, B, C })); console.log(ok ? `✅ gola-3070 ${ROSSO ? 'ROSSO come atteso' : 'VERDE'}` : `❌ gola-3070 ${ROSSO ? 'il braccio rosso non boccia' : 'ROSSO'}`); process.exit(ok ? 0 : 1);
