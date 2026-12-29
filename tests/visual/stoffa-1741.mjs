#!/usr/bin/env node
/* [giro 1741 · PO-1968 «migliora tutti i dettagli 3D»] GUARDIANO — LA STOFFA HA LE PIEGHE.
   Premiazione e highlight gi30, corpi accesi, telefono 384x758: ogni corpo da vicino, con la trama della maglia e dei pantaloncini sostituita da un
   grigio unito (resta solo la luce). Contrasto locale = scarto medio di un pixel dalla media dei suoi vicini a 7 px, in % della luce media.
   Verde: mediana dei corpi >= VERDE su maglia e pantaloncini. Rosso FL=__CPM_NO_G1741: <= ROSSO. Meno di 6 corpi = non giudicato. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const VERDE = 1.5, ROSSO = 1.5; /* giro 1741, 13 corpi: verde 2,65% e 2,54% · rosso 0,87% e 0,84%. [giro 1790] rimisurato coi corpi del 1749: verde 2,81% e 1,84% · rosso 1,18-1,26% e 0,81%: una linea sola in mezzo ai due bracci */
/* [giro 1843] lo stemma sul petto (giro 1838) contava come pieghe e il rosso non riproduceva piu' (2,35-2,44%): qui si misura solo la luce sulla stoffa, quindi e' spento nei due bracci; soglie uguali */
const FLAG = (process.env.FL || '').split(',').filter(Boolean).concat('__CPM_NO_G1838'), ATTESO_ROSSO = FLAG.includes('__CPM_NO_G1741');
const srv = await startServer(), b = await launchBrowser();
async function scena(SC) {
  const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = 'day'; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; window.__CPM_NO_G1742 = 1; /* [giro 1790] dal 1742 righe e numeri li disegna lo shader: togliere la trama non li toglieva piu' e il contrasto (18%) era quello delle righe, non delle pieghe */ }, FLAG);
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Stoffa Prova' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara });
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(600);
  if (SC === 'coppa') await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ kind: 'cup', name: 'COPPA NAZIONALE' })); else await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), 30);
  await page.waitForFunction(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); const n = A ? A.filter(a => a && a.root && a.root.visible).length : 0, z = window.__z3229 = window.__z3229 || { n: -1, t: 0 }, ora = performance.now(); if (n !== z.n) { z.n = n; z.t = ora; } return !!window.__RR && (n >= 15 || (n >= 4 && ora - z.t > 6000))/* [giro 3229] oggi in questa scena se ne vedono 7-8: basta che il numero sia fermo da 6 s, prima si aspettava il tetto di 150 s */; }, null, { timeout: 150000 }).catch(() => {});
  await sleep(6000);
  const r = await page.evaluate(() => {
    const T = THREE, rr = window.__RR, sc = window.__SC, W = rr.domElement.width, H = rr.domElement.height; window.__CPM_FROZEN = true;
    const vis = x => { for (let y = x; y; y = y.parent) if (!y.visible) return false; return true; }, out = [];
    const bianca = new T.DataTexture(new Uint8Array([210, 210, 210, 255]), 1, 1, T.RGBAFormat); bianca.encoding = T.sRGBEncoding; bianca.needsUpdate = true;
    const leggi = cam => { rr.render(sc, cam); const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(rr.domElement, 0, 0); return g.getImageData(0, 0, W, H).data; };
    const piatto = c => new T.MeshBasicMaterial({ color: c, skinning: true, side: T.DoubleSide, fog: false }), M1 = piatto(0x00ff00), M2 = piatto(0xff0000), M0 = piatto(0x000000);
    const te = rr.outputEncoding, tm = rr.toneMapping, fogo = sc.fog;
    for (const a of window.__CPM_AV1029()) { if (!a || !a.root || !a.proc || a._isRef || !vis(a.root) || out.length >= 8) continue;
      const ms = []; a.root.traverse(m => { if (m.isMesh && vis(m) && m.material && !Array.isArray(m.material)) ms.push([m, m.material]); });
      const st = ms.filter(([, mt]) => /^Hyper(Shirt|Shorts)$/.test(mt.name) && mt.map); if (st.length < 2) continue;
      const p = a.root.getWorldPosition(new T.Vector3()), fw = new T.Vector3(0, 0, 1).applyQuaternion(a.root.getWorldQuaternion(new T.Quaternion())); fw.y = 0; fw.normalize();
      const cam = new T.PerspectiveCamera(40, W / H, .05, 60); cam.position.copy(p).addScaledVector(fw.applyAxisAngle(new T.Vector3(0, 1, 0), .35), 1.7); cam.position.y += 1.15; cam.lookAt(p.x, p.y + 1, p.z); cam.updateMatrixWorld();
      /* la maschera (maglia rossa/verde piatta), poi la stoffa vera con la trama tolta (grigio unito): quello che resta e' solo luce */
      rr.outputEncoding = T.LinearEncoding; rr.toneMapping = T.NoToneMapping; ms.forEach(([m, mt]) => { m.material = mt.name === 'HyperShirt' ? M1 : mt.name === 'HyperShorts' ? M2 : M0; }); const K = leggi(cam); ms.forEach(([m, mt]) => { m.material = mt; }); rr.outputEncoding = te; rr.toneMapping = tm;
      const mappe = st.map(([, mt]) => mt.map); st.forEach(([, mt]) => { mt.map = bianca; }); const L = leggi(cam); st.forEach(([, mt], i) => { mt.map = mappe[i]; });
      const cl = o => K[o] < 60 && K[o + 1] > 200 && K[o + 2] < 60 ? 1 : K[o] > 200 && K[o + 1] < 60 && K[o + 2] < 60 ? 2 : 0, lu = o => .3 * L[o] + .59 * L[o + 1] + .11 * L[o + 2];
      const ris = {}; for (const t of [1, 2]) { let s = 0, n = 0, m = 0; const R = 7; for (let y = R; y < H - R; y += 2) for (let x = R; x < W - R; x += 2) { const o = 4 * (y * W + x); if (cl(o) !== t) continue; const q = [o - 4 * R, o + 4 * R, o - 4 * R * W, o + 4 * R * W]; if (q.some(k => cl(k) !== t)) continue; const c = lu(o); m += c; s += Math.abs(c - (lu(q[0]) + lu(q[1])) / 2) + Math.abs(c - (lu(q[2]) + lu(q[3])) / 2); n++; } ris[t] = n > 300 ? 100 * s / m : null; }
      if (ris[1] != null && ris[2] != null) out.push({ num: a.proc._num, eroe: !!a._isHero, maglia: ris[1], calz: ris[2] }); }
    return out; });
  await page.close(); return r.map(x => ({ ...x, SC }));
}
let res; try { res = (await Promise.all(['coppa', 'gi30'].map(scena))).flat(); } finally { await b.close(); srv.close(); }
for (const r of res) console.log(`${r.SC} ${r.eroe ? 'eroe' : 'corpo'} ${r.num}: pieghe maglia ${r.maglia.toFixed(2)}% · pantaloncini ${r.calz.toFixed(2)}%`);
const med = k => { const v = res.map(r => r[k]).sort((a, b) => a - b); return v[v.length >> 1] || 0; }, mm = med('maglia'), mc = med('calz');
console.log(`corpi ${res.length} · mediana maglia ${mm.toFixed(2)}% · pantaloncini ${mc.toFixed(2)}%`);
if (res.length < 6) { console.log('❌ NON GIUDICATO: meno di 6 corpi guardati'); process.exit(1); }
const ok = ATTESO_ROSSO ? mm <= ROSSO && mc <= ROSSO : mm >= VERDE && mc >= VERDE;
console.log(ATTESO_ROSSO ? (ok ? '✅ ROSSO come atteso: senza il 1741 la stoffa e\' liscia' : '❌ il rosso non riproduce') : (ok ? '✅ PASS stoffa-1741' : '❌ FAIL stoffa-1741')); process.exit(ok ? 0 : 1);
