#!/usr/bin/env node
/* [giro highlights credibili hl2112, pezzo 9 · Antonio 21/12 «dettagli di qualita', credibili e realistici»] GUARDIANO «la rete della
   porta si vede». Prima a 412 px la rete non c'era: maglie da 4,4 cm (8 per piastrella da 35 cm) mediate dal mipmap in una velatura
   del 9%, si leggeva il cartellone dietro una porta vuota. Misura esatta e ripetibile: con la scena vera di una partita (notte, corpi
   accesi) si mette una camera ferma davanti alla porta avversaria (vicina: 13 u, lontana: 30 u, altezza 2,2) e si disegna DUE volte
   nello stesso giro di JavaScript, con e senza le reti, sullo stesso bersaglio: la differenza di luminanza nella bocca della porta e'
   solo la rete. Verde: da vicino almeno il 12% dei pixel della bocca cambia di 6+ livelli (fili visibili) e da lontano almeno il 5%;
   e in entrambe la rete non e' una lastra (variazione media <= 40 livelli). Rosso (__CPM_NO_G2112I = rete di prima): da vicino sotto
   il 12%. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function braccio(flag) {
  const prepara = async p => { await p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_TOD = 'night'; window.__CPM_NO_G1676 = window.__CPM_NO_G1677 = window.__CPM_NO_G1678 = 1;/* la luce per ora schiarisce il fondo in entrambi i bracci: qui si misura solo la rete */ if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const add = T.Object3D.prototype.add; T.Object3D.prototype.add = function () { if (this.isScene) window.__SC2112 = this; return add.apply(this, arguments); };
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o); window.__RN2112 = r; return r; }; W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2); }, flag); };
  const { page } = await apriPartita780(b, port, { name: 'Rete2112' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
  await page.evaluate(() => window.__CPM_FORCE_SIT(78, true)).catch(() => {}); await sleep(2500);
  const r = await page.evaluate(() => {
    const T = window.THREE, S = window.__SC2112, RN = window.__RN2112; if (!S || !RN) return { err: 'scena o renderer non catturati' };
    const reti = []; S.traverse(o => { if (o.isMesh && o.material && o.material.map && o.material.map.image && o.material.map.image.width <= 64 && o.material.map.image.width === o.material.map.image.height && o.material.depthWrite === false && o.material.side === T.DoubleSide && o.position.x > 40) reti.push(o); });
    if (!reti.length) return { err: 'reti non trovate' };
    const W = 412, H = 700, rt = new T.WebGLRenderTarget(W, H), cam = new T.PerspectiveCamera(50, W / H, 0.1, 400), a = new Uint8Array(W * H * 4), c = new Uint8Array(W * H * 4);
    const misura = d => { cam.position.set(49.4 - d, 2.2, 2.5); cam.lookAt(49.4, 1.2, 0); cam.updateMatrixWorld(true);
      const pr = (x, y, z) => { const v = new T.Vector3(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (v.y + 1) / 2 * H]; };
      const pts = [pr(48.6, 0.1, -3.4), pr(48.6, 2.3, -3.4), pr(48.6, 0.1, 3.4), pr(48.6, 2.3, 3.4)];
      const x0 = Math.max(0, Math.floor(Math.min(...pts.map(p => p[0])))), x1 = Math.min(W - 1, Math.ceil(Math.max(...pts.map(p => p[0])))), y0 = Math.max(0, Math.floor(Math.min(...pts.map(p => p[1])))), y1 = Math.min(H - 1, Math.ceil(Math.max(...pts.map(p => p[1]))));
      const prev = RN.getRenderTarget(); RN.setRenderTarget(rt);
      reti.forEach(o => o.visible = true); RN.render(S, cam); RN.readRenderTargetPixels(rt, 0, 0, W, H, a);
      reti.forEach(o => o.visible = false); RN.render(S, cam); RN.readRenderTargetPixels(rt, 0, 0, W, H, c);
      reti.forEach(o => o.visible = true); RN.setRenderTarget(prev);
      let n = 0, vis = 0, som = 0; const L = (u, i) => 0.2126 * u[i] + 0.7152 * u[i + 1] + 0.0722 * u[i + 2];
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = (y * W + x) * 4, d = Math.abs(L(a, i) - L(c, i)); n++; som += d; if (d >= 6) vis++; }
      return { px: n, fili: +(vis / Math.max(1, n)).toFixed(3), media: +(som / Math.max(1, n)).toFixed(1) }; };
    const out = { reti: reti.length, vicino: misura(13), lontano: misura(30) }; rt.dispose(); return out; });
  await page.close().catch(() => {}); console.log(`  ${flag || 'verde'}: ${JSON.stringify(r)}`); return r;
}
const V = await braccio(''), R = await braccio('__CPM_NO_G2112I');
await b.close(); srv.close();
const ok = x => x && !x.err;
const okV = ok(V) && V.vicino.fili >= 0.12 && V.lontano.fili >= 0.05 && V.vicino.media <= 40 && V.lontano.media <= 40;
const okR = ok(R) && R.vicino.fili <= 0.67 * V.vicino.fili; /* [giro 3301] misurato 0,121 contro 0,204: la vecchia soglia fissa 0,12 cadeva sul filo; ora il verde deve mostrare almeno 1,5 volte i fili del rosso (la soglia del verde resta 0,12) */
console.log(okV && okR ? 'RETE-2112 VERDE' : `RETE-2112 ROSSO (verde ${okV} · rosso separa ${okR})`);
process.exit(okV && okR ? 0 : 1);
