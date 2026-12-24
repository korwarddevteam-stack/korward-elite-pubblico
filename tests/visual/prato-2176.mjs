#!/usr/bin/env node
/* [giro 2176 · PO-2403] GUARDIANO: LA LUCE DEL PRATO E' COTTA UNA VOLTA E DICE LA STESSA COSA DI PRIMA.
   Stadio grande forzato, camera propria, la STESSA scena ferma disegnata due volte in una tela di prova: col prato che legge la pianta di luce
   cotta (una lettura) e col prato che rifa' il calcolo su ogni punto (due o tre letture).
   VERDE, per giorno, tramonto e notte, nei due versi del campo: programma del prato con una lettura sola della luce e nessun ricalcolo; almeno 97 punti
   su 100 entro 24 livelli dal calcolo pieno (cambia solo il bordo dell'ombra, che e' piu' morbido); di giorno la pianta contiene davvero ombra e sole.
   ROSSO (CPM_ROSSO=1, __CPM_NO_G2176): il prato rifa' il calcolo, deve uscire 1. ROSSO2 (CPM_ROSSO=C, __CPM_NO_G2176C): il calcolo usa cameraPosition, che
   ai materiali Lambert non arriva, e l'ombra cammina con la telecamera: i punti uguali crollano (misurato 65-68%), deve uscire 1. Non misura tempi. Uso: npm run prato-2176 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [], no = process.env.CPM_ROSSO === '1', noC = process.env.CPM_ROSSO === 'C';
for (const tod of ['day', 'dusk', 'night']) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(page); const errs = [];
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 140))); page.on('console', m => { if (/THREE\.WebGLProgram|shader error|CPM-1676/i.test(m.text())) errs.push(m.text().slice(0, 200)); });
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TOD = o.tod; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = 45000; if (o.no) window.__CPM_NO_G2176 = 1; if (o.noC) window.__CPM_NO_G2176C = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a); window.__R = r; const pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 20 && c && c.isPerspectiveCamera) window.__S = s; return pr(s, c); }; return r; };
      W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5); }, { tod, no, noC });
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Prato2176' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {}); await sleep(2500);
  const r = await page.evaluate(foto => { const T = window.THREE, s = window.__S, R = window.__R, L = window.__CPM_LUCE1676; if (!s || !R || !L || !L.F) return null; const g = s.getObjectByName('prato1671'), F = L.F, W = 320, H = 320, rt = new T.WebGLRenderTarget(W, H); rt.texture.encoding = T.sRGBEncoding;
    const spenti = []; s.traverse(o => { if (o.visible && (o.isMesh || o.isPoints || o.isSprite) && o !== g) { spenti.push(o); o.visible = false; } });
    const tira = () => { const c = new T.PerspectiveCamera(62, 1, 0.5, 600); c.position.set(0, 88, 0.1); c.lookAt(0, 0, 0); c.updateMatrixWorld(true); const q = new Uint8Array(W * H * 4); R.setRenderTarget(rt); R.clear(); R.render(s, c); R.readRenderTargetPixels(rt, 0, 0, W, H, q); R.setRenderTarget(null); return q; };
    const url = q => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'), d = x.createImageData(W, H); for (let y = 0; y < H; y++) d.data.set(q.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4); x.putImageData(d, 0, 0); return c.toDataURL(); };
    const o = { programmi: R.info.programs.length, versi: [], foto: [] }, x0 = F.U.uK76.value.x, rc = F.rc;
    for (const v of [1, -1]) { F.U.uK76.value.x = v; const A = tira(); const pr = R.info.programs.filter(p => /l1676\|prato1671/.test(p.cacheKey)).pop(), src = pr ? R.getContext().getShaderSource(pr.fragmentShader) : '';
      if (v === 1) o.prog = { una: /texture2D\(\s*uC76/.test(src), calcolo: /\*=\s*luce76\(/.test(src) };
      F.rc = null; g.material.needsUpdate = true; const B = tira(); F.rc = rc; g.material.needsUpdate = true; let n = 0, k = 0, d = 0; for (let i = 0; i < A.length; i += 4) { if (B[i + 1] < 12) continue; k++; const e = Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2])); d += e; if (e <= 24) n++; }
      o.versi.push({ punti: k, entro: +(100 * n / k).toFixed(2), scarto: +(d / k).toFixed(2) }); if (foto) o.foto.push(url(A), url(B)); }
    F.U.uK76.value.x = x0; for (const q of spenti) q.visible = true; rt.dispose();
    if (rc) { const q = new Uint8Array(896 * 640 * 4); R.readRenderTargetPixels(rc, 0, 0, 896, 640, q); let sc = 0; for (let i = 0; i < q.length; i += 4) sc += q[i] < 90; o.ombra = +(400 * sc / q.length).toFixed(1); } return o; }, !!process.env.CPM_FOTO).catch(e => ({ errore: String(e.message).slice(0, 200) }));
  if (r && r.foto) { r.foto.forEach((u, i) => fs.writeFileSync(`${process.env.CPM_FOTO}-${tod}-${i}.png`, Buffer.from(u.split(',')[1], 'base64'))); delete r.foto; }
  console.log(tod, JSON.stringify(r)); await page.close();
  if (errs.length) guai.push(`${tod}: ${errs[0]}`); if (!r || r.errore || !r.versi) { guai.push(`${tod}: non giudicato ${r && r.errore || ''}`); continue; }
  if (!(r.prog.una && !r.prog.calcolo)) guai.push(`${tod}: il prato rifa' il calcolo della luce su ogni punto`);
  for (const v of r.versi) if (!(v.punti > 20000 && v.entro >= 97)) guai.push(`${tod}: ${v.entro}% dei punti uguali su ${v.punti}`);
  if (tod === 'day' && !(r.ombra >= 8 && r.ombra <= 92)) guai.push('pianta di luce senza ombra o senza sole: ' + r.ombra);
}
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
