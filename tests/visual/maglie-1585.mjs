#!/usr/bin/env node
/* [giro 1585 · PO-1812 «macchie bianche e buchi sulle maglie» nella premiazione] GUARDIANO — LO SPONSOR SI VEDE SUL DAVANTI, NON DALLA CUCITURA.
   Il davanti della maglia dei corpi CGTrader ha due strati: fuori (due pannelli, cucitura al centro del petto) e la fodera dietro. Il 1090
   dipingeva il marchio sulla fodera: da fuori si vedeva solo la striscia che esce dalla cucitura, il «buco bianco» della foto.
   Premiazione forzata (coppa, corpi accesi). Per 6 compagni: camera davanti al petto, un disegno normale e un disegno coi colori-UV (ogni pixel
   della maglia dice quale pixel della sua trama mostra). Si contano i pixel della trama che a schermo, nel riquadro del petto, sono SCRITTA
   (lontani dal colore della maglia) e se ne misura la forma: larga = scritta, stretta e alta = striscia dalla cucitura.
   Verde: almeno 2 compagni con la scritta che copre >= 1% del petto e larga >= 2 volte l'altezza. Rosso FL=__CPM_NO_G1585: nessun compagno
   cosi' (striscia larga meno dell'altezza). FOTO=<file> salva le foto normali affiancate (412 px). */
import fs from 'fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1585');
const srv = await startServer(); const b = await launchBrowser();
/* [giro 1588] lo sponsor ora e' un decalco a parte (sponsor-1588): qui si misura il marchio DIPINTO nella tela, che resta la via di riserva
   (__CPM_NO_G1588, o un corpo senza geometria adatta al decalco) */
