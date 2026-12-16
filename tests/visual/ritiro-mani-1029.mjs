#!/usr/bin/env node
/* [giro 1029 · PO-1219] SONDA (non guardiano): il ritiro, che montato da solo sul banco esce nero (censimento, mani-1029, fluidita-1029),
   aperto dal percorso vero (apriRitiro del giro 489, corpi accesi, 412x838). Per ~12 s, a ogni requestAnimationFrame, sui corpi del
   racconto (__CPM_R481_DBG.uomini): piega massima delle falangi (oltre 115° = dito nel palmo), punte delle dita fuse (< 0,12 del palmo),
   e scatti delle ossa grandi (> 25° fra due fotogrammi e oltre 900°/s di parete). Due foto in out/ritiro-1029/ (CPM_ROSSO_RIT=1: alberi di prima, __CPM_NO_G1029R, foto rosso-*). */
import fs from 'node:fs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta } from './misura-489.mjs';
const OUT = new URL('./out/ritiro-1029/', import.meta.url).pathname + (process.env.CPM_ROSSO_RIT ? 'rosso-' : ''); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const b = await launchBrowser();
const { ctx, page, err, ok } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: 'day', ...(process.env.CPM_ROSSO_RIT ? { __CPM_NO_G1029R: 1 } : {}) }, { viewport: { width: 412, height: 838 } });
const s = await attendiPronta(page); console.log('ritiro aperto', ok, 'pronta', !!(s && s.pronta));
await sleep(2500); await page.screenshot({ path: OUT + 'ritiro-a.jpg', type: 'jpeg', quality: 80 });
await page.evaluate(() => new Promise(res => {
  const S = window.__RIT1029 = { fot: 0, corpi: 0, giunti: 0, maxPiega: 0, pieghe: 0, coppie: 0, minFuse: 9, fuse: 0, misure: 0, scatti: 0, peggio: [] };
  const V = () => new THREE.Vector3(); const a = V(), c = V(), h = V(), m = V(); const prev = new Map(); let t0 = performance.now(); const fine = t0 + 12000;
  const RE = /^(pelvis|spine_0[1-3]|neck_01|head|clavicle_[lr]|upperarm_[lr]|lowerarm_[lr]|hand_[lr]|thigh_[lr]|calf_[lr]|foot_[lr])$/;
  const ang = (p, q, r) => { a.subVectors(q, p).normalize(); c.subVectors(r, q).normalize(); return Math.acos(Math.max(-1, Math.min(1, a.dot(c)))) * 57.3; };
  const giro = () => { const now = performance.now(); const dt = Math.max(0.001, (now - t0) / 1000); t0 = now; S.fot++;
    const D = window.__CPM_R481_DBG; const visti = new Set();
    (D && D.uomini || []).forEach(u => { const av = u.av; if (!av) return; av.updateMatrixWorld(true); let sk = null; av.traverse(o => { if (!sk && o.isSkinnedMesh && o.skeleton) sk = o.skeleton; }); if (!sk || visti.has(sk)) return; visti.add(sk);
      const B = {}; for (const bn of sk.bones) B[bn.name] = bn;
      for (const bn of sk.bones) { if (!RE.test(bn.name)) continue; const q = bn.quaternion, pv = prev.get(bn.uuid);
        if (pv && pv.f === S.fot - 1) { const deg = 2 * Math.acos(Math.min(1, Math.abs(pv.x * q.x + pv.y * q.y + pv.z * q.z + pv.w * q.w))) * 57.3; S.misure++; if (deg > 25 && deg / dt > 900) { S.scatti++; if (S.peggio.length < 8) S.peggio.push({ osso: bn.name, deg: +deg.toFixed(1), dt: +dt.toFixed(3) }); } }
        prev.set(bn.uuid, { x: q.x, y: q.y, z: q.z, w: q.w, f: S.fot }); }
      for (const l of ['l', 'r']) { const H = B['hand_' + l], M1 = B['middle_01_' + l]; if (!H || !M1) continue; H.getWorldPosition(h); M1.getWorldPosition(m); const palmo = h.distanceTo(m) || 1; S.corpi++; const tips = {};
        for (const f of ['thumb', 'index', 'middle', 'ring', 'pinky']) { const b1 = B[f + '_01_' + l], b2 = B[f + '_02_' + l], b3 = B[f + '_03_' + l]; if (!b1 || !b2 || !b3) continue; const p1 = V(), p2 = V(), p3 = V(); b1.getWorldPosition(p1); b2.getWorldPosition(p2); b3.getWorldPosition(p3); tips[f] = p3;
          for (const g of (f === 'thumb' ? [ang(p1, p2, p3)] : [ang(h, p1, p2), ang(p1, p2, p3)])) { S.giunti++; if (g > S.maxPiega) S.maxPiega = +g.toFixed(1); if (g > 115) S.pieghe++; } }
        for (const [x, y] of [['index', 'middle'], ['middle', 'ring'], ['ring', 'pinky']]) if (tips[x] && tips[y]) { S.coppie++; const r = tips[x].distanceTo(tips[y]) / palmo; if (r < S.minFuse) S.minFuse = +r.toFixed(3); if (r < 0.12) S.fuse++; } } });
    if (now < fine) requestAnimationFrame(giro); else res(); };
  requestAnimationFrame(giro); }));
await page.screenshot({ path: OUT + 'ritiro-b.jpg', type: 'jpeg', quality: 80 });
const R = await page.evaluate(() => window.__RIT1029); R.pe = err;
console.log(JSON.stringify(R)); fs.writeFileSync(OUT + 'ritiro.json', JSON.stringify(R, null, 1));
await ctx.close(); await b.close(); srv.close();
