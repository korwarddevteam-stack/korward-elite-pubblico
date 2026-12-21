#!/usr/bin/env node
/* [scene fuori partita · pezzo SF7, Antonio 21/12 «credibilita' delle scene 3D»] GUARDIANO: IL PAVIMENTO DEL GALA' ALLA PROCLAMAZIONE.
   Con la camera indietro (beat 3, vincitore) e i flash dei fotografi quasi continui, il pavimento lucido del palco rifletteva il flash in una
   banda bianca su tutto il fondo dello schermo. Misura sulla foto 412x915 a 15 s: luminanza media della fascia 86-98% dell'altezza.
   VERDE: fascia <= LUM_MAX, testimone __CPM_PAVSF7 presente, nessun errore. ROSSO (window.__CPM_NO_GSF7 = pavimento di prima, ~118) deve fallire.
   Foto out/pavimento-sf7/{verde,rosso}.jpg. CPM_SOLO=verde|rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const OUT = new URL('./out/pavimento-sf7/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const LUM_MAX = 90, SOLO = process.env.CPM_SOLO || '';
const srv = await startServer(); const b = await launchBrowser();
async function misura(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e.message || e).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_GSF7 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(() => { document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:412px;height:915px;overflow:hidden;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(GalaStage3D, { beat: 3, heroWins: true, avatarId: 3, seed: 7, act: 0 })); });
  await sleep(15000);
  const file = OUT + (rosso ? 'rosso' : 'verde') + '.jpg'; await page.screenshot({ path: file, type: 'jpeg', quality: 85 });
  const lum = await page.evaluate(async src => { const im = new Image(); im.src = src; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const y0 = Math.round(im.height * 0.86), y1 = Math.round(im.height * 0.98), d = x.getImageData(0, y0, im.width, y1 - y0).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; return +(s / (d.length / 4)).toFixed(1); },
    'data:image/jpeg;base64,' + fs.readFileSync(file).toString('base64'));
  const pav = await page.evaluate(() => window.__CPM_PAVSF7 || null); await ctx.close(); return { lum, pav, errori };
}
let ok = true;
for (const rosso of [false, true]) { if (SOLO === (rosso ? 'verde' : 'rosso')) continue; const x = await misura(rosso), msg = [];
  if (!x.pav) msg.push('testimone __CPM_PAVSF7 assente (scena non montata)'); else if (!(x.lum <= LUM_MAX)) msg.push(`banda chiara sul fondo: luminanza ${x.lum} > ${LUM_MAX}`);
  if (x.errori.length) msg.push('errori di pagina ' + x.errori[0]);
  console.log(rosso ? 'rosso' : 'verde', JSON.stringify(x), msg.length ? (rosso ? 'ROSSO (atteso): ' : 'ROSSO: ') + msg.join('; ') : (rosso ? 'VERDE (NON atteso)' : 'VERDE'));
  if (rosso ? !msg.length : msg.length) ok = false; }
await b.close(); srv.close(); console.log(ok ? 'ESITO: VERDE' : 'ESITO: ROSSO'); process.exit(ok ? 0 : 1);
