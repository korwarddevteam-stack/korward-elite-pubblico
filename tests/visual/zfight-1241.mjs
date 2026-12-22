#!/usr/bin/env node
/* [giro 1241 · PO-1468, Antonio 22/12 «nell'infermeria ci sono degli oggetti che lampeggiano sul muro … Mi raccomando a tutte le scene 3D»]
   SONDA (e guardiano con CPM_GIUDICA=1): FACCE QUASI COMPLANARI CHE SI CONTENDONO LA PROFONDITA' (z-fighting = lampeggio quando la camera si muove).
   Monta ogni scena sul banco (412x915), aspetta CPM_WAIT ms, poi per ogni mesh fermo (non skinnato, visibile, materiale con depthTest e senza
   polygonOffset) raccoglie i piani delle sue facce nel mondo; due mesh diversi con facce rivolte dallo stesso lato, distanti meno di GAP_MAX lungo la
   normale (e meno di 3 passi di una profondita' a 16 bit a quella distanza) e sovrapposte per piu' di 4 cm² sono una coppia a rischio. Un mesh che si sposta in 0,7 s (oggetti in mano) non si giudica: il rimedio vale per le superfici ferme. Sul telefono la profondita' ha meno bit che sul banco: a 4-6 m una
   distanza di pochi millimetri non basta e la faccia dietro «buca» quella davanti a ogni passo della carrellata.
   Uso: node zfight-1241.mjs [scena1,scena2]  · CPM_FLAGS='{"__CPM_NO_G1241":1}' · CPM_GIUDICA=1 esce 1 se trova coppie. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const GAP_MAX = +(process.env.CPM_GAP || 0.012), WAIT = +(process.env.CPM_WAIT || 9000);
const scelte = process.argv[2] ? process.argv[2].split(',') : Object.keys(SCENE);
const srv = await startServer(); const b = await launchBrowser(); const tutto = {}; let coppie = 0;
for (const nome of scelte) { const [comp, props, alto] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
  if (process.env.CPM_FLAGS) await page.addInitScript(f => Object.assign(window, f), JSON.parse(process.env.CPM_FLAGS));
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([c, p, h]) => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const R = r.render.bind(r); r.render = (s, cm) => { if (s && s.isScene) { window.__ZS = s; window.__ZC = cm; } return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = `position:fixed;left:0;top:0;width:412px;height:${h}px;overflow:hidden;background:#000`; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(eval(c), p)); }, [comp, props, alto]);
  await page.waitForFunction(() => !!window.__ZS, null, { timeout: 90000 }).catch(() => {}); await sleep(WAIT); await page.evaluate(() => { const M = window.__ZM = new Map(); if (window.__ZS) { window.__ZS.updateMatrixWorld(true); window.__ZS.traverse(o => { if (o.isMesh) M.set(o.uuid, o.matrixWorld.elements.map(v => v.toFixed(4)).join()); }); } }); await sleep(700);/* chi si muove in 0,7 s (una penna in mano) non e' una superficie ferma: non si giudica */
  const r = await page.evaluate(GAP => { const T = THREE, S = window.__ZS, C = window.__ZC; if (!S) return { errore: 'scena non disegnata' }; S.updateMatrixWorld(true);
    const P = [], a = new T.Vector3(), b2 = new T.Vector3(), c = new T.Vector3(), n = new T.Vector3(), e1 = new T.Vector3(), e2 = new T.Vector3();
    const nomeDi = o => { const s = []; let x = o; for (let i = 0; i < 3 && x; i++, x = x.parent) s.push((x.name || x.type) + (x.geometry ? ':' + x.geometry.type.replace('Geometry', '') + (x.geometry.parameters ? '(' + Object.values(x.geometry.parameters).slice(0, 3).map(v => typeof v === 'number' ? +v.toFixed(2) : '').join(',') + ')' : '') + (x.material && x.material.color ? '#' + x.material.color.getHexString() + (x.geometry.attributes.position ? '/' + x.geometry.attributes.position.count + 'v' : '') : '') : '')); return s.join('<'); };
    let vis = o => { for (let x = o; x; x = x.parent) if (!x.visible) return false; return true; };
    let mossi = 0; S.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || !vis(o)) return; if (window.__ZM && window.__ZM.get(o.uuid) !== o.matrixWorld.elements.map(v => v.toFixed(4)).join()) { mossi++; return; } const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!m || m.depthTest === false || m.depthWrite === false || m.polygonOffset || (m.transparent && m.opacity < 0.05)) return;
      const g = o.geometry; if (!g || !g.attributes || !g.attributes.position) return; const pos = g.attributes.position, idx = g.index; const nt = idx ? idx.count / 3 : pos.count / 3; if (nt > 4000) return;
      const pl = new Map(); const mw = o.matrixWorld;
      for (let t = 0; t < nt; t++) { const i0 = idx ? idx.getX(3 * t) : 3 * t, i1 = idx ? idx.getX(3 * t + 1) : 3 * t + 1, i2 = idx ? idx.getX(3 * t + 2) : 3 * t + 2;
        a.fromBufferAttribute(pos, i0).applyMatrix4(mw); b2.fromBufferAttribute(pos, i1).applyMatrix4(mw); c.fromBufferAttribute(pos, i2).applyMatrix4(mw);
        e1.subVectors(b2, a); e2.subVectors(c, a); n.crossVectors(e1, e2); const ar = n.length() / 2; if (ar < 1e-5) continue; n.normalize();
        const k = [Math.round(n.x * 50), Math.round(n.y * 50), Math.round(n.z * 50), Math.round(n.dot(a) * 1000)].join(',');
        let q = pl.get(k); if (!q) { q = { n: n.clone(), d: n.dot(a), pts: [] }; pl.set(k, q); } q.pts.push(a.clone(), b2.clone(), c.clone()); }
      for (const q of pl.values()) { const u = Math.abs(q.n.y) < 0.9 ? new T.Vector3(0, 1, 0).cross(q.n).normalize() : new T.Vector3(1, 0, 0).cross(q.n).normalize(); const v = new T.Vector3().crossVectors(q.n, u);
        const cen = q.pts.reduce((s, p) => s.add(p), new T.Vector3()).multiplyScalar(1 / q.pts.length);
        let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const p of q.pts) { const x = p.dot(u), y = p.dot(v); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        if (C && m.side !== T.DoubleSide && q.n.dot(C.getWorldPosition(new T.Vector3()).sub(cen)) <= 0) continue;/* faccia di spalle alla camera: scartata dal disegno */
        P.push({ o, nome: nomeDi(o), n: q.n, d: q.d, u, v, r: [x0, x1, y0, y1], cen, look: (m.color ? m.color.getHexString() : '') + '|' + (m.map ? m.map.uuid : '') + '|' + (m.emissive ? m.emissive.getHexString() : '') }); } });
    const out = [];
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) { const A = P[i], B = P[j]; if (A.o === B.o || A.look === B.look) continue;/* stesso aspetto: il lampeggio non si vede */ if (A.n.dot(B.n) < 0.9998) continue;/* entro ~1°: due facce piu' inclinate fra loro si toccano su una riga, non si contendono un'area (le faccette di due gusci curvi a 9 mm) */ const gap = Math.abs(A.d - B.d); if (gap > GAP) continue;
      const bx = [], by = []; for (const p of [[B.r[0], B.r[2]], [B.r[1], B.r[3]]]) {} /* rettangolo di B nella base di A: i 4 angoli */
      const cor = []; for (const x of [B.r[0], B.r[1]]) for (const y of [B.r[2], B.r[3]]) { const w = B.u.clone().multiplyScalar(x).add(B.v.clone().multiplyScalar(y)); cor.push([w.dot(A.u), w.dot(A.v)]); }
      const X0 = Math.max(A.r[0], Math.min(...cor.map(p => p[0]))), X1 = Math.min(A.r[1], Math.max(...cor.map(p => p[0]))), Y0 = Math.max(A.r[2], Math.min(...cor.map(p => p[1]))), Y1 = Math.min(A.r[3], Math.max(...cor.map(p => p[1])));
      const ov = (X1 - X0) * (Y1 - Y0); if (!(X1 > X0 && Y1 > Y0) || ov < 0.0004) continue;
      const dist = C ? A.cen.distanceTo(C.getWorldPosition(new T.Vector3())) : 0;
      const res16 = dist * dist / ((C && C.near || 0.1) * 65536);/* passo della profondita' a 16 bit a quella distanza */ if (gap > Math.max(0.0005, 3 * res16)) continue;
      out.push({ gap: +(gap * 1000).toFixed(1), ov: +(ov * 1e4).toFixed(0), dist: +dist.toFixed(1), a: A.nome, b: B.nome, dove: A.cen.toArray().map(x => +x.toFixed(2)) }); }
    out.sort((x, y) => x.gap - y.gap); return { facce: P.length, mossi, coppie: out, near: C && C.near, z1241: window.__CPM_Z1241 || null }; }, GAP_MAX);
  tutto[nome] = { ...r, errori: pe }; coppie += (r.coppie || []).length;
  console.log(`${nome}: ${r.errore || ''} facce ${r.facce} (in moto ${r.mossi}) coppie ${(r.coppie || []).length} · rimedio ${JSON.stringify(r.z1241 ? Object.values(r.z1241)[0] : null)}` + (r.coppie || []).slice(0, 12).map(x => `\n   ${x.gap} mm · ${x.ov} cm² · a ${x.dist} m · ${x.a}  ×  ${x.b}  @${x.dove}`).join(''));
  await ctx.close(); }
fs.mkdirSync(new URL('./out/zfight-1241/', import.meta.url), { recursive: true }); fs.writeFileSync(new URL('./out/zfight-1241/esito.json', import.meta.url), JSON.stringify(tutto, null, 1));
await b.close(); srv.close();
if (process.env.CPM_GIUDICA) { console.log(coppie ? `ROSSO: ${coppie} coppie di facce che lampeggiano` : 'VERDE: nessuna coppia'); process.exit(coppie ? 1 : 0); }
