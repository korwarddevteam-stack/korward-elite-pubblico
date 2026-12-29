#!/usr/bin/env node
/* [giro 1740 · PO-1967 «migliora tutti i dettagli 3D»] GUARDIANO — LA PELLE NON BUCA MAGLIA E PANTALONCINI.
   Sotto la stoffa c'era il corpo intero (petto, spalle, cosce): dove le due superfici si toccano, da vicino, uscivano toppe di pelle.
   Scene: premiazione e highlight gi30 (corpi accesi, telefono 384x758). Ogni corpo di movimento e portiere da davanti, di fianco e da dietro a
   1,7 m, disegnato da solo coi pezzi in tinta piatta: stoffa verde, il resto magenta. Un'isola magenta tutta circondata di stoffa e' una toppa SE
   sparisce avvicinando la stoffa di 3 cm alla camera (una mano davanti alla maglia resta: non e' una toppa).
   Conta anche ogni pezzo di pelle sopra le spalle staccato dalla testa (punte).
   Verde: toppe <= VERDE della stoffa in media. Rosso FL=__CPM_NO_G1740: >= ROSSO. Meno di 8 corpi = non giudicato. */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const VERDE = 0.0002, ROSSO = 0.002; /* misurati: verde 0,003% · rosso 0,354% (17 corpi) */
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ATTESO_ROSSO = FLAG.includes('__CPM_NO_G1740');
const srv = await startServer(), b = await launchBrowser();
async function scena(SC) {
  const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = 'day'; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; }, FLAG);
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Pelle Prova' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara });
  await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
  await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(600);
  if (SC === 'coppa') await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ kind: 'cup', name: 'COPPA NAZIONALE' })); else await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), 30);
  await page.waitForFunction(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); const n = A ? A.filter(a => a && a.root && a.root.visible).length : 0, z = window.__z3229 = window.__z3229 || { n: -1, t: 0 }, ora = performance.now(); if (n !== z.n) { z.n = n; z.t = ora; } return !!window.__RR && (n >= 15 || (n >= 4 && ora - z.t > 6000))/* [giro 3229] oggi in questa scena se ne vedono 7-8: basta che il numero sia fermo da 6 s, prima si aspettava il tetto di 150 s */; }, null, { timeout: 150000 }).catch(() => {});
  await sleep(6000);
  const giro = () => page.evaluate(() => {
    const T = THREE, rr = window.__RR, sc = window.__SC, W = rr.domElement.width, H = rr.domElement.height; window.__CPM_FROZEN = true;
    const vis = x => { for (let y = x; y; y = y.parent) if (!y.visible) return false; return true; }, out = [];
    const sposta = { value: 0 }, mk = (c, st) => { const m = new T.MeshBasicMaterial({ color: c, skinning: true, side: T.DoubleSide, fog: false }); if (st) m.onBeforeCompile = s => { s.uniforms.sp = sposta; s.vertexShader = 'uniform float sp;\n' + s.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nmvPosition.z+=sp;gl_Position=projectionMatrix*mvPosition;'); }; return m; };
    const stoffa = mk(0x00ff00, true), pelle = mk(0xff00ff, false), fondo = sc.background, te = rr.outputEncoding, tm = rr.toneMapping, fogo = sc.fog;
    const leggi = cam => { rr.render(sc, cam); const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(rr.domElement, 0, 0); return g.getImageData(0, 0, W, H).data; };
    sc.background = new T.Color(0x0000ff); sc.fog = null; rr.outputEncoding = T.LinearEncoding; rr.toneMapping = T.NoToneMapping;
    for (const a of window.__CPM_AV1029()) { if (!a || !a.root || !a.proc || a._isRef || !vis(a.root) || out.length >= 14) continue;
      const sw = []; let maglia = false; a.root.traverse(m => { if (!m.isMesh || !vis(m) || Array.isArray(m.material) || !m.material) return; const n = m.material.name || '', st = n === 'HyperShirt' || n === 'HyperShorts'; if (n === 'HyperShirt') maglia = true; sw.push([m, m.material, m.layers.mask]); m.material = st ? stoffa : pelle; m.layers.enable(7); });
      const p = a.root.getWorldPosition(new T.Vector3()), fw = new T.Vector3(0, 0, 1).applyQuaternion(a.root.getWorldQuaternion(new T.Quaternion())); fw.y = 0; fw.normalize(); let toppe = 0, area = 0;
      if (maglia) for (const ang of [0, 90, 180, 270]) { const f = fw.clone().applyAxisAngle(new T.Vector3(0, 1, 0), ang * Math.PI / 180), cam = new T.PerspectiveCamera(48, W / H, .05, 60); cam.position.copy(p).addScaledVector(f, 1.7); cam.position.y += 1.25; cam.lookAt(p.x, p.y + 1.05, p.z); cam.layers.set(7); cam.updateMatrixWorld();
        sposta.value = 0; const A = leggi(cam); sposta.value = .03; const B = leggi(cam); const t0 = toppe;
        const k = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) { const r = A[4 * i], g = A[4 * i + 1], bl = A[4 * i + 2]; k[i] = g > 200 && r < 60 ? 1 : r > 200 && g < 60 ? 2 : g > 60 || r > 60 ? 3 : 0; if (k[i] === 1) area++; }
        const alto = (1 - new T.Vector3(p.x, p.y + 1.38, p.z).project(cam).y) / 2 * H, lato = .22 / (1.7 * Math.tan(24 * Math.PI / 180)) * H / 2, su = []; const st = []; for (let i0 = 0; i0 < W * H; i0++) { if (k[i0] !== 2) continue; let n = 0, giu = 0, fuori = false, sy = 0, sx = 0, tocca = false; st.push(i0); k[i0] = 4; while (st.length) { const i = st.pop(), x = i % W, y = (i / W) | 0; n++; sy += y; sx += x; if (B[4 * i + 1] > 200 && B[4 * i] < 60) giu++; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) { fuori = true; continue; } const j = Y * W + X; if (k[j] === 1) tocca = true; if (k[j] === 0) fuori = true; else if (k[j] === 2) { k[j] = 4; st.push(j); } } } if (!fuori && giu >= n * .8) toppe += n; else if (tocca && sy / n < alto && Math.abs(sx / n - W / 2) < lato && ang % 180 === 0) su.push(n); }
        /* sopra le spalle c'e' solo la testa: ogni altro pezzo di pelle staccato e' una punta (22 cm dal collo: una mano alzata sta piu' in la'; un pezzo oltre l'1,5% della stoffa e' una mano davanti alla maglia, visto in foto al giro 1749) */ su.sort((x, y) => y - x).slice(1).forEach(n => { if (n < area * .015) toppe += n; }); if (toppe - t0 > 300) { sposta.value = 0; leggi(cam); (window.__FT = window.__FT || []).push([a.proc._num + '-' + ang + '-' + (toppe - t0) + '-' + su.length, rr.domElement.toDataURL('image/jpeg')]); } }
      sw.forEach(([m, mt, l]) => { m.material = mt; m.layers.mask = l; }); if (area) out.push({ num: a.proc._num, eroe: !!a._isHero, gk: !!a._isGk, q: toppe / area, px: toppe }); }
    sc.background = fondo; sc.fog = fogo; rr.outputEncoding = te; rr.toneMapping = tm; return out; });
  /* due istanti, per ogni corpo il minore: una mano che passa davanti alla maglia non e' una toppa (vista sull'eroe della premiazione, 0,2-0,3% in una corsa su due), la pelle che buca resta li' */
  const r = await giro(); await new Promise(k => setTimeout(k, 2500)); const r2 = await giro(); for (const x of r) { const y = r2.find(y => y.num === x.num && y.eroe === x.eroe && y.gk === x.gk); if (y && y.q < x.q) Object.assign(x, y); }
  if (process.env.FOTO) { const fs = await import('fs'); for (const [k, u] of await page.evaluate(() => window.__FT || [])) fs.writeFileSync(`${process.env.FOTO}-${SC}-${k}.jpg`, Buffer.from(u.split(',')[1], 'base64')); }
  await page.close(); return r.map(x => ({ ...x, SC }));
}
let res; try { res = (await Promise.all(['coppa', 'gi30'].map(scena))).flat(); } finally { await b.close(); srv.close(); }
for (const r of res) console.log(`${r.SC} ${r.eroe ? 'eroe' : r.gk ? 'portiere' : 'corpo'} ${r.num}: toppe ${(r.q * 100).toFixed(3)}% (${r.px} px)`);
const media = res.reduce((p, r) => p + r.q, 0) / (res.length || 1);
console.log(`corpi ${res.length} · media ${(media * 100).toFixed(3)}% · peggiore ${(Math.max(0, ...res.map(r => r.q)) * 100).toFixed(3)}%`);
if (res.length < 8) { console.log('❌ NON GIUDICATO: meno di 8 corpi guardati'); process.exit(1); }
const ok = ATTESO_ROSSO ? media >= ROSSO : media <= VERDE;
console.log(ATTESO_ROSSO ? (ok ? '✅ ROSSO come atteso: senza il 1740 la pelle buca la stoffa' : '❌ il rosso non riproduce') : (ok ? '✅ PASS pelle-1740' : '❌ FAIL pelle-1740')); process.exit(ok ? 0 : 1);
