#!/usr/bin/env node
/* [giro 2197 · PO-2424] GUARDIANO DELLA MAPPA DELLE OMBRE RIFATTA SOLO QUANDO SERVE. Banco, corpi accesi.
   Telefono 412x915 (corpi senza ombra): si forzano piu' highlight e, a gioco che corre, piu' volte si disegna lo stesso fotogramma due
   volte di fila col disegno principale del gioco (__CPM_DIS1525): prima com'e' (mappa delle ombre tenuta), poi con __CPM_NO_G2197 (mappa
   rifatta da three). A: i pixel letti sono identici in tutte le prove. B: la mappa si rifa' in meno di un fotogramma su 5.
   PC 1280x800 (i corpi fanno ombra): A uguale; la mappa si rifa' a ogni fotogramma (niente cambia).
   ROSSO (CPM_ROSSO2197=1): __CPM_NO_G2197 acceso da subito, B deve cadere (testimone fermo, mappa rifatta sempre). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO2197 === '1', SCENE = [14, 50, 79, 161];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const braccio = async (vp, nome) => {
  const { page } = await apriPartita780(b, port, { name: 'Ombre2197' }, { pagina: { viewport: vp, deviceScaleFactor: 1 }, prepara: async p => {
    await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; if (r) window.__CPM_NO_G2197 = 1;
      const iv = setInterval(() => { if (!window.THREE || !THREE.WebGLRenderer) return; clearInterval(iv); const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const RR = r.render.bind(r); r.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) { window.__R2197 = r; window.__SC2197 = sc; } return RR(sc, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 2); }, ROSSO); } });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0 && window.__CPM_DIS1525 && window.__R2197, null, { timeout: 120000 }).catch(() => {});
  let prove = 0, diverse = 0, ombre = 0; const o0 = await page.evaluate(() => window.__CPM_O2197 || null);
  for (const gi of SCENE) { await page.evaluate(g => { try { window.__CPM_FORCE_SIT(g, true); } catch (e) {} }, gi);
    for (let k = 0; k < 4; k++) { await sleep(1500); const r = await page.evaluate(() => { const R = window.__R2197, gl = R.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, a = new Uint8Array(W * H * 4), c = new Uint8Array(W * H * 4);
        const prima = window.__CPM_NO_G2197; window.__CPM_DIS1525(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, a); window.__CPM_NO_G2197 = 1; window.__CPM_DIS1525(); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, c); const sc = window.__SC2197, mov = []; if (sc) sc.traverse(o => { if (o.castShadow && o.isMesh) mov.push(o); }); for (const o of mov) o.castShadow = false; window.__CPM_DIS1525(); const e = new Uint8Array(W * H * 4); gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, e); for (const o of mov) o.castShadow = true; window.__CPM_DIS1525(); window.__CPM_NO_G2197 = prima;
        let ov = 0; for (let i = 0; i < a.length; i++) if (c[i] !== e[i]) ov++;
        let d = 0; for (let i = 0; i < a.length; i++) if (a[i] !== c[i]) d++; let nz = 0; for (let i = 0; i < a.length; i += 4) if (a[i] | a[i + 1] | a[i + 2]) nz++; return { d, nz, ov }; });
      prove++; if (r.d) diverse++; if (r.ov > 50) ombre++; if (r.nz < 1000) prove--; } }
  const o1 = await page.evaluate(() => window.__CPM_O2197 || null); await page.close();
  const fot = o1 && o0 ? o1.fot - o0.fot : (o1 ? o1.fot : 0), rif = o1 && o0 ? o1.rifatte - o0.rifatte : (o1 ? o1.rifatte : 0);
  console.log(`${nome}: prove ${prove} · con ombre nel quadro ${ombre} · con pixel diversi ${diverse} · fotogrammi ${fot} · mappa rifatta ${rif}${o1 ? ' · corpi che fanno ombra ' + o1.dinamici : ''}`);
  return { prove, diverse, ombre, fot, rif, pe };
};
let esito = false;
try {
  const T = await braccio({ width: 412, height: 915 }, 'telefono'); const P = ROSSO ? null : await braccio({ width: 1280, height: 800 }, 'PC');
  const okA = T.prove >= 12 && T.diverse === 0 && T.ombre >= 3 && (!P || (P.prove >= 12 && P.diverse === 0)), okB = T.fot >= 20 && T.rif < T.fot / 5, err = T.pe.concat(P ? P.pe : []);
  if (err.length) console.log('errori pagina:', err.slice(0, 3).join(' | '));
  esito = ROSSO ? (!okB && T.diverse === 0 && !err.length) : (okA && okB && !err.length);
} catch (e) { console.log('errore:', String(e.message || e).slice(0, 200)); }
console.log(ROSSO ? (esito ? '✅ PASS ombre-2197 rosso: col giro spento la mappa si rifa\' sempre' : '❌ FAIL ombre-2197 rosso: il guardiano non separa')
  : (esito ? '✅ PASS ombre-2197: stessi pixel, mappa delle ombre rifatta di rado sul telefono' : '❌ FAIL ombre-2197'));
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
