#!/usr/bin/env node
/* [giri 1676-1678 · PO-1903/1904/1905] GUARDIANO: OGNI ORA HA LA SUA LUCE, I SEGGIOLINI IL COLORE DEL CLUB, IL PRATO BAGNATO SPECCHIA.
   Stadio grande forzato, camera fissa, tutto disegnato in una tela di prova due volte nello stesso istante (con e senza l'effetto).
   VERDE: 1676 l'ora dichiarata e' quella giusta e nel quadro largo l'ombra dello stadio cambia almeno il 6% dei punti; il tramonto e' piu' caldo della
   notte (rosso/blu del quadro) e gli spalti di notte sono piu' bui che di giorno. 1677 la tela degli spalti e' dichiarata sRGB e la
   curva del club granata torna rossa (rosso/blu almeno 1,15 volte il braccio spento, che era lilla). 1678 sotto la pioggia il riflesso cambia fra 1 e 16 livelli medi del prato (niente specchio,
   niente foschia). Nessun errore di shader. ROSSO (CPM_ROSSO=1, __CPM_NO_G1676/1677/1678): deve uscire 1. Uso: npm run luce-1676 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [];
async function braccio(tod, wfx, no) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(page); const errs = [];
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 140))); page.on('console', m => { if (/THREE\.WebGLProgram|shader error|CPM-1676/i.test(m.text())) errs.push(m.text().slice(0, 200)); });
  await page.addInitScript(o => { window.__CPM_GLB = false; window.__CPM_TOD = o.tod; window.__CPM_WFX458 = o.wfx || undefined; window.__CPM_STADIUM_TPL_FORCE = 'moderno_it'; window.__CPM_STADIUM_CAP_FORCE = 45000;
    if (o.no) { window.__CPM_NO_G1676 = 1; window.__CPM_NO_G1677 = 1; window.__CPM_NO_G1678 = 1; }
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a); window.__R = r; const pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && s.children.length > 20 && c && c.isPerspectiveCamera) { window.__S = s; window.__C = c; } return pr(s, c); }; return r; };
      W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5); }, { tod, wfx, no });
  await openMatch(page, srv.address().port, { skipLoadAll: true, name: 'Luce1676' }); await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {}); await sleep(2500);
  const r = await page.evaluate(() => { const T = window.THREE, s = window.__S, R = window.__R; if (!s || !R) return null; const W = 206, H = 206, rt = new T.WebGLRenderTarget(W, H); rt.texture.encoding = T.sRGBEncoding;
    const tira = (p, l, fov) => { const c = new T.PerspectiveCamera(fov, 1, 0.5, 600); c.position.set(...p); c.lookAt(...l); c.updateMatrixWorld(true); const q = new Uint8Array(W * H * 4); R.setRenderTarget(rt); R.clear(); R.render(s, c); R.readRenderTargetPixels(rt, 0, 0, W, H, q); R.setRenderTarget(null); return q; };
    const media = q => { let r = 0, g = 0, b = 0, sa = 0, n = q.length / 4; for (let i = 0; i < q.length; i += 4) { r += q[i]; g += q[i + 1]; b += q[i + 2]; const M = Math.max(q[i], q[i + 1], q[i + 2]), m = Math.min(q[i], q[i + 1], q[i + 2]); sa += M ? (M - m) / M : 0; } return { r: r / n, g: g / n, b: b / n, l: (0.3 * r + 0.59 * g + 0.11 * b) / n, s: sa / n }; };
    const alto = [[-20, 46, 6], [20, 2, 0], 60], curva = [[22, 7, 0], [72, 11, 0], 24], prato = [[8, 5, 4], [44, 0, 0], 40], L = window.__CPM_LUCE1676, B = window.__CPM_BAGNATO1678, o = { ora: L && L.ora, disegni: L && L.disegni, mat: L && L.materiali };
    const A = tira(...alto); o.quadro = media(A); o.spalti = media(tira(...curva));
    if (L) { const v = L.U.uO76.value.clone(); L.U.uO76.value.copy(L.U.uL76.value); const Z = tira(...alto); L.U.uO76.value.copy(v); let n = 0; for (let i = 0; i < A.length; i += 4) if (Math.abs(A[i] - Z[i]) + Math.abs(A[i + 1] - Z[i + 1]) + Math.abs(A[i + 2] - Z[i + 2]) > 18) n++; o.ombra = +(400 * n / A.length).toFixed(1); }
    if (B) { const v = B.U.uG8.value, P = tira(...prato); B.U.uG8.value = 0; const Z = tira(...prato); B.U.uG8.value = v; let n = 0; for (let i = 0; i < P.length; i += 4) n += (Math.abs(P[i] - Z[i]) + Math.abs(P[i + 1] - Z[i + 1]) + Math.abs(P[i + 2] - Z[i + 2])) / 3; o.riflesso = +(4 * n / P.length).toFixed(2); }
    let srgb = 0; s.traverse(q => { const m = q.material; if (q.isMesh && m && m.map && m.map.isCanvasTexture && m.map.encoding === T.sRGBEncoding && m.isMeshLambertMaterial && q.name !== 'folla129' && m.map.image && m.map.image.width >= 1024) srgb++; }); o.srgb = srgb; rt.dispose(); return o; });
  if (errs.length) guai.push(`${tod} ${wfx || ''}: ${errs[0]}`); await page.close(); if (!r) guai.push(tod + ': non giudicato'); return r || {};
}
const no = process.env.CPM_ROSSO === '1', G = await braccio('day', null, no), T = await braccio('dusk', null, no), N = await braccio('night', null, no), P = await braccio('night', 'rain', no), O = await braccio('day', null, true);
for (const [k, v] of Object.entries({ giorno: G, tramonto: T, notte: N, pioggia: P, giornoSpento: O })) console.log(k, JSON.stringify(v, (a, x) => typeof x === 'number' ? +x.toFixed(2) : x));
if (G.ora !== 'day' || T.ora !== 'dusk' || N.ora !== 'night') guai.push(`ore ${G.ora}/${T.ora}/${N.ora}`);
if (!(G.ombra >= 6)) guai.push('ombra di giorno: ' + G.ombra); if (!(T.ombra >= 6)) guai.push('ombra al tramonto: ' + T.ombra);
const caldo = q => q.quadro ? q.quadro.r / q.quadro.b : 0; if (!(caldo(T) >= 1.12 * caldo(N))) guai.push(`tramonto non caldo: ${caldo(T).toFixed(2)} contro ${caldo(N).toFixed(2)}`);
if (!(N.spalti && N.spalti.l <= 0.85 * G.spalti.l)) guai.push('spalti di notte chiari come di giorno');
if (!(G.srgb > 0)) guai.push('tela degli spalti non sRGB'); const tinta = q => q.spalti ? q.spalti.r / q.spalti.b : 0; if (!(tinta(G) >= 1.15 * tinta(O))) guai.push(`seggiolini lilla: rosso/blu ${tinta(G).toFixed(2)} contro ${tinta(O).toFixed(2)}`);
if (!(P.riflesso >= 1 && P.riflesso <= 16)) guai.push('riflesso del prato bagnato: ' + P.riflesso);
await b.close(); srv.close(); if (guai.length) { console.log('ROSSO:\n - ' + guai.join('\n - ')); process.exit(1); } console.log('VERDE'); process.exit(0);
