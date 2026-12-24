#!/usr/bin/env node
/* [PO-941] GUARDIANO colore della coppa della parata: la coppa deve leggersi ORO (tinta calda satura), non crema. Misura sui pixel del
   fotogramma disegnato (corpi accesi, 412x915): nel riquadro attorno alla coppa, mediana della saturazione HSV dei pixel chiari. Rosso: __CPM_NO_G941.
   Uso: node coppa-oro-941.mjs [cartella-foto]  */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
process.env.CPM_CHROME ||= '/opt/pw-browsers/chromium';
const dir = process.argv[2]; const SOGLIA = +(process.env.CPM_SAT941 || 0.45);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser(); let rossoVero = false; const out = {};
for (const rosso of [false, true]) {
  const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p);
  await p.addInitScript(r => { if (r) window.__CPM_NO_G941 = window.__CPM_NO_G1750 = 1;/* [giro 1750] la coppa cesellata copre quella del 941: il crema di allora si vede con tutt'e due gli interruttori */ }, rosso);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded', timeout: 120000 });
  await p.waitForFunction(() => typeof window.__CPM_PARATA198_C === 'function', null, { timeout: 120000 });
  await p.evaluate(() => { document.body.innerHTML = '<div id="parata" style="position:fixed;inset:0"></div>';
    const club = { id: 'mar', n: 'FC Marseille', a: 'MAR', p: 80, c: '#e6e6e6', c2: '#9fd8f0', nat: '🇫🇷', lg: 'Ligue' };
    ReactDOM.createRoot(document.getElementById('parata')).render(React.createElement(window.__CPM_PARATA198_C, { club, euroWin: false, avatarId: 0, heroNum: 10 })); });
  await p.waitForFunction(() => window.__CPM_PARATA && (window.__CPM_PARATA.cg23 || 0) >= 8 && window.__CPM_PARATA.cup, null, { timeout: 180000 });
  const sats = []; let best = null;
  for (let i = 0; i < 24; i++) { await sleep(900);
    const r = await p.evaluate(() => { const P = window.__CPM_PARATA, cam = P.cam, V = THREE.Vector3; P.cup.updateMatrixWorld(true);
      const bb = new THREE.Box3().setFromObject(P.cup._spin429); const v = new V(); let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, z = 0;
      for (const X of [bb.min.x, bb.max.x]) for (const Y of [bb.min.y, bb.max.y]) for (const Z of [bb.min.z, bb.max.z]) { v.set(X, Y, Z).project(cam); z = Math.max(z, v.z);
        const sx = (v.x + 1) / 2 * innerWidth, sy = (1 - v.y) / 2 * innerHeight; x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
      return { x0, y0, x1, y1, z, px: y1 - y0 }; });
    if (r.z > 1 || r.px < 14 || r.x0 < 0 || r.x1 > 412 || r.y0 < 0 || r.y1 > 915) continue;
    const clip = { x: r.x0, y: r.y0, width: r.x1 - r.x0, height: r.y1 - r.y0 };
    const png = await p.screenshot({ clip });
    await p.evaluate(() => { window.__CPM_PARATA.cup._spin429.visible = false; }); await sleep(80);
    const png2 = await p.screenshot({ clip });
    await p.evaluate(() => { window.__CPM_PARATA.cup._spin429.visible = true; });
    const px = await p.evaluate(async ([d1, d2]) => { const L = async d => { const im = new Image(); im.src = d; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0); return x.getImageData(0, 0, c.width, c.height).data; };
      const a = await L(d1), o = await L(d2); const s = []; for (let i = 0; i < a.length; i += 4) { const R = a[i], G = a[i + 1], B = a[i + 2];
        if (Math.abs(R - o[i]) + Math.abs(G - o[i + 1]) + Math.abs(B - o[i + 2]) < 60) continue; const mx = Math.max(R, G, B), mn = Math.min(R, G, B); if (mx > 90) s.push((mx - mn) / mx); }
      s.sort((u, v) => u - v); return { n: s.length, med: s.length ? s[s.length >> 1] : 0 }; }, ['data:image/png;base64,' + png.toString('base64'), 'data:image/png;base64,' + png2.toString('base64')]);
    if (px.n >= 25) { sats.push(px.med); if (!best || px.n > best.n) best = { n: px.n, png, med: px.med, px: r.px }; } }
  sats.sort((u, v) => u - v); const med = sats.length ? sats[sats.length >> 1] : 0;
  out[rosso ? 'rosso' : 'verde'] = { campioni: sats.length, satMediana: +med.toFixed(3) };
  if (dir && best) { fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(`${dir}/coppa-${rosso ? 'prima' : 'dopo'}.png`, best.png); }
  await p.close(); }
await b.close(); srv.close(); console.log(JSON.stringify(out));
const ok = out.verde.campioni >= 3 && out.verde.satMediana >= SOGLIA && out.rosso.campioni >= 3 && out.rosso.satMediana < SOGLIA;
console.log(ok ? 'coppa-oro-941: VERDE (oro) · rosso mostra il crema' : 'coppa-oro-941: ROSSO'); process.exit(ok ? 0 : 1);
