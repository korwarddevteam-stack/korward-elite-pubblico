/* Guardiano nebbia-2112 (giro hl2112, pezzo 23) — la nebbia si vede negli highlight e resta foschia illuminata.
   Prima la nebbia cominciava a 62 u: la camera di un highlight sta a 7-15 u dall'eroe e gli spalti a 40-70, quindi la nebbia non
   arrivava quasi mai nel quadro; e di sera aveva il blu notte della palette, che scuriva gli spalti invece di velarli.
   Misura sulla scena disegnata (render agganciato), notte, punizione forzata, corpi accesi, 412x915:
   - con nebbia: quota di nebbia sugli spalti piu' vicini alla camera fra quelli nel quadro (lineare near/far di THREE.Fog) >= 0,25,
     colore della nebbia grigio (luminanza >= 0,22 su 1, saturazione <= 0,25), porta avversaria leggibile (quota alla porta <= 0,45);
   - notte asciutta: la nebbia di sempre (near >= 60).
   Rosso: CPM_ROSSO=1 arma __CPM_NO_G2112V (nebbia di prima) e deve uscire 1. */
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let ok = true; const righe = [];
async function misura(wfx) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(page);
  await page.addInitScript(o => {
    window.__CPM_GLB = true; window.__CPM_TOD = 'night'; if (o.wfx) window.__CPM_WFX458 = o.wfx; if (o.rosso) window.__CPM_NO_G2112V = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (...a) { const r = new R(...a); const pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__S = s; window.__C = c; } return pr(s, c); }; return r; };
      W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5);
  }, { wfx, rosso: ROSSO });
  await openMatch(page, port, { skipLoadAll: true, name: 'Nebbia' }); await sleep(800);
  await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 40000 }).catch(() => {});
  await sleep(5000);
  const r = await page.evaluate(() => {
    const T = window.THREE, s = window.__S, c = window.__C; c.updateMatrixWorld(true); const f = s.fog; if (!f) return null;
    const q = (d) => Math.min(1, Math.max(0, (d - f.near) / (f.far - f.near)));
    /* spalti: i seggiolini/gradoni di buildStadium nel quadro; si prende il punto del riquadro piu' vicino alla camera */
    let dSp = null; const box = new T.Box3(), v = new T.Vector3(), cp = c.position;
    const frus = new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse));
    s.traverse(o => { if (!o.isMesh || !o.visible || !o.geometry) return; let p = o, sr = false; for (; p; p = p.parent) if (p.name === 'stadiumRoot732') sr = true; if (!sr) return;
      box.setFromObject(o); if (box.max.y < 3 || !frus.intersectsBox(box)) return; const sz = box.getSize(v); if (sz.x < 8 && sz.z < 8) return;
      box.clampPoint(cp, v); const d = v.distanceTo(cp); if (Math.abs(v.x) < 52 && Math.abs(v.z) < 35) return; if (dSp == null || d < dSp) dSp = d; });
    const porta = Math.min(new T.Vector3(48.6, 1.2, 0).distanceTo(cp), new T.Vector3(-48.6, 1.2, 0).distanceTo(cp));
    const col = f.color, hsl = {}; col.getHSL(hsl); const lum = 0.2126 * col.r + 0.7152 * col.g + 0.0722 * col.b;
    return { near: f.near, far: f.far, dSp: dSp && +dSp.toFixed(1), qSp: dSp != null ? +q(dSp).toFixed(2) : null, porta: +porta.toFixed(1), qPorta: +q(porta).toFixed(2), lum: +lum.toFixed(3), sat: +hsl.s.toFixed(2) };
  });
  await page.close(); return r;
}
try {
  const n = await misura('fog');
  const buono = n && n.qSp >= 0.25 && n.lum >= 0.22 && n.sat <= 0.25 && n.qPorta <= 0.45; if (!buono) ok = false;
  righe.push(`notte+nebbia: near ${n && n.near} far ${n && n.far} · spalti a ${n && n.dSp} u → nebbia ${n && n.qSp} (>= 0,25) · porta a ${n && n.porta} u → ${n && n.qPorta} (<= 0,45) · colore luminanza ${n && n.lum} (>= 0,22) saturazione ${n && n.sat} (<= 0,25) → ${buono ? 'ok' : 'NO'}`);
  const a = await misura(null);
  const b2 = a && a.near >= 60; if (!b2) ok = false;
  righe.push(`notte asciutta: near ${a && a.near} far ${a && a.far} → ${b2 ? 'ok' : 'NO'}`);
} finally { await b.close(); srv.close(); }
for (const r of righe) console.log('  ' + r);
console.log(`nebbia-2112 [${ROSSO ? 'rosso' : 'verde'}]: ${ok ? 'VERDE — la nebbia vela gli spalti dell\'highlight e lascia leggere la porta' : 'ROSSO — nebbia invisibile negli highlight o scura'}`);
process.exit(ok ? 0 : 1);
