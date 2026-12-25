/* Giro 2478 / PO-2705 — i terrapieni dei campi di paese: gradoni con scale e ringhiera al posto della lastra d'erba liscia, muretto di cemento e non verde,
   e i pochi spettatori nelle file vicine al campo. Rosso: __CPM_NO_G2478. Si misura la tela vera della tribuna Est, la scena e i posti occupati. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function prova(rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: 'day', tpl: 'borgo', vw: 384, vh: 758, init: { __CPM_STADIUM_CAP_FORCE: 3000, ...(rosso ? { __CPM_NO_G2478: 1 } : {}) }, installCdnRoutes, sleep });
  const r = await page.evaluate(() => { const { scene } = window.__CPM3D; let ringhiere = 0, verdi = 0;
    scene.traverse(o => { if (!o.isMesh) return; if (o.name === 'ringhiera2478') ringhiere++;
      const g = o.geometry.parameters || {}; if (o.geometry.type === 'BoxGeometry' && g.height === 3 && g.width > 40 && o.material.color.g > o.material.color.b * 1.5) verdi++; });
    const spec = fill => ({ key: 'curvaSud', sector: { ultras: true }, fill, width: 60, f129: { dens: 'vera' }, rowsMul: .55, grass: true, seedKey: 'g2478' });
    /* quanto cambia il disegno da una riga alla successiva lungo la scarpata (gradoni) */
    const o = makeCrowdTex(spec(0)), c = o.tex.image, d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, riga = [];
    for (let y = 0; y < c.height; y++) { let s = 0; for (let x = 0; x < c.width; x += 4) { const i = (y * c.width + x) * 4; s += d[i] + d[i + 1] + d[i + 2]; } riga.push(s / (c.width / 4) / 3); }
    let salti = 0; for (let y = 1; y < riga.length; y++) if (Math.abs(riga[y] - riga[y - 1]) > 8) salti++;
    const folla = [.016, .1, .3].map(f => { const q = makeCrowdTex(spec(f)), n = q.rowsUp + q.rowsLow, occ = q.seats.filter(s => !s.empty); return { f, gente: +(occ.length / q.seats.filter(s => !s.aisle).length).toFixed(3), sotto: +(occ.filter(s => s.ri >= n / 2).length / occ.length).toFixed(3), cima: occ.filter(s => s.ri < 2).length }; });
    return { ringhiere, verdi, file: o.rowsUp + o.rowsLow, salti, folla }; });
  await ctx.close(); return { ...r, errori: errs.length }; }
const [v, r] = await Promise.all([prova(false), prova(true)]); await b.close(); srv.close();
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = v.ringhiere === 3 && v.verdi === 0 && v.salti >= v.file * 2 && v.folla.every(q => q.cima === 0 && q.sotto >= .85 && q.gente >= .1 && q.gente < q.f + .2) && !v.errori;
const x = r.ringhiere === 0 && r.verdi >= 3 && r.salti < r.file && r.folla[0].cima > 5 && r.folla[0].sotto < .7;
console.log(ok && x ? '✅ VERDE: terrapieno a gradoni, muretto di cemento, gente vicino al campo; braccio rosso visto rosso' : `❌ ROSSO: verde=${ok} rosso visto=${x}`); process.exit(ok && x ? 0 : 1);
