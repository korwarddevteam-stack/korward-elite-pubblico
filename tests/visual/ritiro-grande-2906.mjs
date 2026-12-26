#!/usr/bin/env node
/* [giro 2906 · PO-3133] IL RITIRO SI VEDE: pagine del racconto aperte dal percorso vero su due telefoni (384x758 e 360x640). Verde: la finestra 3D delle prime due
   pagine e' alta almeno il 42% dello schermo sul telefono di Antonio e il 30% su quello basso, in OGNI pagina il tasto o l'ultima scelta restano dentro lo schermo, la tela riempie la finestra, i corpi
   (testa-piedi, mediana della pagina) sono alti in media almeno il 15% in piu' della stessa pagina nel rosso. Rosso (__CPM_NO_G2906): finestra al 30%. Foto in out/ritiro-2906/. */
import fs from 'node:fs';
import { startServer, launchBrowser, sleep } from './lib/harness.mjs';
import { apriRitiro, attendiPronta, clicca } from './misura-489.mjs';
const OUT = new URL('./out/ritiro-2906/', import.meta.url).pathname; fs.mkdirSync(OUT, { recursive: true });
const leggi = page => page.evaluate(() => { const w = document.querySelector('[data-cpm=ritiro489]'), c = w && w.querySelector('canvas'), D = window.__CPM_R481_DBG, T = window.THREE; if (!c || !D) return null;
  const r = w.getBoundingClientRect(), q = c.getBoundingClientRect(), bot = [...w.parentElement.querySelectorAll('button')].filter(b => b.offsetParent).map(b => b.getBoundingClientRect()); D.cam.updateMatrixWorld(true);
  const h = D.uomini.filter(u => u.av.visible).map(u => { const p = u.av.position, a = new T.Vector3(p.x, p.y, p.z).project(D.cam), b = new T.Vector3(p.x, p.y + 1.8, p.z).project(D.cam); return a.z < 1 && Math.abs(a.x) < 1 && Math.abs(a.y) < 1 ? (b.y - a.y) / 2 * r.height : null; }).filter(x => x).sort((x, y) => x - y);
  return { modo: w.dataset.modo, scena: w.dataset.scena518, quota: +(r.height / innerHeight).toFixed(2), piena: Math.abs(q.height - r.height) < 3 && Math.abs(q.width - r.width) < 3, dentro: r.top >= 0 && bot.every(b => b.bottom <= innerHeight + 1), corpo: h.length ? Math.round(h[h.length >> 1]) : null, n: h.length }; });
const srv = await startServer(), b = await launchBrowser(), R = {};
for (const [nome, vw, vh] of [['alto', 384, 758], ['basso', 360, 640]]) for (const rosso of [false, true]) {
  const { ctx, page, err } = await apriRitiro(b, srv.address().port, { __CPM_GLB: true, __CPM_TOD: 'day', ...(rosso ? { __CPM_NO_G2906: 1 } : {}) }, { viewport: { width: vw, height: vh } }); await attendiPronta(page); await page.waitForFunction(() => { const v = window.__CPM_VELO1029; return !v || v.rivelate >= v.velate; }, null, { timeout: 40000 }).catch(() => {}); await sleep(1500); const P = [];
  for (let k = 0; k < 10; k++) { await sleep(1800); const x = await leggi(page); if (!x) break; P.push(x); if (k < 3) await page.screenshot({ path: `${OUT}${nome}-${rosso ? 'rosso' : 'verde'}-${k}.png` }); if (!(await clicca(page, '^Avanti'))) break; }
  R[nome + (rosso ? '-rosso' : '')] = { P, err }; console.log(nome, rosso ? 'rosso' : 'verde', JSON.stringify(P.map(x => [x.scena || x.modo, x.quota, x.corpo, x.dentro, x.piena])), 'errori', err.length); await ctx.close(); }
await b.close(); srv.close(); const E = [];
if (Object.values(R).some(x => x.P.length < 3)) { console.log('NON GIUDICATO: pagine non aperte'); process.exit(2); }
for (const n of ['alto', 'basso']) { const v = R[n], z = R[n + '-rosso'], min = n === 'alto' ? 0.42 : 0.30; if (v.P.slice(0, 2).some(x => x.quota < min)) E.push(n + ': finestra piccola'); if (v.P.some(x => !x.dentro)) E.push(n + ': tasti fuori schermo'); if (v.P.some(x => !x.piena)) E.push(n + ': tela non piena'); if (v.err.length) E.push(n + ': ' + v.err[0]); if (z.P.slice(0, 2).some(x => x.quota > 0.31)) E.push(n + ': il rosso non cade'); }
const rap = R.alto.P.map((x, i) => [x, R['alto-rosso'].P[i]]).filter(([x, z]) => z && x.scena === z.scena && x.scena !== 'foto' && x.corpo && z.corpo).map(([x, z]) => x.corpo / z.corpo), mr = rap.reduce((a, c) => a + c, 0) / rap.length;/* pagina per pagina: la mediana di pagine diverse mescola scene vicine e lontane */
if (!(rap.length >= 5 && mr >= 1.15)) E.push(`corpi non piu' grandi: ${mr.toFixed(2)} volte su ${rap.length} pagine`);
console.log(E.length ? 'ROSSO: ' + E.join(' · ') : `VERDE: finestra grande, tasti dentro, corpi ${mr.toFixed(2)} volte quelli di prima`); process.exit(E.length ? 1 : 0);
