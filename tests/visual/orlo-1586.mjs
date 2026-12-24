#!/usr/bin/env node
/* [giro 1586 · PO-1813 «macchie bianche sulle maglie» nella premiazione] GUARDIANO — L'ORLO DELLA MAGLIA NON HA PUNTE BIANCHE.
   Le punte bianche che salivano dall'orlo erano i pantaloncini che passano davanti alla maglia (sui fianchi si toccano gia' da fermi, e
   maglia e pantaloncini pesano su ossa diverse). Premiazione forzata (coppa, corpi accesi). Per 6 compagni: camera davanti al corpo, un
   disegno coi colori-UV della maglia; nella fascia dei 12% piu' bassi della maglia (sopra l'orlo mediano) si contano i pixel dei PANTALONCINI
   (dipinti di verde pieno nello stesso disegno). Verde: media <= 0,6% e nessun compagno oltre l'1,2% (misurato 0,16% / 0,38%). Rosso FL=__CPM_NO_G1586:
   media >= 1,5% (misurato 2,73%). [giro 1990] Coi modelli di oggi il difetto non torna nemmeno spegnendo il giro 1586 (0,00% su 6 compagni, anche con
   tutti gli interruttori dal 1500 in su): il braccio rosso lo provoca, allarga e alza i pantaloncini di 4 cm. Prova che la misura vede, non che il 1586 serva ancora. FOTO=<file> salva le foto. */
