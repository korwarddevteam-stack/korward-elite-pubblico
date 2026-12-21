#!/usr/bin/env node
/* [scene fuori partita · pezzo SF2, Antonio 21/12 «Mi raccomando alla credibilita' del gioco e soprattutto degli highlights e scene 3D»]
   GUARDIANO: IL SOFFITTO DELLO SPOGLIATOIO (Spogliatoio854: discorso pre-partita, festa, sconfitta, fascia).
   Prima: piano grigio scuro mai illuminato → in foto un vuoto nero con la plafoniera come una tavola sospesa.
   Scena montata a schermo pieno 412x915 (come nel gioco), corpi accesi; foto a 6, 9, 12 s dal primo disegno.
   VERDE: testimone __CPM_SOFSF2 con pannelli da 0,6 m e cornici delle plafoniere; e in almeno una foto la fascia alta dello schermo
   (y 8-20%, x 10-90%, dove sta il soffitto nell'inquadratura larga) ha luminanza media >= LUM_MIN.
   ROSSO (window.__CPM_NO_GSF2 = soffitto di prima) deve fallire. Foto out/soffitto-sf2/{verde,rosso}-<s>.jpg. CPM_SOLO=verde|rosso. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const OUT = new URL('./out/soffitto-sf2/', import.meta.url); fs.mkdirSync(OUT, { recursive: true });
const CLUB = { id: 'provasf2', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const LUM_MIN = 100;
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e.message || e).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_GSF2 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(c => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const R = r.render.bind(r); r.render = (s, cm) => { window.__NSF2 = (window.__NSF2 || 0) + 1; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(Spogliatoio854, { club: c, avatarId: 3, heroNum: 9, heroName: 'Marco Ferrante', tipo: 'derby' })); }, CLUB);
  await page.waitForFunction(() => (window.__NSF2 || 0) > 3, null, { timeout: 90000 }).catch(() => {});
  const t0 = Date.now(), lum = {};
  for (const t of [6, 9, 12]) { const att = t * 1000 - (Date.now() - t0); if (att > 0) await sleep(att);
    const f = new URL(`${rosso ? 'rosso' : 'verde'}-${t}.jpg`, OUT).pathname; const buf = await page.screenshot({ path: f, type: 'jpeg', quality: 85 });
    lum[t] = await page.evaluate(async b64 => { const im = new Image(); im.src = 'data:image/jpeg;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
      const g = c.getContext('2d'); g.drawImage(im, 0, 0); const x0 = Math.round(im.width * .1), y0 = Math.round(im.height * .08), d = g.getImageData(x0, y0, Math.round(im.width * .8), Math.round(im.height * .12)).data;
      let s = 0, n = 0; for (let i = 0; i < d.length; i += 4) { s += 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; n++; } return +(s / n).toFixed(1); }, buf.toString('base64')); }
  const T = await page.evaluate(() => window.__CPM_SOFSF2 || null); await ctx.close();
  return { T, lum, max: Math.max(...Object.values(lum)), errori };
}
const SOLO = process.env.CPM_SOLO || '';
const v = SOLO === 'rosso' ? null : await braccio(false), r = SOLO === 'verde' ? null : await braccio(true); await b.close(); srv.close();
const giudica = x => { const m = []; if (!x.T) m.push('testimone assente'); else { if (!(x.T.pannello > 0 && x.T.pannello <= 0.8)) m.push('niente pannelli'); if (!(x.T.cornici >= 3)) m.push('plafoniere senza cornice'); }
  if (!(x.max >= LUM_MIN)) m.push(`soffitto scuro: luminanza ${x.max} < ${LUM_MIN}`); if (x.errori.length) m.push('errori di pagina: ' + x.errori[0]); return m; };
let ok = true;
if (v) { const m = giudica(v); console.log('verde', JSON.stringify(v), m.length ? 'ROSSO: ' + m.join('; ') : 'VERDE'); if (m.length) ok = false; }
if (r) { const m = giudica(r); console.log('rosso', JSON.stringify(r), m.length ? 'ROSSO (atteso): ' + m.join('; ') : 'VERDE (NON atteso)'); if (!m.length) ok = false; }
console.log(ok ? 'ESITO: VERDE' : 'ESITO: ROSSO'); process.exit(ok ? 0 : 1);
