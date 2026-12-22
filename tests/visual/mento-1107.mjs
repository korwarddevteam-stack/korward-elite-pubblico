#!/usr/bin/env node
/* [giro 1107 · PO-1338, primi piani delle teste dopo il giro 1105] GUARDIANO mento-1107 (npm run mento-1107): le quattro mappe dei
   capelli (assets/hair-colors, repo degli asset) non colorano piu' mento e collo. Prima colorano col colore dei capelli due chiazze sotto
   la mascella e una striscia alla base del collo: sui bambini (biondi) macchie gialle sotto il mento, sugli adulti scuri una macchia nera
   a scalini (primi piani autografi, ospedale, scuola). Le mappe ora tengono la pelle della trama del modello (HEAD del corpo) in quella zona.
   Misura nel browser, sulle immagini che il gioco carica (urlTesta233): zona = texel della testa (Material.002 del corpo lod1) davanti
   (z > 0) e sotto la bocca (quota < 1,575 sul modello alto 1,758); quota dei texel della zona che si staccano dalla pelle del modello
   (|differenza RGB| > 60). VERDE: <= SOGLIA per ogni colore. ROSSO (provocato, la misura non e' cieca): la stessa misura su una copia
   della mappa bionda con una chiazza del colore dei capelli dipinta sotto il mento deve superare SOGLIA_R.
   Uso: node mento-1107.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const SOGLIA = 0.02, SOGLIA_R = 0.05; /* fissate DOPO la prima misura (lo dico): mappe nuove 0,0009 per tutti e 4 i colori; mappe di prima 0,037 (bionda) 0,073 (nera) 0,050 (castana) 0,049 (ramata); rosso provocato 0,50 */
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
const r = await page.evaluate(async () => { const S = 512;
  const g = await loadGLB('./assets/cgtrader-review-lod1-kit-adapter.glb'); let mesh = null; g.scene.traverse(o => { if (!mesh && o.isMesh && o.material && o.material.name === 'Material.002') mesh = o; });
  if (!mesh) return { err: 'testa non trovata' }; const G = mesh.geometry, P = G.attributes.position, U = G.attributes.uv, I = G.index;
  const leggi = im => { const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); x.drawImage(im, 0, 0, S, S); return x.getImageData(0, 0, S, S).data; };
  const base = leggi(mesh.material.map.image); const zona = new Uint8Array(S * S); let nz = 0; const fy = mesh.material.map.flipY;
  for (let t = 0; t < I.count; t += 3) { const id = [I.getX(t), I.getX(t + 1), I.getX(t + 2)]; const X = id.map(i => U.getX(i) * S), Y = id.map(i => (fy ? 1 - U.getY(i) : U.getY(i)) * S);
    const den = (Y[1] - Y[2]) * (X[0] - X[2]) + (X[2] - X[1]) * (Y[0] - Y[2]); if (Math.abs(den) < 1e-9) continue;
    for (let yy = Math.max(0, Math.floor(Math.min(...Y))); yy <= Math.min(S - 1, Math.ceil(Math.max(...Y))); yy++) for (let xx = Math.max(0, Math.floor(Math.min(...X))); xx <= Math.min(S - 1, Math.ceil(Math.max(...X))); xx++) {
      const px = xx + .5, py = yy + .5, l1 = ((Y[1] - Y[2]) * (px - X[2]) + (X[2] - X[1]) * (py - Y[2])) / den, l2 = ((Y[2] - Y[0]) * (px - X[2]) + (X[0] - X[2]) * (py - Y[2])) / den, l3 = 1 - l1 - l2; if (Math.min(l1, l2, l3) < 0) continue;
      const y = l1 * P.getY(id[0]) + l2 * P.getY(id[1]) + l3 * P.getY(id[2]), z = l1 * P.getZ(id[0]) + l2 * P.getZ(id[1]) + l3 * P.getZ(id[2]); const q = yy * S + xx;
      if (y < 1.575 - 0.006 && z > 0.006 && !zona[q]) { zona[q] = 1; nz++; } } }
  const misura = D => { let n = 0; for (let q = 0; q < S * S; q++) if (zona[q] && Math.abs(D[4 * q] - base[4 * q]) + Math.abs(D[4 * q + 1] - base[4 * q + 1]) + Math.abs(D[4 * q + 2] - base[4 * q + 2]) > 60) n++; return n / Math.max(1, nz); };
  const carica = u => new Promise((ok, ko) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => ko(u); im.src = u; });
  const out = { nz, colori: {} }; let bionda = null;
  for (const k of ['blond', 'black', 'brown', 'auburn']) { const im = await carica(urlTesta233(k)); const D = leggi(im); out.colori[k] = +misura(D).toFixed(4); if (k === 'blond') bionda = D; }
  /* ROSSO provocato: chiazza bionda sulla meta' dei texel della zona (una riga si', una no), come le mappe di prima */
  const R = new Uint8ClampedArray(bionda); for (let q = 0; q < S * S; q++) if (zona[q] && ((q / S | 0) % 2 === 0)) { R[4 * q] = 220; R[4 * q + 1] = 182; R[4 * q + 2] = 76; }
  out.rosso = +misura(R).toFixed(4); return out; });
await ctx.close(); await b.close(); srv.close();
console.log(JSON.stringify(r)); const ko = [];
if (r.err) ko.push(r.err); else { if (!(r.nz > 500)) ko.push(`zona troppo piccola: ${r.nz} texel`); for (const [k, v] of Object.entries(r.colori)) if (!(v <= SOGLIA)) ko.push(`verde: ${k} ${v} > ${SOGLIA} (mento colorato)`); if (!(r.rosso > SOGLIA_R)) ko.push(`rosso: ${r.rosso} <= ${SOGLIA_R}: la misura e' cieca`); }
if (pe.length) ko.push('errori di pagina: ' + pe.join(' | '));
console.log(ko.length ? '❌ mento-1107\n  · ' + ko.join('\n  · ') : '✅ mento-1107 verde (mento e collo senza il colore dei capelli, il rosso provocato si vede)'); process.exit(ko.length ? 1 : 0);
