/* [giro 1706 PO-1933 «gli highlights devono dire WOW»] LA PIOGGIA SI VEDE NEL QUADRO, E COSTA UN DISEGNO SOLO.
   Nella scena 13, di notte sotto la pioggia, la stessa inquadratura si disegna due volte, con e senza gli oggetti del meteo, e si contano
   i pixel che cambiano (cielo/spalti = meta' alta, erba = meta' bassa). VERDE: pioggia visibile sopra e sotto, mai una coltre (tetto),
   un solo disegno del meteo, shader compilato. ROSSO (__CPM_NO_G1706): i vecchi punti, sotto la soglia o con due disegni.
   Qualita' ridotta: meta' gocce e nessuno schizzo. Uso: npm run pioggia-1706 */
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let ok = true;
const misura = async (rosso, ridotta) => {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(page); const err = [];
  page.on('console', m => { if (/shader|program|GLSL/i.test(m.text()) && m.type() === 'error') err.push(m.text().slice(0, 160)); });
  await page.addInitScript(o => {
    window.__CPM_GLB = true; window.__CPM_TOD = 'night'; window.__CPM_WFX458 = 'rain'; if (o.rosso) window.__CPM_NO_G1706 = 1; if (o.ridotta) window.__CPM_QUAL1632 = 'ridotta';
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a), pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera && s.children.length > 40) { window.__S = s; window.__C = c; window.__R = r; window.__PR = pr; } return pr(s, c); }; return r; };
      W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5);
  }, { rosso, ridotta });
  await openMatch(page, port, { skipLoadAll: true, name: 'Pioggia' }); await sleep(800);
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }).catch(() => {});
  await sleep(4000);
  const L = [];
  for (let k = 0; k < 3; k++) { L.push(await page.evaluate(() => {
    const T = window.THREE, s = window.__S, c = window.__C, r = window.__R, M = []; if (!s) return null; s.traverse(o => { if (o.userData && o.userData.meteo2112 && o.visible) M.push(o); });
    const w = 206, h = 456, rt = new T.WebGLRenderTarget(w, h), A = new Uint8Array(w * h * 4), B = new Uint8Array(w * h * 4), leggi = q => { r.setRenderTarget(rt); window.__PR(s, c); r.readRenderTargetPixels(rt, 0, 0, w, h, q); r.setRenderTarget(null); };
    leggi(A); M.forEach(o => { o.visible = false; }); leggi(B); M.forEach(o => { o.visible = true; }); rt.dispose();
    let su = 0, giu = 0; for (let i = 0; i < w * h; i++) if (Math.max(Math.abs(A[i * 4] - B[i * 4]), Math.abs(A[i * 4 + 1] - B[i * 4 + 1]), Math.abs(A[i * 4 + 2] - B[i * 4 + 2])) > 8) (i >= w * h / 2 ? su++ : giu++);
    return { su: +(200 * su / (w * h)).toFixed(2), giu: +(200 * giu / (w * h)).toFixed(2), disegni: M.length, w: window.__CPM_G1706W || null };
  })); await sleep(900); }
  await page.close(); const med = k => L.map(l => l ? l[k] : 0).sort((x, y) => x - y)[1];
  return { su: med('su'), giu: med('giu'), disegni: med('disegni'), w: L[2] && L[2].w, err };
};
try {
  const v = await misura(false, false), d = await misura(false, true), r = await misura(true, false);
  const buono = m => m.su >= 1.5 && m.giu >= 1.5 && m.su <= 15 && m.giu <= 15 && m.disegni === 1 && !m.err.length;
  console.log('  verde  ', JSON.stringify(v)); console.log('  ridotta', JSON.stringify(d)); console.log('  rosso  ', JSON.stringify(r));
  if (!buono(v)) { ok = false; console.log('✗ pioggia: sopra e sotto fra 1,5% e 15% dei pixel, un disegno, nessun errore di shader'); }
  if (!(d.w && v.w && d.w.schizzi === 0 && d.w.gocce <= v.w.gocce * 0.55)) { ok = false; console.log('✗ qualita\' ridotta: meta\' gocce e niente schizzi'); }
  if (buono(r)) { ok = false; console.log('✗ il rosso non cade'); }
} finally { await b.close(); srv.close(); }
console.log(ok ? '✅ pioggia-1706 verde' : '❌ pioggia-1706 ROSSO'); process.exit(ok ? 0 : 1);
