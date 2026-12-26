#!/usr/bin/env node
/* [giro 3058 guardiano · PO-3285 «spingi sulle ottimizzazioni»] La prova della scheda grafica sotto l'attesa disegna sullo schermo (un angolo 4x4),
   non su un bersaglio a parte: cosi' la prima azione 3D trova i disegni gia' pronti per il suo formato (misurato col robot a tocchi veri: primo
   fotogramma della prima azione 1,4-2,1 s -> 0,6 s, attesa uguale).
   VERDE: almeno 5 pezzi della prova sullo schermo; finita la prova riquadro intero e ritaglio spento; mai un pezzo sullo schermo a gioco cominciato;
   il primo 3D dopo l'attesa e' pieno (angoli e centro della tela disegnati). ROSSO (__CPM_NO_G3058): 0 pezzi sullo schermo, immagine piena lo stesso.
   Carriera vera, GLB accesi. Uso: npm run prova-schermo-3058 (due bracci). */
import fs from 'fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url)));
const srv = await startServer(), port = srv.address().port, b = await launchBrowser(); let tutto = true;
for (const rosso of [false, true]) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }), page = await ctx.newPage(); await installCdnRoutes(page); const pe = []; page.on('pageerror', e => pe.push(e.message));
  await page.addInitScript(([s, r]) => { window.__CPM_GLB = true; window.__CPM_COMEVERO703 = 1; window.__CPM_SIM_NAT = 1; window.__CPM_WALKTEST74 = 1; if (r) window.__CPM_NO_G3058 = 1; localStorage.setItem('cpm-v3', JSON.stringify(s));
    /* stato della tela letto DENTRO il disegno: riquadro, ritaglio, pixel (prima che il browser svuoti la tela) */
    const P = WebGL2RenderingContext.prototype, V = P.viewport, H = window.__H3058 = { tardi: 0, foto: null, vp: null };
    const R = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => R(ts => { const p = window.__CPM_W3058 ? window.__CPM_W3058.schermo : 0; cb(ts); try {
      const ph = (window.__CPM_PHASE && window.__CPM_PHASE()) || ''; if (window.__CPM_W3058 && window.__CPM_W3058.schermo > p && /^(playing|hl_|ended)/.test(ph)) H.tardi++;
      if (ph === 'walkout' && !document.querySelector('[data-cpm="attesa703"]') && H.gl && !(H.foto && H.foto.pieni === 9)) { const gl = H.gl, w = gl.drawingBufferWidth, h = gl.drawingBufferHeight, px = new Uint8Array(4); let pieni = 0;
        gl.bindFramebuffer(gl.FRAMEBUFFER, null); for (const x of [.1, .5, .9]) for (const y of [.1, .5, .9]) { gl.readPixels(w * x | 0, h * y | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (px[0] + px[1] + px[2] > 12) pieni++; }
        if (pieni) { H.foto = { pieni }; H.vp = [...gl.getParameter(gl.VIEWPORT)]; H.sc = gl.isEnabled(gl.SCISSOR_TEST); H.dim = [w, h]; } } } catch (e) {} });
    const L = P.linkProgram; P.linkProgram = function (p) { if (this.canvas && this.canvas.width > 200) H.gl = this; return L.call(this, p); }; }, [save, rosso]);
  await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => { const r = document.getElementById('root'); return r && r.children.length > 0; }, null, { timeout: 60000 }); await sleep(1200);
  try { await page.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {}
  await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 20000 }).catch(() => {}); await sleep(2500);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
  /* tocchi del giocatore: pre-partita, formazioni, ingresso in campo; la prova gira sotto il velo dell'attesa (non col percorso corto di cpmtest) */
  for (let k = 0; k < 200; k++) { const f = await page.evaluate(() => { const ph = (window.__CPM_PHASE && window.__CPM_PHASE()) || ''; if (/^(walkout|playing|hl_)/.test(ph)) return ph;
    const x = [...document.querySelectorAll('button')].find(b => b.offsetParent !== null && /Gioca la partita|Vedi le formazioni|Ingresso in campo/.test(b.textContent || '')); if (x) x.click(); return ''; }); if (f) break; await sleep(600); }
  await page.waitForFunction(() => { const h = window.__H3058; return h.foto && h.foto.pieni === 9; }, null, { timeout: 60000 }).catch(() => {}); await sleep(1000);
  const r = await page.evaluate(() => { const h = window.__H3058; return { w: window.__CPM_W3058, tardi: h.tardi, foto: h.foto, vp: h.vp, sc: h.sc, dim: h.dim, prove: window.__CPM_PROVA16, fase: window.__CPM_PHASE() }; });
  const giud = !!(r.w && (r.prove || []).length && r.foto), pieno = giud && r.foto.pieni >= 7 && !r.sc && r.vp[2] === r.dim[0] && r.vp[3] === r.dim[1];
  const ok = giud && pieno && !r.tardi && !pe.length && (rosso ? r.w.schermo === 0 && r.w.fuori >= 5 : r.w.schermo >= 5); tutto = tutto && ok;
  console.log(ok ? '✓' : '✗', rosso ? 'rosso' : 'verde', giud ? '' : 'NON GIUDICATO', JSON.stringify(r), pe[0] || ''); await ctx.close();
}
await b.close(); srv.close(); console.log(tutto ? '✅ prova-schermo-3058 VERDE' : '❌ prova-schermo-3058 ROSSO'); process.exit(tutto ? 0 : 1);
