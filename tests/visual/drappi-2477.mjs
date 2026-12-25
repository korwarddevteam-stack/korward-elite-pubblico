/* Giro 2477 / PO-2704 — le scritte dei tifosi dietro le porte e sul lato lungo senza panchine si leggono intere: da cinque punti del campo quasi nessun
   raggio verso la fascia delle lettere incontra un cartellone. Rosso: __CPM_NO_G2477 (drappo a 2,42, lettere coperte in basso). Il lato delle panchine e' di drappi-2339. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser(), TPL = ['ferro', 'inglese', 'catino', 'quattro'];
async function prova(tpl, rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: 'day', tpl, vw: 384, vh: 758, init: rosso ? { __CPM_NO_G2477: 1 } : {}, installCdnRoutes, sleep });
  const r = await page.evaluate(() => { const { scene } = window.__CPM3D, drappi = [], altri = []; scene.updateMatrixWorld(true); const P = new THREE.Vector3();
    scene.traverse(o => { if (!o.isMesh) return; const g = o.geometry.parameters || {}; o.getWorldPosition(P);
      if (o.userData.tifo485 === 'striscione') { if (P.z > -30) drappi.push(o); } else if (o.visible && P.y < 3 && (Math.abs(P.x) > 49.5 || P.z > 32) && (/^(Plane|Box)Geometry$/.test(o.geometry.type)) && g.height < 2.5) altri.push(o); });
    let n = 0, tagliati = 0; const rag = new THREE.Raycaster(), lati = {};
    for (const d of drappi) { d.getWorldPosition(P); const s = Math.abs(P.x) > 45 ? (P.x > 0 ? 'casa' : 'ospiti') : 'lungo', k = P.x > 0 ? 1 : -1, p = d.geometry.parameters, l = lati[s] = lati[s] || [0, 0];
      const alt = p.height < 3 ? .255 : .203;/* meta' altezza delle maiuscole sul drappo */
      for (const occhio of s === 'lungo' ? [[0, 5, -24], [0, 4, 8], [16, 3.4, 10]] : [[k * 20, 5, 3], [k * 10, 4, -8], [k * 28, 3.4, 10]]) for (let i = -8; i <= 8; i++) for (let j = -2; j <= 2; j++) {
        const q = d.localToWorld(new THREE.Vector3(i / 8 * p.width * .36, j / 2 * p.height * alt, 0)), a = new THREE.Vector3(...occhio), v = q.clone().sub(a), L = v.length(); rag.set(a, v.normalize()); rag.far = L - .05; n++; l[1]++;
        if (altri.some(m => { const h = []; THREE.Mesh.prototype.raycast.call(m, rag, h); return h.length; })) { tagliati++; l[0]++; } } }
    return { drappi: drappi.length, davanti: altri.length, punti: n, tagliati: +(tagliati / n).toFixed(3), lati: Object.fromEntries(Object.entries(lati).map(([a, v]) => [a, +(v[0] / v[1]).toFixed(3)])) }; });
  await ctx.close(); return { tpl, ...r, errori: errs.length }; }
const V = [], R = []; for (const t of TPL) { const [v, r] = await Promise.all([prova(t, false), prova(t, true)]); V.push(v); R.push(r); }
await b.close(); srv.close(); for (const v of V) console.log('verde', JSON.stringify(v)); for (const r of R) console.log('rosso', JSON.stringify(r));
const ok = V.every(v => v.drappi >= 3 && v.davanti > 4 && v.tagliati <= .03 && !v.errori), x = R.every(r => r.drappi >= 3 && r.tagliati >= .10);
console.log(ok && x ? '✅ VERDE: scritte intere sopra i cartelloni; braccio rosso visto rosso' : `❌ ROSSO: verde=${ok} rosso visto=${x}`); process.exit(ok && x ? 0 : 1);
