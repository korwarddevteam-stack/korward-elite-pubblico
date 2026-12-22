/* Guardiano bagnato-2112 (giro hl2112, pezzo 22) — sotto la pioggia il prato specchia i riflettori.
   Il prato e' Lambert, senza riflesso: bagnato voleva dire solo «piu' scuro». Ora con pioggia o temporale un velo additivo
   ('bagnato2112', src/12) disegna le strisce di riflesso delle testate dei riflettori e una lucentezza di taglio.
   Misura sulla scena disegnata (render agganciato): stessa camera ferma, render con e senza il velo, differenza di luminosita'
   dei pixel. Notte e pioggia, quattro camere da regia: la striscia c'e' (99,9° percentile della differenza >= 25 su 255 in almeno
   una camera) e non e' una foschia (differenza media <= 6 in ogni camera). Notte asciutta: nessun velo.
   Rosso: CPM_ROSSO=1 arma __CPM_NO_G2112U (velo spento) e deve uscire 1. Corpi accesi, 412x915. */
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const CAMS = [{ x: -10, y: 9, z: 40, lx: 10, ly: 0, lz: 0 }, { x: 0, y: 12, z: -42, lx: 20, ly: 0, lz: 10 }, { x: 30, y: 10, z: 30, lx: 0, ly: 0, lz: -10 }, { x: -35, y: 8, z: -20, lx: 10, ly: 0, lz: 15 }];
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let ok = true; const righe = [];
async function apri(wfx) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(page);
  await page.addInitScript(o => {
    window.__CPM_GLB = true; window.__CPM_TOD = 'night'; if (o.wfx) window.__CPM_WFX458 = o.wfx; if (o.rosso) window.__CPM_NO_G2112U = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a); window.__R = r; const pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__S = s; window.__C = c; } return pr(s, c); }; return r; };
      W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5);
  }, { wfx, rosso: ROSSO });
  await openMatch(page, port, { skipLoadAll: true, name: 'Bagnato' }); await sleep(800);
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 40000 }).catch(() => {});
  await sleep(5000); return page;
}
try {
  const page = await apri('rain');
  const esiti = await page.evaluate((cams) => {
    const T = window.THREE, s = window.__S, r = window.__R, c0 = window.__C; const out = [];
    let velo = null; s.traverse(o => { if (o.name === 'bagnato2112') velo = o; });
    const W = 206, H = 458; const rt = new T.WebGLRenderTarget(W, H); const a = new Uint8Array(W * H * 4), bb = new Uint8Array(W * H * 4);
    const cam = c0.clone(); cam.aspect = W / H; cam.updateProjectionMatrix();
    const prt = (buf) => { r.setRenderTarget(rt); r.clear(); r.render(s, cam); r.readRenderTargetPixels(rt, 0, 0, W, H, buf); r.setRenderTarget(null); };
    for (const k of cams) {
      cam.position.set(k.x, k.y, k.z); cam.lookAt(k.lx, k.ly, k.lz); cam.updateMatrixWorld(true);
      if (velo) velo.visible = true; prt(a); if (velo) velo.visible = false; prt(bb); if (velo) velo.visible = true;
      const d = []; let sum = 0; for (let i = 0; i < W * H; i++) { const j = i * 4; const v = Math.max(0, (a[j] + a[j + 1] + a[j + 2] - bb[j] - bb[j + 1] - bb[j + 2]) / 3); d.push(v); sum += v; }
      d.sort((x, y) => x - y); out.push({ p999: +d[Math.floor(d.length * 0.999)].toFixed(1), media: +(sum / d.length).toFixed(2) });
    }
    rt.dispose(); return { velo: !!velo, test: window.__CPM_BAGNATO2112 || null, out };
  }, CAMS);
  await page.close();
  const strisce = esiti.velo && esiti.out.some(o => o.p999 >= 25), nebbia = esiti.out.some(o => o.media > 6);
  const buono = strisce && !nebbia; if (!buono) ok = false;
  righe.push(`notte+pioggia: velo ${esiti.velo} · luci ${esiti.test && esiti.test.luci} · camere ${esiti.out.map(o => `p99,9 ${o.p999} media ${o.media}`).join(' | ')} → ${buono ? 'ok' : 'NO'}`);
  const p2 = await apri(null);
  const asc = await p2.evaluate(() => { let v = false; window.__S.traverse(o => { if (o.name === 'bagnato2112') v = true; }); return v; }); await p2.close();
  if (asc) ok = false; righe.push(`notte asciutta: velo ${asc} → ${asc ? 'NO' : 'ok'}`);
} finally { await b.close(); srv.close(); }
for (const r of righe) console.log('  ' + r);
console.log(`bagnato-2112 [${ROSSO ? 'rosso' : 'verde'}]: ${ok ? 'VERDE — il prato bagnato specchia i riflettori, senza foschia' : 'ROSSO — prato bagnato senza riflessi (o foschia)'}`);
process.exit(ok ? 0 : 1);
