#!/usr/bin/env node
/* [giri 1810-1813 · PO-2037-2040] GUARDIANO della revisione di premiazione e scambio di maglia, letto dalla SCENA vera (corpi leggeri):
     fuochi   i fuochi d'artificio sono punti tondi e sfumati: trama col centro pieno e l'angolo vuoto (prima quadratini senza trama);
     palco    il nome piu' lungo (KORWARD CHAMPIONS CUP) sta nella fascia del palco che il telefono inquadra (<= 590 px di tela);
     freccia  nello scambio di maglia la freccia dell'eroe e' spenta;
     piatte   montagne del fondale: quasi nessun pixel della vecchia tinta unica;
     cresta   la cresta non fa scalini, nemmeno dove la tela gira in tondo (<= 14 px fra due colonne).
   VERDE = tutte a posto. ROSSO = __CPM_NO_G1810..1813: fuochi, palco, freccia e piatte devono risultare fuori posto (la cresta esiste solo nel verde). */
import { startServer, launchBrowser, apriPartita780, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const prepara = p => p.addInitScript(R => {
    window.__CPM_GLB = false; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = 'day'; window.__CPM_FONDO1239 = 'montagne';
    if (R) for (const n of [1810, 1811, 1812, 1813]) window['__CPM_NO_G' + n] = 1;
    window.__LARGO = 0; const F = CanvasRenderingContext2D.prototype.fillText;
    CanvasRenderingContext2D.prototype.fillText = function (t, ...a) { if (t === 'KORWARD CHAMPIONS CUP' && this.canvas.width === 1024 && this.canvas.height === 160) window.__LARGO = Math.max(window.__LARGO, this.measureText(t).width); return F.call(this, t, ...a); };
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const r = new O(o), K = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) window.__SC = s; return K(s, c); }; return r; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5);
  }, rosso);
  const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Revisione1810' }, { pagina: { viewport: { width: 384, height: 758 } }, prepara });
  await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() !== 'home', null, { timeout: 90000, polling: 200 });
  await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
  await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000, polling: 200 });
  await page.evaluate(() => window.__CPM_AUTOPLAY(false));
  await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ kind: 'euro', name: 'KORWARD CHAMPIONS CUP' }));
  await page.waitForFunction(() => window.__LARGO > 0 && window.__SC, null, { timeout: 90000, polling: 200 });
  const r = await page.evaluate(() => { const o = { palco: Math.round(window.__LARGO) }; let fuochi = null, cil = null;
    window.__SC.traverse(x => { if (x.name === 'fuochi1810') fuochi = x; const m = x.material; if (x.geometry && x.geometry.type === 'CylinderGeometry' && m && m.map && m.map.image && m.map.image.width === 2048 && m.fog === false) cil = x; });
    const px = c => { const g = c.getContext('2d'), k = c.width; return [g.getImageData(k >> 1, k >> 1, 1, 1).data[3], g.getImageData(0, 0, 1, 1).data[3]]; };
    o.fuochi = !fuochi ? null : fuochi.material.map ? px(fuochi.material.map.image) : 'quadrati';
    if (cil) { const c = cil.material.map.image, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - 0x8a) < 2 && Math.abs(d[i + 1] - 0x9b) < 2 && Math.abs(d[i + 2] - 0xb0) < 2) n++; o.piatte = +(100 * n / (c.width * c.height)).toFixed(2); } else o.piatte = null;
    if (typeof _monti1813 === 'function') { const c = document.createElement('canvas'); c.width = 2048; c.height = 400; const g = c.getContext('2d'); _monti1813(g, 390, [[150, 140, 280], [700, 230, 200], [1300, 110, 310], [1800, 200, 250], [2110, 120, 300]], 'day'); const d = g.getImageData(0, 0, 2048, 400).data, Y = []; for (let x = 0; x < 2048; x++) { let y = 0; while (y < 400 && d[(y * 2048 + x) * 4 + 3] < 128) y++; Y.push(y); } o.cresta = Math.max(...Y.map((y, i) => Math.abs(y - Y[(i + 1) % 2048]))); }
    return o; });
  await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ kind: 'maglia', name: '', maglia: { nome: 'Prova Uno', club: 'Prova' } })); await sleep(4000);
  r.freccia = await page.evaluate(() => { let m = null; window.__SC.traverse(x => { if (x.geometry && x.geometry.type === 'ConeGeometry' && x.material && x.material.color && x.material.color.getHex() === 0xffe27a && x.geometry.parameters.height === 0.5) m = x; }); return m ? m.visible : null; });
  await page.close().catch(() => {}); return r;
}
const OK = { fuochi: v => Array.isArray(v) && v[0] > 200 && v[1] < 5, palco: v => v > 0 && v <= 590, freccia: v => v === false, piatte: v => v !== null && v < 1, cresta: v => v <= 14 };
let ko = 0;
for (const rosso of [false, true]) { const r = await braccio(rosso);
  for (const k in OK) { if (rosso && k === 'cresta') continue; const v = r[k], bene = OK[k](v), atteso = v != null && bene !== rosso; if (!atteso) ko++; console.log(`${atteso ? '✓' : '✗'} ${rosso ? 'rosso' : 'verde'} ${k}: ${JSON.stringify(v)}`); } }
await b.close(); srv.close(); console.log(ko ? `❌ revisione-1810: ${ko} misure fuori posto` : '✅ revisione-1810: verde a posto, rosso acceso'); process.exit(ko ? 1 : 0);