const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; window.__CPM_NO_G1588 = 1; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (sc, cam) => { if (sc && sc.isScene && cam && cam.isPerspectiveCamera) { window.__RR = rr; window.__SC = sc; } return r0(sc, cam); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; }, FLAG);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Maglie1585' }, { pagina: { viewport: { width: 412, height: 915 } }, prepara });
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
await page.evaluate((k) => window.__CPM_FORCE_CEREMONY({ kind: k, name: k === 'int' ? 'KORWARD CHAMPIONS CUP' : k === 'league' ? "CAMPIONI D'ITALIA" : 'COPPA NAZIONALE' }), process.env.CPM_KIND || 'cup')/* CPM_KIND: cup | int | league */;
{ const t0 = Date.now(); while (Date.now() - t0 < 150000) { const ok = await page.evaluate(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); return !!A && A.filter(a => a && a.proc && !a.proc._isHero && a._gName).length >= 4 && !!window.__RR; }); if (ok) break; await sleep(1000); } }
await sleep(3000);
const res = await page.evaluate(() => {
  const T = window.THREE, A = window.__CPM_AV1029(), rr = window.__RR, sc = window.__SC, out = [];
  const vis = x => { for (let y = x; y; y = y.parent) if (!y.visible) return false; return true; };
  const W = rr.domElement.width, H = rr.domElement.height;
  const copia = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(rr.domElement, 0, 0); return c; };
  const d = new Uint8Array(256 * 256 * 4); for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const o = 4 * (y * 256 + x); d[o] = x; d[o + 1] = y; d[o + 2] = 128; d[o + 3] = 255; }
  const tx = new T.DataTexture(d, 256, 256, T.RGBAFormat); tx.flipY = false; tx.magFilter = tx.minFilter = T.NearestFilter; tx.generateMipmaps = false; tx.needsUpdate = true;
  const uvMat = new T.MeshBasicMaterial({ map: tx, skinning: true, side: T.DoubleSide });
  for (const a of A) {
    if (!a || !a.root || !a.proc || a.proc._isHero || !a._gName || out.length >= 6) continue;
    let sh = null; a.root.traverse(m => { if (!sh && m.isMesh && vis(m) && m.material && !Array.isArray(m.material) && m.material.name === 'HyperShirt' && m.material.map && m.material.map.image) sh = m; });
    if (!sh) continue; const im = sh.material.map.image; if (im.width !== 256) continue;
    const tc = document.createElement('canvas'); tc.width = tc.height = 256; tc.getContext('2d').drawImage(im, 0, 0); const TD = tc.getContext('2d').getImageData(0, 0, 256, 256).data;
    /* colore della maglia = il colore piu' frequente della trama */
    const hist = new Map(); for (let o = 0; o < 65536; o += 3) { const k = (TD[4 * o] >> 3) << 10 | (TD[4 * o + 1] >> 3) << 5 | (TD[4 * o + 2] >> 3); hist.set(k, (hist.get(k) || 0) + 1); }
    let best = 0, bk = 0; for (const [k, v] of hist) if (v > best) { best = v; bk = k; } const base = [((bk >> 10) & 31) * 8 + 4, ((bk >> 5) & 31) * 8 + 4, (bk & 31) * 8 + 4];
    const p = a.root.getWorldPosition(new T.Vector3()), q = a.root.getWorldQuaternion(new T.Quaternion()), fw = new T.Vector3(0, 0, 1).applyQuaternion(q);
    const cam = new T.PerspectiveCamera(30, W / H, 0.05, 100); cam.position.copy(p).addScaledVector(fw, 1.6); cam.position.y += 1.35; cam.lookAt(p.x, p.y + 1.25, p.z); cam.updateMatrixWorld();
    rr.render(sc, cam); const foto = copia();
    const sw = []; a.root.traverse(m => { if (m.isMesh && m.material && !Array.isArray(m.material) && m.material.name === 'HyperShirt') { sw.push([m, m.material]); m.material = uvMat; } });
    const te = rr.outputEncoding, tm = rr.toneMapping; rr.outputEncoding = T.LinearEncoding; rr.toneMapping = T.NoToneMapping; rr.render(sc, cam); rr.outputEncoding = te; rr.toneMapping = tm; sw.forEach(([m, mt]) => m.material = mt);
    const UV = copia().getContext('2d').getImageData(0, 0, W, H).data;
    let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const o = 4 * (y * W + x); if (Math.abs(UV[o + 2] - 128) < 3 && UV[o + 3] > 0) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    if (x1 < 0) continue;
    /* riquadro del petto: meta' centrale della larghezza della maglia, dal 12% al 60% dell'altezza */
    const bx0 = x0 + (x1 - x0) * 0.25, bx1 = x0 + (x1 - x0) * 0.75, by0 = y0 + (y1 - y0) * 0.12, by1 = y0 + (y1 - y0) * 0.6;
    /* [giro 1742] le scritte non stanno piu' nella trama ma nello shader: si contano sulla foto vera, contro il colore di mezzo del petto */
    const scr = !!window.__CPM_SCR1742, FD = foto.getContext('2d').getImageData(0, 0, W, H).data, md = [0, 1, 2].map(k => { const v = []; for (let y = Math.floor(by0); y < by1; y += 3) for (let x = Math.floor(bx0); x < bx1; x += 3) { const o = 4 * (y * W + x); if (Math.abs(UV[o + 2] - 128) < 3) v.push(FD[o + k]); } v.sort((a, b) => a - b); return v[v.length >> 1] || 0; });
    let nb = 0, nt = 0; const col = new Map(), row = new Map(), pts = [];
    for (let y = Math.floor(by0); y < by1; y++) for (let x = Math.floor(bx0); x < bx1; x++) { const o = 4 * (y * W + x); if (Math.abs(UV[o + 2] - 128) >= 3) continue; nb++;
      const t = 4 * (UV[o + 1] * 256 + UV[o]); const dd = scr ? Math.hypot(FD[o] - md[0], FD[o + 1] - md[1], FD[o + 2] - md[2]) : Math.hypot(TD[t] - base[0], TD[t + 1] - base[1], TD[t + 2] - base[2]); if (dd < 90) continue; nt++; col.set(x, (col.get(x) || 0) + 1); row.set(y, (row.get(y) || 0) + 1); pts.push(x, y); }
    /* forma robusta: colonne e righe con almeno 2 pixel di scritta (un puntino isolato non allunga il riquadro) */
    /* [bug 31/12] dal giro 1838 lo stemma sta sul petto sopra lo sponsor: contati insieme facevano una «scritta» alta quanto larga anche con lo
       sponsor leggibile (foto: VELATOUR al centro del petto, forma 1,3). Ora si misura la FASCIA di righe con piu' scritta (righe contigue con
       almeno 2 pixel; uno stacco di 3 righe separa stemma e sponsor). La striscia della cucitura resta una fascia sola, alta e stretta. */
    const righe = [...row.entries()].filter(([, v]) => v >= 2).map(([y]) => y).sort((a, b) => a - b), fasce = [];
    for (const y of righe) { const f = fasce[fasce.length - 1]; if (f && y - f.y1 <= 3) { f.y1 = y; } else fasce.push({ y0: y, y1: y }); }
    let fb = null, fn = -1; for (const f of fasce) { let n = 0; for (let i = 1; i < pts.length; i += 2) if (pts[i] >= f.y0 && pts[i] <= f.y1) n++; if (n > fn) { fn = n; fb = f; } }
    const cf = new Map(); if (fb) for (let i = 0; i < pts.length; i += 2) if (pts[i + 1] >= fb.y0 && pts[i + 1] <= fb.y1) cf.set(pts[i], (cf.get(pts[i]) || 0) + 1);
    const larg = [...cf.values()].filter(v => v >= 2).length, alt = fb ? fb.y1 - fb.y0 + 1 : 0;
    out.push({ num: a.proc._num, quota: nb ? +(nt / nb).toFixed(4) : 0, forma: alt ? +(larg / alt).toFixed(2) : 0, foto: foto.toDataURL('image/jpeg', 0.85) });
  }
  return out;
});
await b.close(); srv.close();
for (const r of res) console.log(`compagno ${r.num}: scritta sul petto ${(r.quota * 100).toFixed(2)}% · forma larghezza/altezza ${r.forma}`);
if (process.env.FOTO && res.length) fs.writeFileSync(process.env.FOTO + '.json', JSON.stringify(res.map(r => r.foto)));
const buoni = res.filter(r => r.quota >= 0.01 && r.forma >= 2).length;
console.log(`compagni guardati ${res.length} · con lo sponsor leggibile sul davanti ${buoni}`);
if (res.length < 2) { console.log('❌ NON GIUDICATO: meno di 2 compagni guardati'); process.exit(1); }
if (ROSSO) { const ok = buoni === 0; console.log(ok ? '✅ ROSSO come atteso: senza il 1585 il marchio sta sulla fodera (si vede solo dalla cucitura)' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = buoni >= 2; console.log(ok ? '✅ PASS maglie-1585' : '❌ FAIL maglie-1585: sponsor non visibile sul davanti'); process.exit(ok ? 0 : 1);
