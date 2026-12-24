#!/usr/bin/env node
/* [giro 1974 / PO-2201 «i loghi si leggono da lontano e non sfarfallano in movimento»] SONDA + GUARDIANO — LO SPONSOR SUL PETTO DA LONTANO.
   Partita vera, highlight forzato, corpi accesi, telefono 412x915. Per le maglie viste di fronte: camera a 8, 16 e 28 m (ottica 30 gradi, quella
   delle riprese larghe della regia), fatta scorrere di lato a passi di un decimo di pixel per 12 fotogrammi. Per ogni distanza:
     larghezza  del logo in pixel (diff col logo e senza, trama delle scritte nera come in sponsor-1588)
     tremolio   media sui fotogrammi della differenza di luce, pixel per pixel, fra fotogrammi vicini, dentro il logo, divisa per il
                contrasto del logo: quanto «balla» il logo quando la camera si sposta di pochissimo. Riferimento: la stessa misura
                col filtro senza mipmap (impostato dalla sonda sulla trama delle scritte) = il tremolio di un logo che sfarfalla.
   Verde: tremolio <= 0,5 x riferimento a 16 e 28 m (i due bracci girano insieme, ognuno su una pagina nuova). */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const SPIA = () => { const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer;
  const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) window.__R1974 = { rr, sc: s }; return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); };
const srv = await startServer(), b = await launchBrowser();
const MIS = ({ nomip }) => {
  const T = THREE, W = window.__R1974; if (!W) return { err: 'nessun renderer' }; const rr = W.rr, sc = W.sc, C = rr.domElement, w = C.width, h = C.height;
  window.__CPM_FROZEN = true; const vis = x => { for (let y = x; y; y = y.parent) if (!y.visible) return false; return true; };
  const NERO = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1, T.RGBAFormat); NERO.needsUpdate = true;
  const c2 = document.createElement('canvas'); c2.width = w; c2.height = h; const g2 = c2.getContext('2d', { willReadFrequently: true });
  const leggi = () => { g2.clearRect(0, 0, w, h); g2.drawImage(C, 0, 0); const D = g2.getImageData(0, 0, w, h).data, L = new Float32Array(w * h); for (let i = 0; i < w * h; i++) L[i] = 0.299 * D[4 * i] + 0.587 * D[4 * i + 1] + 0.114 * D[4 * i + 2]; return L; };
  const sh = []; sc.traverse(m => { if (m.isSkinnedMesh && vis(m) && m.material && m.material.name === 'HyperShirt') sh.push(m); });
  const out = [];
  for (const m of sh) { if (out.filter(x => x.d.some(y => y.px > 0)).length >= 4 || out.length >= 12) break; const U = (rr.properties.get(m.material) || {}).uniforms; if (!U || !U.t1742) continue; const tS = U.t1742.value;
    if (nomip) { tS.minFilter = T.LinearFilter; tS.needsUpdate = true; }
    const B = {}; for (const x of m.skeleton.bones) B[x.name] = x; const sp = B.spine_03, nk = B.neck_01, ul = B.upperarm_l, ur = B.upperarm_r; if (!sp || !nk || !ul || !ur) continue;
    const P = o => o.getWorldPosition(new T.Vector3()); const pS = P(sp), pN = P(nk), pL = P(ul), pR = P(ur); const up = new T.Vector3(0, 1, 0), r = pR.clone().sub(pL); r.y = 0; r.normalize();
    const f = new T.Vector3().crossVectors(up, r).normalize(); const ctr = pS.clone().lerp(pN, 0.25);
    /* solo la maglia (niente altri corpi davanti): misura il logo, non chi gli passa davanti */
    const nas = []; sc.traverse(o => { if (o.isMesh && o !== m && o.visible && !(o.userData && o.userData.dec1588)) { nas.push(o); o.visible = false; } });
    const rig = { kit: null, d: [] };
    for (const D of [8, 16, 28]) { const cam = new T.PerspectiveCamera(30, w / h, 0.5, 300); const px = 2 * D * Math.tan(15 * Math.PI / 180) * (w / h) / w; /* metri per pixel */
      const fot = []; let mask = null;
      for (let k = 0; k < 12; k++) { cam.position.copy(ctr).addScaledVector(f, D).addScaledVector(r, k * 0.1 * px); cam.up.set(0, 1, 0); cam.lookAt(ctr.clone().addScaledVector(r, k * 0.1 * px)); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
        U.t1742.value = tS; rr.render(sc, cam); const A = leggi();
        if (k === 0) { U.t1742.value = NERO; rr.render(sc, cam); const Bn = leggi(); U.t1742.value = tS; mask = new Uint8Array(w * h); let n = 0, s = 0, mn = 1e9, mx = -1e9; for (let i = 0; i < w * h; i++) { const d = Math.abs(A[i] - Bn[i]); if (d > 12) { mask[i] = 1; n++; s += d; const x = i % w; if (x < mn) mn = x; if (x > mx) mx = x; } } rig.cur = { n, contr: n ? s / n : 0, larg: n ? mx - mn + 1 : 0 }; }
        fot.push(A); }
      /* il pallido spostamento sub-pixel di camera sposta tutto: si confronta il logo con la stessa misura sulla maglia lisca accanto */
      let tl = 0, cn = 0; for (let k = 1; k < fot.length; k++) for (let i = 0; i < w * h; i++) if (mask[i]) { tl += Math.abs(fot[k][i] - fot[k - 1][i]); cn++; }
      rig.d.push({ D, larg: rig.cur.larg, px: rig.cur.n, contr: +rig.cur.contr.toFixed(1), trem: cn && rig.cur.contr ? +(tl / cn / rig.cur.contr).toFixed(3) : null }); }
    nas.forEach(o => { o.visible = true; }); if (nomip) { tS.minFilter = T.LinearMipmapLinearFilter; tS.needsUpdate = true; }
    rig.kit = '#' + (m.material.color ? m.material.color.getHexString() : '?'); out.push(rig); }
  window.__CPM_FROZEN = false; return { out, maglie: sh.length };
};
const giro = async (nomip) => {
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Sfarfallio1974' }, { pagina: { viewport: { width: 412, height: 915 } }, prepara: async p => { await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; }); await p.addInitScript(SPIA, []); } });
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'playing', null, { timeout: 180000 }); await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false));
  await page.evaluate(() => window.__CPM_FORCE_SIT(0, false)); await page.waitForFunction(() => !!window.__R1974, null, { timeout: 90000 }).catch(() => {}); await sleep(9000);
  const r = await page.evaluate(MIS, { nomip }); await page.close(); return r; };
