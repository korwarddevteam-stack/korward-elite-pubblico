#!/usr/bin/env node
/* [giro 1341 · PO-1568, coordinatore 22/12 «la stessa caccia ai lampeggi dentro la partita 3D, con profondita' a 16 bit: righe del campo,
   cartelloni, reti, porta, panchine e i quattro tipi di stadio nuovi»] SONDA (guardiano con CPM_GIUDICA=1): apre la partita sul banco con uno
   stadio forzato per tipo (__CPM_STADIUM_TPL_FORCE), forza una scena 3D (__CPM_FORCE_SIT 13), aspetta CPM_WAIT ms e censisce le facce ferme
   che si contendono la profondita' (stesso criterio di zfight-1241: entro 1°, entro 12 mm e meno di 3 passi di una profondita' a 16 bit a
   quella distanza, oltre 4 cm², aspetto diverso, rivolte alla camera).
   Uso: CPM_16=1 (profondita' da telefono) CPM_FOTO=1 (foto) node zfight-partita-1341.mjs [tipo1,tipo2] (tipi: base,quattro,ferro,vela,collina,borgo,catino,mattoni,arena) · CPM_TOD=day|dusk|night · CPM_WFX=rain|storm|snow · CPM_GLB=1 (corpi accesi)
        · CPM_FLAGS='{"__CPM_NO_G1341":1}' · CPM_GIUDICA=1 esce 1 se trova coppie. Scrive out/zfight-1341/esito.json. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
import { CATTURA, censisci, fotografaMatrici } from './lib/zfight-1341.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const OUT = new URL('./out/zfight-1341/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const GAP = +(process.env.CPM_GAP || 0.012), WAIT = +(process.env.CPM_WAIT || 5000), TOD = process.env.CPM_TOD || 'night';
const CAP = { quattro: 20000, ferro: 30000, vela: 45000, collina: 12000, borgo: 6000, catino: 25000, mattoni: 15000, arena: 50000 };
const tipi = (process.argv[2] || 'base,quattro,ferro,vela,collina').split(',');
const srv = await startServer(), b = await launchBrowser(); const tutto = {}; let coppie = 0;
for (const tipo of tipi) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
  await page.addInitScript(CATTURA);
  if (process.env.CPM_16) await page.addInitScript(() => { window.__NEAR16 = 1; });/* profondita' come un telefono a 16 bit (piano vicino / 256) */
  await page.addInitScript(o => { window.__CPM_GLB = o.glb; window.__CPM_TOD = o.tod; if (o.wfx) window.__CPM_WFX458 = o.wfx; if (o.tpl) { window.__CPM_STADIUM_TPL_FORCE = o.tpl; window.__CPM_STADIUM_CAP_FORCE = o.cap; } if (o.f) Object.assign(window, o.f); if (o.chi) window.__CPM_CHI = 1; },
    { chi: !!process.env.CPM_CHI, glb: !!process.env.CPM_GLB, wfx: process.env.CPM_WFX || null, tod: TOD, tpl: tipo === 'base' ? null : tipo, cap: CAP[tipo] || 30000, f: process.env.CPM_FLAGS ? JSON.parse(process.env.CPM_FLAGS) : null });
  let r;
  try {
    await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Zfight1341' }); await sleep(600);
    await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
    await page.waitForFunction(() => !!window.__ZS, null, { timeout: 60000 }).catch(() => {});
    await sleep(WAIT); await fotografaMatrici(page); await sleep(700);
    r = await censisci(page, GAP);
    if (process.env.CPM_NEAR) await page.evaluate(n => { const C = window.__ZC; C.near = n; C.userData.n16 = n; C.updateProjectionMatrix(); }, +process.env.CPM_NEAR);
    const CAMSD = [[0, 9, 40, 0, 0, -5], [-25, 4, 30, -5, 0, 0], [-40, 6, 30, 30, 2, -20], [0, 8, -25, 0, 4, -50], [30, 3, 20, -45, 3, -5], [-20, 12, -30, 20, 2, 30]];
    if (process.env.CPM_DIFF && process.env.CPM_FOTO) await page.evaluate(c => { window.__FOTOCAM1341 = c; }, +(process.env.CPM_FOTO_CAM || 2));
    if (process.env.CPM_DIFF) r.diff = await page.evaluate(({ CAMS, near }) => { /* stessa posa, due profondita': 24 bit (vera) contro 16 bit (piano vicino/256). Un pixel che cambia e' una faccia sbagliata che vince: in movimento e' un lampeggio */
      const R = window.__ZR, S = window.__ZS, C = window.__ZC, gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight; const n0 = C.near, p0 = C.position.clone(), q0 = C.quaternion.clone(); const out = [];
      const shot = n => { C.near = n; C.updateProjectionMatrix(); R.render(S, C); const px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); return px; };
      const n16 = window.__NEAR16; window.__NEAR16 = 0; if (window.__CPM_CHI) window.__CHI1341 = {};
      for (const c of CAMS) { C.position.set(c[0], c[1], c[2]); C.lookAt(c[3], c[4], c[5]); C.updateMatrixWorld(true); C.near = 0.1; if (window.__CPM_NEAR1341F) window.__CPM_NEAR1341F(); const ng = C.near; const a = shot(0.1), b = shot((near || ng) / 256); let d = 0; for (let i = 0; i < a.length; i += 4) { const la = (a[i] * 3 + a[i + 1] * 6 + a[i + 2]) / 10, lb = (b[i] * 3 + b[i + 1] * 6 + b[i + 2]) / 10; if (Math.abs(la - lb) > 40) { d++; if (window.__CHI1341 && (d % 9 === 0)) { const j = i / 4, x = (j % w) / w * 2 - 1, y = Math.floor(j / w) / h * 2 - 1; const rc = new THREE.Raycaster(); rc.setFromCamera({ x, y }, C); const hit = rc.intersectObject(S, true).find(q => q.object.isMesh && q.object.visible); const o = hit && hit.object, g = o && o.geometry; const k = o ? (o.name || g.type) + (g && g.parameters ? '(' + Object.values(g.parameters).filter(v => typeof v === 'number').slice(0, 3).map(v => +v.toFixed(2)).join(',') + ')' : '') + '#' + (o.material && o.material.color ? o.material.color.getHexString() : '') + '<' + ((o.parent && (o.parent.name || o.parent.type)) || '') : 'nulla'; window.__CHI1341[k] = (window.__CHI1341[k] || 0) + 1; } } } out.push(d); if (window.__FOTOCAM1341 === out.length - 1) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d'), im = cx.createImageData(w, h); for (let yy = 0; yy < h; yy++) im.data.set(b.subarray((h - 1 - yy) * w * 4, (h - yy) * w * 4), yy * w * 4); cx.putImageData(im, 0, 0); window.__FOTO1341 = cv.toDataURL('image/png'); } }
      window.__NEAR16 = n16; if (window.__CHI1341) out.push(Object.entries(window.__CHI1341).sort((a, b) => b[1] - a[1]).slice(0, 14)); C.near = n0; C.updateProjectionMatrix(); C.position.copy(p0); C.quaternion.copy(q0); return out; }, { CAMS: CAMSD, near: +process.env.CPM_NEAR || 0 });
    if (process.env.CPM_DIFF && process.env.CPM_FOTO) { const u = await page.evaluate(() => window.__FOTO1341 || null); if (u) fs.writeFileSync(OUT + `diff-${tipo}-${TOD}${process.env.CPM_WFX ? '-' + process.env.CPM_WFX : ''}${process.env.CPM_TAG || ''}.png`, Buffer.from(u.split(',')[1], 'base64')); }
    const CAMS = [[0, 14, 58, 0, 2, -10], [-40, 6, 30, 30, 2, -20], [0, 8, -25, 0, 4, -50]]; if (process.env.CPM_JIT) for (const [ci, cam] of CAMS.entries()) { await page.evaluate(c => { window.__CAM1341 = c; }, cam); r['jit' + ci] = await page.evaluate(() => { /* camera ferma, spostata di 1 mm a ogni fotogramma (come la regia che respira): un pixel che cambia colore di molto e torna indietro e' un lampeggio, non un movimento */
      const R = window.__ZR, S = window.__ZS, C = window.__ZC, gl = R.getContext(), w = gl.drawingBufferWidth, h = gl.drawingBufferHeight; const p0 = C.position.clone(), q0 = C.quaternion.clone(), F = []; const CAM = window.__CAM1341; if (CAM) { p0.set(CAM[0], CAM[1], CAM[2]); C.position.copy(p0); C.lookAt(CAM[3], CAM[4], CAM[5]); }
      for (let k = 0; k < 12; k++) { C.position.copy(p0); C.position.x += (k % 2 ? 0.001 : -0.001); C.position.y += (k % 3) * 0.0007; C.updateMatrixWorld(true); R.render(S, C); const px = new Uint8Array(w * h * 4); gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, px); F.push(px); }
      let n = 0; const vis = new Uint8Array(w * h); let ymin = 1e9, ymax = -1;
      for (let k = 1; k < 11; k++) for (let i = 0; i < w * h; i++) { const o = 4 * i, l = q => (F[q][o] * 3 + F[q][o + 1] * 6 + F[q][o + 2]) / 10; const a = l(k - 1), b = l(k), c = l(k + 1); if (Math.abs(b - a) > 40 && Math.abs(c - b) > 40 && Math.abs(c - a) < 15) { n++; if (!vis[i]) { vis[i] = 1; const y = h - 1 - Math.floor(i / w); ymin = Math.min(ymin, y); ymax = Math.max(ymax, y); } } }
      let px = 0; for (const v of vis) px += v; window.__JIT = vis; const fin = () => { C.position.copy(window.__P0J); C.quaternion.copy(window.__Q0J); };
      /* chi lampeggia: un raggio dalla camera per ogni pixel (al massimo 400) e il nome dell'oggetto colpito */
      const chi = {}; const rc = new THREE.Raycaster(); let m = 0; for (let i = 0; i < w * h && m < 400; i += 7) { if (!vis[i]) continue; m++; const x = (i % w) / w * 2 - 1, y = Math.floor(i / w) / h * 2 - 1; rc.setFromCamera({ x, y }, C); const hit = rc.intersectObject(S, true).find(q => q.object.isMesh && q.object.visible); const o = hit && hit.object; const g = o && o.geometry; const k = o ? (o.name || g.type) + (g && g.parameters ? '(' + Object.values(g.parameters).filter(v => typeof v === 'number').slice(0, 3).map(v => +v.toFixed(2)).join(',') + ')' : '') + '#' + (o.material && o.material.color ? o.material.color.getHexString() : '') + (o.isInstancedMesh ? ' inst' : '') + ' a ' + hit.distance.toFixed(0) + 'm' : 'cielo'; chi[k.replace(/ a \d+m/, '')] = (chi[k.replace(/ a \d+m/, '')] || 0) + 1; }
      const chiOrd = Object.entries(chi).sort((a, b) => b[1] - a[1]).slice(0, 12); let foto = null; { const px0 = F[0], cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d'), im = cx.createImageData(w, h); for (let yy = 0; yy < h; yy++) im.data.set(px0.subarray((h - 1 - yy) * w * 4, (h - yy) * w * 4), yy * w * 4); cx.putImageData(im, 0, 0); foto = cv.toDataURL('image/png'); } let mappa = null; { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const cx = cv.getContext('2d'), im = cx.createImageData(w, h); for (let i = 0; i < w * h; i++) { const yy = h - 1 - Math.floor(i / w), o = 4 * (yy * w + i % w); const v = vis[i] ? 255 : 0; im.data[o] = v; im.data[o + 1] = v; im.data[o + 2] = v; im.data[o + 3] = 255; } cx.putImageData(im, 0, 0); mappa = cv.toDataURL('image/png'); }
      return { pixel: px, eventi: n, y: [ymin, ymax], w, h, chi: chiOrd, foto, mappa }; });
      if (process.env.CPM_FOTO) fs.writeFileSync(OUT + `cam${ci}-${tipo}${process.env.CPM_TAG || ''}.png`, Buffer.from(r['jit' + ci].foto.split(',')[1], 'base64')); if (process.env.CPM_FOTO) fs.writeFileSync(OUT + `mappa${ci}-${tipo}${process.env.CPM_TAG || ''}.png`, Buffer.from(r['jit' + ci].mappa.split(',')[1], 'base64')); delete r['jit' + ci].foto; delete r['jit' + ci].mappa; }
    if (process.env.CPM_LAMP) { for (let k = 0; k < 16; k++) { fs.writeFileSync(OUT + `lamp-${tipo}-${k}.png`, await page.screenshot({ type: 'png', clip: { x: 0, y: 100, width: 412, height: 500 } })); await sleep(60); } }
    if (process.env.CPM_FOTO) fs.writeFileSync(OUT + tipo + '-' + TOD + (process.env.CPM_WFX ? '-' + process.env.CPM_WFX : '') + (process.env.CPM_TAG || '') + '.png', await page.screenshot({ type: 'png' }));
    r.fps = await page.evaluate(() => new Promise(res => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 4000) requestAnimationFrame(f); else res(+(n * 1000 / (performance.now() - t0)).toFixed(1)); }; requestAnimationFrame(f); }));
    r.z = await page.evaluate(() => (window.__CPM_Z1241 || {}).partita || null);
    r.kind = await page.evaluate(() => (window.__CPM_X1239 || {}).kind || (window.__CPM_STADI246 || {}).kind || null);
  } catch (e) { r = { errore: String(e.message).slice(0, 160) }; }
  tutto[tipo] = { ...r, errori: pe }; coppie += (r.coppie || []).length;
  console.log(`${tipo}${r.kind ? '(' + r.kind + ')' : ''}: ${r.errore || ''} facce ${r.facce} (in moto ${r.mossi}) coppie ${(r.coppie || []).length} · fps ${r.fps} · rimedio ${JSON.stringify(r.z)}` + (r.diff ? ` · pixel sbagliati a 16 bit per camera ${JSON.stringify(r.diff.filter(x => typeof x === 'number'))} (tot ${r.diff.filter(x => typeof x === 'number').reduce((x, y) => x + y, 0)})` + (Array.isArray(r.diff[r.diff.length - 1]) ? '\n   chi: ' + r.diff[r.diff.length - 1].map(c => c.join(' ')).join('\n        ') : '') + `` : '') + (r.jit0 ? [0, 1, 2].map(i => `\n   cam${i}: ${r['jit' + i].pixel} px · ` + r['jit' + i].chi.slice(0, 4).map(c => c.join(' ')).join(' | ')).join('') : '') + (r.coppie || []).slice(0, 10).map(x => `\n   ${x.gap} mm · ${x.ov} cm² · a ${x.dist} m · ${x.a}  ×  ${x.b}  @${x.dove}`).join('') + (pe.length ? '\n   errori: ' + pe.join(' | ') : ''));
  await page.close();
}
await b.close(); srv.close();
fs.writeFileSync(OUT + 'esito.json', JSON.stringify(tutto, null, 1));
if (process.env.CPM_DIFF_MAX) { const tot = t => (tutto[t].diff || []).filter(x => typeof x === 'number').reduce((x, y) => x + y, 0); const fuori = tipi.filter(t => !tutto[t].diff || tot(t) > +process.env.CPM_DIFF_MAX);
  console.log(fuori.length ? `ROSSO: pixel sbagliati a 16 bit oltre ${process.env.CPM_DIFF_MAX} in ${fuori.map(t => t + ' ' + (tutto[t].diff ? tot(t) : 'non giudicato')).join(', ')}` : `VERDE: pixel sbagliati a 16 bit ${tipi.map(t => t + ' ' + tot(t)).join(', ')} (tetto ${process.env.CPM_DIFF_MAX})`); process.exit(fuori.length ? 1 : 0); }
if (process.env.CPM_GIUDICA) { console.log(coppie ? `ROSSO: ${coppie} coppie di facce che lampeggiano` : 'VERDE: nessuna coppia'); process.exit(coppie ? 1 : 0); }