import fs from 'fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const FLAG = (process.env.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1586'); if (ROSSO && !FLAG.includes('__CPM_NO_G1740')) FLAG.push('__CPM_NO_G1740');/* giro 1325: il giro 1740 toglie pelle e stoffa coperte e risolve lo stesso difetto: il rosso spegne anche quello */
const srv = await startServer(); const b = await launchBrowser();
const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (sc, cam) => { if (sc && sc.isScene && cam && cam.isPerspectiveCamera) { window.__RR = rr; window.__SC = sc; } return r0(sc, cam); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; }, FLAG);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Orlo1586' }, { pagina: { viewport: { width: 412, height: 915 } }, prepara });
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(false)); await sleep(800);
await page.evaluate((k) => window.__CPM_FORCE_CEREMONY({ kind: k, name: k === 'int' ? 'KORWARD CHAMPIONS CUP' : k === 'league' ? "CAMPIONI D'ITALIA" : 'COPPA NAZIONALE' }), process.env.CPM_KIND || 'cup')/* CPM_KIND: cup | int | league */;
{ const t0 = Date.now(); while (Date.now() - t0 < 150000) { const ok = await page.evaluate(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); return !!A && A.filter(a => a && a.proc && !a.proc._isHero && a._gName).length >= 4 && !!window.__RR; }); if (ok) break; await sleep(1000); } }
await sleep(3000);
if (ROSSO) await page.evaluate(() => { const fatte = new Set(); window.__SC.traverse(m => { if (!m.isMesh || !m.geometry || !m.material || m.material.name !== 'HyperShorts' || fatte.has(m.geometry)) return; const g = m.geometry, p = g.attributes.position; fatte.add(g); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z); if (r > 0.02) p.setXYZ(i, x * (1 + 0.04 / r), y + 0.04, z * (1 + 0.04 / r)); } p.needsUpdate = true; if (p.data) p.data.needsUpdate = true; }); });
const res = await page.evaluate(() => {
  const T = window.THREE, A = window.__CPM_AV1029(), rr = window.__RR, sc = window.__SC, out = [];
  const vis = x => { for (let y = x; y; y = y.parent) if (!y.visible) return false; return true; };
  const W = rr.domElement.width, H = rr.domElement.height;
  const copia = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(rr.domElement, 0, 0); return c; };
  const d = new Uint8Array(256 * 256 * 4); for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) { const o = 4 * (y * 256 + x); d[o] = x; d[o + 1] = y; d[o + 2] = 128; d[o + 3] = 255; }
  const tx = new T.DataTexture(d, 256, 256, T.RGBAFormat); tx.flipY = false; tx.magFilter = tx.minFilter = T.NearestFilter; tx.generateMipmaps = false; tx.needsUpdate = true;
  const uvMat = new T.MeshBasicMaterial({ map: tx, skinning: true, side: T.DoubleSide }), verde = new T.MeshBasicMaterial({ color: 0x00ff00, skinning: true, side: T.DoubleSide });
  for (const a of A) {
    if (!a || !a.root || !a.proc || a.proc._isHero || !a._gName || out.length >= 6) continue;
    let sh = null; a.root.traverse(m => { if (!sh && m.isMesh && vis(m) && m.material && !Array.isArray(m.material) && m.material.name === 'HyperShirt' && m.material.map && m.material.map.image) sh = m; });
    if (!sh) continue;
    
    const p = a.root.getWorldPosition(new T.Vector3()), q = a.root.getWorldQuaternion(new T.Quaternion()), fw = new T.Vector3(0, 0, 1).applyQuaternion(q);
    const cam = new T.PerspectiveCamera(30, W / H, 0.05, 100); cam.position.copy(p).addScaledVector(fw, 1.6); cam.position.y += 1.35; cam.lookAt(p.x, p.y + 1.25, p.z); cam.updateMatrixWorld();
    rr.render(sc, cam); const foto = copia();
    const sw = []; a.root.traverse(m => { if (m.isMesh && m.material && !Array.isArray(m.material) && m.material.name === 'HyperShirt') { sw.push([m, m.material]); m.material = uvMat; } else if (m.isMesh && m.material && !Array.isArray(m.material) && m.material.name === 'HyperShorts') { sw.push([m, m.material]); m.material = verde; } });
    const te = rr.outputEncoding, tm = rr.toneMapping; rr.outputEncoding = T.LinearEncoding; rr.toneMapping = T.NoToneMapping; rr.render(sc, cam); rr.outputEncoding = te; rr.toneMapping = tm; sw.forEach(([m, mt]) => m.material = mt);
    const UV = copia().getContext('2d').getImageData(0, 0, W, H).data;
    /* per ogni colonna della maglia: il punto piu' basso della maglia, e quanti pixel NON di maglia stanno nei 12 cm sopra, fra due pixel di
       maglia della stessa colonna (= qualcosa passa davanti alla maglia: le punte) */
    let col = 0, buchi = 0, area = 0; const cols = [];
    for (let x = 0; x < W; x++) { let bot = -1, top = -1; for (let y = 0; y < H; y++) { const o = 4 * (y * W + x); if (Math.abs(UV[o + 2] - 128) < 3 && UV[o + 3] > 0) { if (top < 0) top = y; bot = y; } } if (bot < 0 || bot - top < H * 0.25) continue; cols.push([x, top, bot]); }
    if (!cols.length) continue;
    /* l'orlo: la mediana dei punti piu' bassi; la fascia giudicata va dall'orlo a 0,12 dell'altezza della maglia sopra */
    const bots = cols.map(c => c[2]).sort((p, q) => p - q), orlo = bots[bots.length >> 1], alt = orlo - Math.min(...cols.map(c => c[1])), y0b = Math.round(orlo - alt * 0.12);
    for (const [x, top, bot] of cols) { col++; let n = 0; for (let y = y0b; y < Math.min(bot, orlo); y++) { const o = 4 * (y * W + x); area++; if (UV[o + 1] > 240 && UV[o] < 15 && UV[o + 2] < 15) n++; } buchi += n; }
    out.push({ num: a.proc._num, punte: area ? +(buchi / area).toFixed(4) : 0, colonne: col, foto: foto.toDataURL('image/jpeg', 0.85) });
  }
  return out;
});
await b.close(); srv.close();
for (const r of res) console.log(`compagno ${r.num}: punte sopra l'orlo ${(r.punte * 100).toFixed(2)}% (${r.colonne} colonne)`);
if (process.env.FOTO && res.length) fs.writeFileSync(process.env.FOTO + '.json', JSON.stringify(res.map(r => r.foto)));
const media = res.length ? res.reduce((p, r) => p + r.punte, 0) / res.length : 0, peggio = Math.max(0, ...res.map(r => r.punte));
console.log(`compagni guardati ${res.length} · media ${(media * 100).toFixed(2)}% · peggiore ${(peggio * 100).toFixed(2)}%`);
if (res.length < 3) { console.log('❌ NON GIUDICATO: meno di 3 compagni guardati'); process.exit(1); }
if (ROSSO) { const ok = media >= 0.015; console.log(ok ? '✅ ROSSO come atteso: i pantaloncini allargati bucano l\'orlo' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = media <= 0.006 && peggio <= 0.012; console.log(ok ? '✅ PASS orlo-1586' : '❌ FAIL orlo-1586'); process.exit(ok ? 0 : 1);
