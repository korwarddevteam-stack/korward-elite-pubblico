/* Giro 2480 / PO-2707 — di notte il terreno fra gli spalti bassi e la citta' non e' piu' una fascia nera: si legge la tela vera del fondale.
   Rosso: __CPM_NO_G2480. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function prova(rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: 'night', tpl: 'borgo', vw: 384, vh: 758, init: { __CPM_STADIUM_CAP_FORCE: 3000, ...(rosso ? { __CPM_NO_G2480: 1 } : {}) }, installCdnRoutes, sleep });
  const r = await page.evaluate(() => { let c = null; window.__CPM3D.scene.traverse(o => { const g = o.geometry && o.geometry.parameters; if (o.isMesh && g && g.radiusTop === 175 && o.material.map) c = o.material.map.image; });
    const d = c.getContext('2d').getImageData(0, 443, c.width, 40).data; let neri = 0, n = 0, somma = 0, luci = 0; for (let i = 0; i < d.length; i += 4) { const l = (d[i] + d[i + 1] + d[i + 2]) / 3; n++; somma += l; if (l < 9) neri++; if (l > 90) luci++; }
    return { neri: +(neri / n).toFixed(3), luce: +(somma / n).toFixed(1), luci }; });
  await ctx.close(); return { ...r, errori: errs.length }; }
const [v, r] = await Promise.all([prova(false), prova(true)]); await b.close(); srv.close();
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = v.neri < .05 && v.luce > 14 && v.luce < 45 && v.luci > 60 && !v.errori, x = r.neri > .7;
console.log(ok && x ? '✅ VERDE: campagna al buio con alberi e strade illuminate; braccio rosso visto rosso' : `❌ ROSSO: verde=${ok} rosso visto=${x}`); process.exit(ok && x ? 0 : 1);
