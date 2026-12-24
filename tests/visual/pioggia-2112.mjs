/* Guardiano pioggia-2112 (giro hl2112, pezzo 21) — la pioggia e la neve SI VEDONO negli highlight.
   Prima le gocce stavano sparse su tutto lo stadio (una ogni 1.200 u³) e nel quadro di un highlight, entro 25 u dalla camera,
   ne cadevano 0-2: da vicino la scena era asciutta. Ora una cortina segue la camera (src/12, 'cortina2112').
   Misura indipendente dal testimone: dalla scena disegnata (render agganciato), le particelle meteo (userData.meteo2112)
   dentro il quadro e a meno di 25 u dalla camera, in una punizione forzata di notte con corpi accesi; e nessuna a meno di
   2 u dall'obiettivo (il fiocco «grosso come un pugno» del 6.3.3). Tre letture per meteo, si giudica la mediana.
   Verde: pioggia >= 25 e neve >= 15 nel quadro, nessuna sotto 2 u. Costo: tempo medio di render.call con/senza cortina (dichiarato).
   Rosso: CPM_ROSSO=1 arma __CPM_NO_G2112T (cortina spenta) e deve uscire 1. Corpi accesi, 412x915. */
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
import { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1';
const SOGLIA = { rain: 25, snow: 15 };
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let ok = true; const righe = [];
try {
  for (const wfx of ['rain', 'snow']) {
    const page = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }); await installCdnRoutes(page);
    await page.addInitScript(o => {
      window.__CPM_GLB = true; window.__CPM_TOD = 'night'; window.__CPM_WFX458 = o.wfx; window.__CPM_NO_G1706 = 1; /* [giro 1706] qui si giudicano i punti del pezzo 21 (neve, e pioggia quando il 1706 e' spento); la pioggia nuova la giudica pioggia-1706 */ if (o.rosso) window.__CPM_NO_G2112T = 1;
      window.__RT = [];
      const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer || T.WebGLRenderer.__v) return; clearInterval(iv); const R = T.WebGLRenderer;
        const W = function (...a) { const r = new R(...a); const pr = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__S = s; window.__C = c; const t0 = performance.now(); const x = pr(s, c); if (window.__RT.length < 400) window.__RT.push(performance.now() - t0); return x; } return pr(s, c); }; return r; };
        W.prototype = R.prototype; W.__v = 1; T.WebGLRenderer = W; }, 5);
    }, { wfx, rosso: ROSSO });
    await openMatch(page, port, { skipLoadAll: true, name: 'Pioggia' }); await sleep(800);
    await page.evaluate(() => window.__CPM_FORCE_SIT(13, true));
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 40000 }).catch(() => {});
    await sleep(6000);
    const letture = [];
    for (let k = 0; k < 3; k++) {
      await page.evaluate(() => { window.__RT.length = 0; });
      await sleep(1500);
      letture.push(await page.evaluate(() => {
        const T = window.THREE, s = window.__S, c = window.__C; if (!s || !c) return null; c.updateMatrixWorld(true);
        let n = 0, vicine = 0, tot = 0; const v = new T.Vector3();
        s.traverse(o => { if (!o.isPoints || !o.visible || !(o.userData && o.userData.meteo2112)) return; const a = o.geometry.attributes.position; tot += a.count;
          for (let i = 0; i < a.count; i++) { v.set(a.getX(i), a.getY(i), a.getZ(i)).applyMatrix4(o.matrixWorld); const d = v.distanceTo(c.position); v.project(c);
            if (v.z < 1 && Math.abs(v.x) <= 1 && Math.abs(v.y) <= 1) { if (d < 25) n++; if (d < 2) vicine++; } } });
        const rt = window.__RT.slice().sort((x, y) => x - y); return { n, vicine, tot, rt: rt.length ? +rt[rt.length >> 1].toFixed(1) : null };
      }));
    }
    const ns = letture.map(l => l ? l.n : 0).sort((x, y) => x - y), med = ns[1];
    const vic = Math.max(...letture.map(l => l ? l.vicine : 0));
    const buono = med >= SOGLIA[wfx] && vic === 0;
    if (!buono) ok = false;
    righe.push(`${wfx}: nel quadro (<25 u) ${ns.join('/')} → mediana ${med} (soglia ${SOGLIA[wfx]}) · sotto 2 u ${vic} · particelle ${letture[0] && letture[0].tot} · render mediano ${letture.map(l => l && l.rt).join('/')} ms → ${buono ? 'ok' : 'NO'}`);
    await page.close();
  }
} finally { await b.close(); srv.close(); }
for (const r of righe) console.log('  ' + r);
console.log(`pioggia-2112 [${ROSSO ? 'rosso' : 'verde'}]: ${ok ? 'VERDE — pioggia e neve si vedono nel quadro dell\'highlight' : 'ROSSO — meteo invisibile da vicino'}`);
process.exit(ok ? 0 : 1);
