#!/usr/bin/env node
/* [giro 1580 · PO-1807] SONDA: CENSIMENTO DEI LIMITI UMANI DELLE BRACCIA nelle scene 3D fuori partita. Ogni scena montata da sola
   (zfight-scene-1241.mjs), 412 x 915, corpi accesi, CPM_SEC secondi (12). A ogni disegno, per ogni corpo visibile e per lato:
   gomito = rotazione locale dell'avambraccio rispetto alla posa di legame (bind), divisa in torsione attorno all'osso e piega;
   la cerniera di ogni scheletro e' la direzione dominante della piega (stimata su tutti i fotogrammi con piega > 25 gradi);
   polso = angolo totale della mano rispetto al legame; spalla = braccio dietro al busto; mano e gomito dentro il busto; scatti.
   Uso: node braccia-cens-1580.mjs [scena,scena]   CPM_BLOCCA=cgtrader-review per i corpi di riserva   CPM_FLAG=__X,__Y interruttori.
   Scrive out/braccia-1580/<scena>.json. Strumento di misura, non guardiano. */
import { startServer, launchBrowser, installCdnRoutes, apriPartita780, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
import fs from 'node:fs';
const SEC = +(process.env.CPM_SEC || 12), BLOCCA = process.env.CPM_BLOCCA || '', FLAG = (process.env.CPM_FLAG || '').split(',').filter(Boolean);
const NOMI = (process.argv[2] || Object.keys(SCENE).join(',')).split(',');
fs.mkdirSync('out/braccia-1580', { recursive: true });
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
function aggancio1580() { const go = () => { if (!window.THREE || !THREE.WebGLRenderer || THREE.WebGLRenderer.__b80) return !!(window.THREE && THREE.WebGLRenderer && THREE.WebGLRenderer.__b80);
    const S = window.__B80 = { on: !window.__B80_OFF, fot: 0, righe: [], corpi: {}, t0: performance.now() };
    const SIDE = { L: /^(upperarm_l|LeftArm|mixamorig:?LeftArm|Bip01 L UpperArm)$/i, R: /^(upperarm_r|RightArm|mixamorig:?RightArm|Bip01 R UpperArm)$/i };
    const kids = (bn, re) => bn.children.find(c => c.isBone && re.test(c.name)) || bn.children.find(c => c.isBone && !/twist/i.test(c.name)) || null;
    const V = THREE.Vector3, Q = THREE.Quaternion, M = THREE.Matrix4;
    const prep = (sk) => { if (sk._b80) return sk._b80; const bi = new Map(); sk.bones.forEach((bn, i) => bi.set(bn, i));
      const bw = i => new M().copy(sk.boneInverses[i]).invert();
      const bindLocal = (bn) => { const i = bi.get(bn); const W = bw(i); const p = bn.parent && bi.has(bn.parent) ? bw(bi.get(bn.parent)) : null;
        const L = p ? p.invert().multiply(W) : W; const pos = new V(), q = new Q(), s = new V(); L.decompose(pos, q, s); return q.normalize(); };
      const lati = {}; for (const s of ['L', 'R']) { const u = sk.bones.find(x => SIDE[s].test(x.name)); if (!u) continue; const f = kids(u, /(lowerarm|forearm)/i); if (!f) continue; const h = kids(f, /hand/i); if (!h) continue;
        const mid = h.children.find(c => c.isBone && /middle_?0?1|middle1|Middle1/i.test(c.name)) || h.children.find(c => c.isBone); const cl = u.parent && u.parent.isBone && /clav|shoulder/i.test(u.parent.name) ? u.parent : null;
        lati[s] = { u, f, h, cl, qf: bindLocal(f), qh: bindLocal(h), qc: cl ? bindLocal(cl) : null, asse: h.position.clone().normalize(), asseH: mid ? mid.position.clone().normalize() : null }; }
      const by = re => sk.bones.find(x => re.test(x.name));
      return sk._b80 = { lati, pelvis: by(/^(pelvis|hips|mixamorig:?hips|Bip01 Pelvis)$/i), neck: by(/^(neck_01|neck|mixamorig:?neck|Bip01 Neck)$/i), head: by(/^(head|mixamorig:?head|Bip01 Head)$/i), foot: by(/^(foot_l|LeftFoot|mixamorig:?LeftFoot)$/i), ball: by(/^(ball_l|LeftToeBase|mixamorig:?LeftToeBase)$/i), id: Object.keys(S.corpi).length }; };
    const a = new V(), c = new V(), e = new V(), w = new V(), pl = new V(), nk = new V(), hd = new V(), fa = new V(), rgt = new V(), up = new V(), fw = new V(), t1 = new V(), t2 = new V(), dq = new Q(), qq = new Q();
    const segDist = (p, A, B) => { t1.subVectors(B, A); const L2 = t1.lengthSq(); let k = L2 ? t2.subVectors(p, A).dot(t1) / L2 : 0; const kk = k; k = Math.max(0, Math.min(1, k)); return [t2.copy(A).addScaledVector(t1, k).distanceTo(p), kk]; };
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, cm) => { try { if (s && s.isScene && S.on && S.righe.length < 80000) { S.fot++; const t = (performance.now() - S.t0) / 1000; const ph = window.__CPM_PHASE ? window.__CPM_PHASE() : ''; const vis = new Set();
      const TOR = [], BR = []; s.traverse(o => { if (!o.isSkinnedMesh || !o.skeleton || vis.has(o.skeleton)) return; for (let p = o; p; p = p.parent) if (!p.visible) return; vis.add(o.skeleton);
        const P = prep(o.skeleton); if (!P.pelvis || !P.neck || !P.lati.L || !P.lati.R) return; const id = P.id; S.corpi[id] = S.corpi[id] || { nome: (o.skeleton.bones[0].parent && o.skeleton.bones[0].parent.name) || o.name, mesh: o.name };
        P.pelvis.getWorldPosition(pl); P.neck.getWorldPosition(nk); if (P.head) P.head.getWorldPosition(hd); else hd.copy(nk);
        P.lati.R.u.getWorldPosition(rgt); P.lati.L.u.getWorldPosition(t1); rgt.sub(t1); const sw = rgt.length(); up.subVectors(nk, pl); const H = up.length() + 1e-6; fw.crossVectors(up, rgt).normalize(); TOR.push([id, pl.clone(), nk.clone(), sw]); if (P.foot && P.ball) { P.foot.getWorldPosition(t1); P.ball.getWorldPosition(t2); t2.sub(t1); t2.y = 0; S.fwt = (S.fwt || 0) + 1; if (t2.dot(fw) < 0) S.fwneg = (S.fwneg || 0) + 1; }
        for (const s of ['L', 'R']) { const X = P.lati[s]; X.u.getWorldPosition(a); X.f.getWorldPosition(e); X.h.getWorldPosition(w);
          qq.copy(X.f.quaternion).normalize(); dq.copy(X.qf).conjugate().multiply(qq); if (dq.w < 0) { dq.x = -dq.x; dq.y = -dq.y; dq.z = -dq.z; dq.w = -dq.w; }
          const ax = X.asse; const pr = dq.x * ax.x + dq.y * ax.y + dq.z * ax.z; let tw = 2 * Math.atan2(pr, dq.w) * 57.3; if (tw > 180) tw -= 360; if (tw < -180) tw += 360;
          const tq = new Q(ax.x * pr, ax.y * pr, ax.z * pr, dq.w).normalize(); const sq = dq.clone().multiply(tq.conjugate()); const sa = 2 * Math.acos(Math.min(1, Math.abs(sq.w))) * 57.3; const sn = Math.hypot(sq.x, sq.y, sq.z) || 1; const sg = sq.w < 0 ? -1 : 1;
          qq.copy(X.h.quaternion).normalize(); const dh = X.qh.clone().conjugate().multiply(qq); const wa = 2 * Math.acos(Math.min(1, Math.abs(dh.w))) * 57.3;
          c.subVectors(e, a).normalize(); fa.subVectors(w, e).normalize(); const fl = Math.acos(Math.max(-1, Math.min(1, c.dot(fa)))) * 57.3;
          const dietro = -c.dot(fw); const [dw, kw] = segDist(w, pl, nk); const [de, ke] = segDist(e, pl, nk);
          const ex = (() => { let ht = 0, hs = 0, ca = 0; if (X.asseH) { const dh2 = X.qh.clone().conjugate().multiply(new Q().copy(X.h.quaternion).normalize()); if (dh2.w < 0) { dh2.x = -dh2.x; dh2.y = -dh2.y; dh2.z = -dh2.z; dh2.w = -dh2.w; } const A2 = X.asseH, p2 = dh2.x * A2.x + dh2.y * A2.y + dh2.z * A2.z; ht = 2 * Math.atan2(p2, dh2.w) * 57.3; const tq2 = new Q(A2.x * p2, A2.y * p2, A2.z * p2, dh2.w).normalize(); const sq2 = dh2.clone().multiply(tq2.conjugate()); hs = 2 * Math.acos(Math.min(1, Math.abs(sq2.w))) * 57.3; }
            if (X.cl && X.qc) { const dc = X.qc.clone().conjugate().multiply(new Q().copy(X.cl.quaternion).normalize()); ca = 2 * Math.acos(Math.min(1, Math.abs(dc.w))) * 57.3; } return [+ht.toFixed(1), +hs.toFixed(1), +ca.toFixed(1)]; })();
          BR.push([S.righe.length, id, e.clone(), e.clone().lerp(w, 0.5), w.clone(), ex]);
          S.righe.push([+t.toFixed(3), id, s, +tw.toFixed(1), +sa.toFixed(1), +(sg * sq.x / sn).toFixed(3), +(sg * sq.y / sn).toFixed(3), +(sg * sq.z / sn).toFixed(3), +wa.toFixed(1), +fl.toFixed(1), +dietro.toFixed(3), +(dw / sw).toFixed(3), +kw.toFixed(2), +(de / sw).toFixed(3), +ke.toFixed(2), +c.x.toFixed(3), +c.y.toFixed(3), +c.z.toFixed(3), +fa.x.toFixed(3), +fa.y.toFixed(3), +fa.z.toFixed(3), ...(() => { X.u.getWorldQuaternion(qq); qq.normalize().conjugate(); const hv = new V().crossVectors(c, fa); const hl = hv.length(); hv.normalize().applyQuaternion(qq); return [+hv.x.toFixed(3), +hv.y.toFixed(3), +hv.z.toFixed(3), +hl.toFixed(3), +fw.x.toFixed(3), +fw.y.toFixed(3), +fw.z.toFixed(3), +(rgt.x / sw).toFixed(3), +(rgt.y / sw).toFixed(3), +(rgt.z / sw).toFixed(3), ph]; })()]); } }); for (const x of BR) { let m = 9, k = -1; for (const T of TOR) { if (T[0] === x[1]) continue; for (let q = 2; q < 5; q++) { const [dd, kk] = segDist(x[q], T[1], T[2]); if (kk > 0 && kk < 1.05 && dd / T[3] < m) { m = dd / T[3]; k = q; } } } S.righe[x[0]].push(+m.toFixed(3), k, ...x[5]); if (m < 0.28 && (S.pen = S.pen || []).length < 400) { const T = TOR.find(T => T[0] !== x[1] && segDist(x[k], T[1], T[2])[0] / T[3] <= m + 1e-6), O = TOR.find(T => T[0] === x[1]); const A = v => v.toArray().map(y => +y.toFixed(3)); S.pen.push({ t: S.righe[x[0]][0], id: x[1], s: S.righe[x[0]][2], gom: A(x[2]), mez: A(x[3]), pol: A(x[4]), altro: T ? [T[0], A(T[1]), A(T[2]), +T[3].toFixed(3)] : null, io: O ? [A(O[1]), A(O[2])] : null }); } } } } catch (_e) { S.err = String(_e); } return R(s, cm); }; return r; };
    N.prototype = O.prototype; for (const k of Object.keys(O)) try { N[k] = O[k]; } catch (_e) {} N.__b80 = 1; THREE.WebGLRenderer = N; return true; }; let g = 0; const iv = setInterval(() => { if (go() || ++g > 6000) clearInterval(iv); }, 5); }