let A, R; try { A = await giro(false); R = await giro(true); } finally { await b.close(); srv.close(); }
if (A.err || R.err) { console.log('NON GIUDICATO', A.err || R.err); process.exit(1); }
const med = (L, D, k) => { const v = L.flatMap(x => x.d.filter(y => y.D === D && y.px > 0).map(y => y[k])).filter(v => v != null).sort((a, b) => a - b); return v.length ? v[v.length >> 1] : null; };
for (const D of [8, 16, 28]) console.log(`${D} m · logo largo ${med(A.out, D, 'larg')} px · contrasto ${med(A.out, D, 'contr')} · tremolio ${med(A.out, D, 'trem')} (senza mipmap ${med(R.out, D, 'trem')})`);
if (A.out.filter(x => x.d.some(y => y.px > 0)).length < 2) { console.log('NON GIUDICATO: meno di 2 maglie'); process.exit(1); }
const ok = [16, 28].every(D => med(A.out, D, 'trem') != null && med(R.out, D, 'trem') != null && med(A.out, D, 'trem') <= 0.5 * med(R.out, D, 'trem'));
console.log(ok ? 'VERDE: da lontano il logo tremola meno della meta\' di un logo senza mipmap' : 'ROSSO: il logo da lontano tremola come senza mipmap'); process.exit(ok ? 0 : 1);
