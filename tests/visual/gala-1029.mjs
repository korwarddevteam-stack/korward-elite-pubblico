#!/usr/bin/env node
/* [giro 1029 · PO-1219] GUARDIANO del palco del gala e delle ombre di contatto (src/16, _g1029g + _ombre1029).
   Due bracci su pagine nuove, vista telefono 412x915, corpi accesi:
   verde: A ogni corpo del gala ha la sua ombra posata su un suolo (__CPM_OMB1029: n >= 1, posate == n);
          B la parete LED c'e' (__CPM_GALA1029) e la fascia dietro al trofeo non e' un buco nero (luce media >= 30);
          C nessun errore di pagina.
   rosso (__CPM_NO_G1029G + __CPM_NO_G1029O): nessuna ombra (testimone assente) e fondale nero.
   Foto prima/dopo in out/gala-1029/. Uso: node gala-1029.mjs */
import fs from 'node:fs';
import { PNG } from 'pngjs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = new URL('./out/gala-1029/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso, beat) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  if (rosso) await page.addInitScript(() => { window.__CPM_NO_G1029G = 1; window.__CPM_NO_G1029O = 1; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  await page.evaluate((beat) => {
    window.__N1029 = 0; const Orig = THREE.WebGLRenderer;
    const Nuovo = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { window.__N1029++; return Or(s, c); }; return rr; };
    Nuovo.prototype = Orig.prototype; THREE.WebGLRenderer = Nuovo;
    document.getElementById('root').style.display = 'none';
    const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000;overflow:hidden'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(GalaStage3D, { beat, heroWins: true, avatarId: 3, seed: 7, act: 0 }));
  }, beat);
  await page.waitForFunction(() => window.__N1029 > 3, null, { timeout: 90000 }).catch(() => {});
  await sleep(7000);
  const f = new URL(`${rosso ? 'rosso' : 'verde'}-b${beat}.jpg`, OUT).pathname; await page.screenshot({ path: f, type: 'jpeg', quality: 82 });
  /* fascia dietro al trofeo (fra le colonne, sopra il podio): luce media dei pixel dello schermo */
  const png = PNG.sync.read(await page.screenshot({ clip: { x: 80, y: 300, width: 250, height: 150 } }));
  let sl = 0; for (let i = 0; i < png.data.length; i += 4) sl += (png.data[i] + png.data[i + 1] + png.data[i + 2]) / 3;
  const r = await page.evaluate(() => { const o = window.__CPM_OMB1029; return { omb: o ? { n: o.n, posate: o.posate, quote: o.quote } : null, palco: window.__CPM_GALA1029 || null }; });
  r.luce = +(sl / (png.data.length / 4)).toFixed(1);
  r.pe = pe; await ctx.close(); return r;
}
const V = await braccio(false, 0), R = await braccio(true, 0), V3 = await braccio(false, 3);
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R)); console.log('verde beat3', JSON.stringify(V3));
const err = [];
for (const [n, x] of [['beat0', V], ['beat3', V3]]) { if (!x.omb || x.omb.n < 1 || x.omb.posate !== x.omb.n) err.push(`A ${n}: ombre ${JSON.stringify(x.omb)}`); if (x.pe.length) err.push(`C ${n}: ${x.pe[0]}`); }
if (!V.palco || !V.palco.parete) err.push('B parete LED assente');
if (!(V.luce >= 30)) err.push(`B parete LED troppo scura: luce ${V.luce}`);
if (R.palco) err.push('rosso: il palco nuovo c\'e\' ancora');
if (R.omb && R.omb.n > 0) err.push('rosso: le ombre ci sono ancora');
await b.close(); srv.close();
if (err.length) { console.log('❌ gala-1029:\n - ' + err.join('\n - ')); process.exit(1); }
console.log('✅ gala-1029: ombre posate sotto ogni corpo, parete LED dietro al trofeo, rosso senza');