async function misura(nome) {
  const [comp, props, alto] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: alto || 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  if (BLOCCA) await page.route(new RegExp(BLOCCA), r => r.abort());
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(f => { window.__CPM_GLB = true; for (const k of f) window[k] = 1; }, FLAG); await page.addInitScript(aggancio1580);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const mont = await page.evaluate(([comp, props]) => { try {
    const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e && e.message || e); } }, [comp, props]);
  let r = { mont }; if (mont === true) { await sleep(SEC * 1000); r = await page.evaluate(() => window.__B80); } r.pe = pe; await ctx.close();
  fs.writeFileSync(`out/braccia-1580/${nome}${BLOCCA ? '-riserva' : ''}${FLAG.length ? '-' + FLAG.join('') : ''}.json`, JSON.stringify(r));
  console.log(`${nome}: disegni ${r.fot || 0} · corpi ${Object.keys(r.corpi || {}).length} · righe ${(r.righe || []).length}${r.err ? ' · ' + r.err : ''}${pe.length ? ' · errori ' + pe[0] : ''}`);
}
/* partita: fischio vero (__CPM_FINE868) con cerimonia e scambio di maglia · coppa: cerimonia di campionato forzata */
async function partita(nome) {
  const prepara = p => (BLOCCA ? p.route(new RegExp(BLOCCA), r => r.abort()) : Promise.resolve()).then(() => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_SI868 = 1; window.__CPM_FORZA868 = 1; window.__CPM_CER_HOLD = 1; localStorage.setItem('cpm-match-speed', '2'); window.__B80_OFF = 1; for (const k of f) window[k] = 1; }, FLAG)).then(() => p.addInitScript(aggancio1580));
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Maglia868' }, { viewport: { width: 412, height: 915 }, prepara });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
  await page.evaluate(() => { const S = window.__B80; if (S) { S.on = true; S.righe = []; S.t0 = performance.now(); } });
  if (nome === 'coppa') { await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ kind: 'league' })); await sleep(SEC * 1000); }
  else { await page.evaluate(() => window.__CPM_FINE868(2, 1)); const t0 = Date.now(); let tc = -1, vista = false;
    while (Date.now() - t0 < 200000) { const o = await page.evaluate(() => ({ ph: window.__CPM_PHASE(), f: !!document.querySelector('[data-cpm="maglia868"]') }));
      if (o.f) vista = true; if (o.ph === 'ceremony' && !o.f) { if (tc < 0) tc = Date.now(); if (Date.now() - tc > SEC * 1000) { await page.evaluate(() => { const x = [...document.querySelectorAll('button')].find(b => /salta|continua/i.test(b.textContent)); if (x) x.click(); }); tc = Date.now(); } }
      if (o.ph === 'ended' || (vista && !o.f)) break; await sleep(500); } }
  const r = await page.evaluate(() => window.__B80 || {}); r.pe = pe; await page.context().close();
  fs.writeFileSync(`out/braccia-1580/${nome}${BLOCCA ? '-riserva' : ''}${FLAG.length ? '-' + FLAG.join('') : ''}.json`, JSON.stringify(r));
  const fasi = {}; for (const x of r.righe || []) fasi[x[31]] = (fasi[x[31]] || 0) + 1;
  console.log(`${nome}${BLOCCA ? ' (riserva)' : ''}: disegni ${r.fot || 0} · corpi ${Object.keys(r.corpi || {}).length} · righe ${(r.righe || []).length} · fasi ${JSON.stringify(fasi)}${pe.length ? ' · errori ' + pe[0] : ''}`);
}
for (const n of NOMI) await (n === 'partita' || n === 'coppa' ? partita(n) : misura(n));
await b.close(); srv.close();
