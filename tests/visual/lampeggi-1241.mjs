#!/usr/bin/env node
/* [giro 1241 · PO-1468, Antonio 22/12 «nell'infermeria ci sono degli oggetti che lampeggiano sul muro»] SONDA/GUARDIANO DEL LAMPEGGIO VISTO.
   Monta la scena sul banco (412 px, riquadro vero), aspetta CPM_WAIT ms, scatta NF foto ravvicinate mentre la carrellata va avanti e conta i pixel
   che LAMPEGGIANO: cambiano di oltre SOGLIA in luminanza da una foto alla successiva e tornano indietro in quella dopo (A→B→A), cosa che il moto
   lento della camera non fa (scorre, non torna). Stampa la quota di pixel lampeggianti per foto e il riquadro dove stanno; con CPM_FOTO=1 salva
   la mappa dei lampeggi in out/lampeggi-1241/<scena>-mappa.png.
   Uso: node lampeggi-1241.mjs infermeria[,fisio...] · CPM_FLAGS='{"__CPM_NO_G1241":1}' · CPM_MAX=<quota per mille> giudica (esce 1 sopra). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const OUT = new URL('./out/lampeggi-1241/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const NF = +(process.env.CPM_NF || 16), SOGLIA = 40, WAIT = +(process.env.CPM_WAIT || 9000), MAX = process.env.CPM_MAX != null ? +process.env.CPM_MAX : null;
const scelte = (process.argv[2] || 'infermeria').split(',');
const srv = await startServer(); const b = await launchBrowser(); let ok = true;
for (const nome of scelte) { const [comp, props, alto] = SCENE[nome];
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
  if (process.env.CPM_FLAGS) await page.addInitScript(f => Object.assign(window, f), JSON.parse(process.env.CPM_FLAGS));
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([c, p, h]) => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'banco1241'; el.style.cssText = `position:fixed;left:0;top:0;width:412px;height:${h}px;overflow:hidden;background:#000`; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(eval(c), p)); }, [comp, props, alto]);
  await sleep(WAIT);
  const F = []; for (let i = 0; i < NF; i++) { F.push((await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 412, height: alto } })).toString('base64')); await sleep(60); }
  const r = await page.evaluate(async ([F, S, h]) => { const L = []; let W = 0, H = 0;
    for (const s of F) { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); W = im.width; H = im.height; const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, W, H).data; const l = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) l[i] = (d[4 * i] * 77 + d[4 * i + 1] * 150 + d[4 * i + 2] * 29) >> 8; L.push(l); }
    const map = new Uint16Array(W * H); let tot = 0;
    for (let k = 1; k < L.length - 1; k++) for (let i = 0; i < W * H; i++) { const a = L[k - 1][i], m = L[k][i], z = L[k + 1][i]; if (Math.abs(m - a) > S && Math.abs(m - z) > S && Math.abs(a - z) < S / 2) { map[i]++; tot++; } }
    let x0 = W, x1 = 0, y0 = H, y1 = 0, n = 0; for (let i = 0; i < W * H; i++) if (map[i] >= 2) { n++; const x = i % W, y = (i / W) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const im = new Image(); im.src = 'data:image/png;base64,' + F[F.length - 1]; await im.decode(); g.globalAlpha = 0.45; g.drawImage(im, 0, 0); g.globalAlpha = 1; g.fillStyle = '#ff00ff';
    for (let i = 0; i < W * H; i++) if (map[i]) g.fillRect(i % W, (i / W) | 0, 1, 1);
    return { permille: +(tot / ((L.length - 2) * W * H) * 1000).toFixed(3), ripetuti: n, box: n ? [x0, y0, x1, y1] : null, png: c.toDataURL('image/png').split(',')[1] }; }, [F, SOGLIA, alto]);
  if (process.env.CPM_FOTO) fs.writeFileSync(OUT + nome + (process.env.CPM_TAG || '') + '-mappa.png', Buffer.from(r.png, 'base64'));
  const giud = MAX == null ? '' : r.permille <= MAX ? ' VERDE' : ' ROSSO'; if (MAX != null && r.permille > MAX) ok = false;
  console.log(`${nome}: lampeggio ${r.permille}‰ per foto · pixel che lampeggiano piu' volte ${r.ripetuti} · riquadro ${JSON.stringify(r.box)}${pe.length ? ' · errori ' + pe[0] : ''}${giud}`);
  await ctx.close(); }
await b.close(); srv.close(); if (MAX != null) process.exit(ok ? 0 : 1);
