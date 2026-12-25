/* Giro 2527 / PO-2754 — dietro gli spalti i palazzi in primo piano hanno le finestre fino a terra (niente muri ciechi).
   Si legge la tela del fondale: quota di riquadri 12x12 px senza file di finestre (salti di colore in VERTICALE: il bordo di un muro non ne fa), a destra del mare e del colle del castello (dal 2528 il bosco si vede fra le case e di notte non ha finestre). Rosso: __CPM_NO_G2527 con __CPM_NO_G2528 (la vista del giro 2528 mette sempre le finestre). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function prova(id, cap, tod, rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod, tpl: 'storico_it', vw: 384, vh: 758, init: { __CPM_CITTA2526: id, __CPM_STADIUM_CAP_FORCE: cap, ...(rosso ? { __CPM_NO_G2527: 1, __CPM_NO_G2528: 1 } : {}) }, installCdnRoutes, sleep });
  const r = await page.evaluate(() => { let m = null; window.__CPM3D.scene.traverse(o => { const g = o.geometry && o.geometry.parameters; if (o.isMesh && g && g.radiusTop === 175 && o.material.map) m = o; });
    const c = m.material.map.image, y0 = 362, h = 84, d = c.getContext('2d').getImageData(0, y0, c.width, h).data; const w = c.width * 4; let ciechi = 0, tot = 0;
    for (let Y = 0; Y + 12 <= h; Y += 12) for (let X = 1480; X + 12 <= c.width; X += 12) { let s = 0; for (let y = Y + 1; y < Y + 12; y++) for (let x = X; x < X + 12; x++) { const i = (y * c.width + x) * 4; if (Math.abs(d[i] - d[i - w]) + Math.abs(d[i + 1] - d[i + 1 - w]) + Math.abs(d[i + 2] - d[i + 2 - w]) > 30) s++; } tot++; if (s < 3) ciechi++; }
    return { citta: window.__CPM_FONDALE70.citta, ms: window.__CPM_FONDALE70.ms2526, ciechi: +(ciechi / tot).toFixed(3), img: c.toDataURL('image/jpeg', .85) }; });
  if (process.env.CPM_FOTO) fs.writeFileSync(`${process.env.CPM_FOTO}/t-${id}-${tod}-${rosso ? 'r' : 'v'}.jpg`, Buffer.from(r.img.split(',')[1], 'base64')); delete r.img;
  await ctx.close(); console.log(id, cap, tod, rosso ? 'ROSSO' : 'verde', JSON.stringify(r)); return { ...r, errori: errs.length }; }
const ok = [];
for (const [id, cap, tod] of [['sal', 36000, 'day'], ['roma', 36000, 'day'], ['sal', 36000, 'night']]) { const v = await prova(id, cap, tod, 0), r = await prova(id, cap, tod, 1);
  ok.push([`${id} ${tod}: meno di un terzo dei muri ciechi di prima`, v.ciechi < r.ciechi / 3 && r.ciechi > .03 && !v.errori], [`${id} ${tod}: disegno entro 700 ms`, v.ms < 700]); }
await b.close(); srv.close(); for (const [t, o] of ok) console.log(o ? '✅' : '❌', t);
const V = ok.every(q => q[1]); console.log(V ? '✅ VERDE' : '❌ ROSSO'); process.exit(V ? 0 : 1);
