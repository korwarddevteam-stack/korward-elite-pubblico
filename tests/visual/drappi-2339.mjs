/* Giro 2339 / PO-2566 — le scritte dei tifosi dietro le panchine si leggono intere: da tre punti del campo nessun raggio verso la fascia delle
   lettere incontra la panchina. Quattro stadi. Rosso: __CPM_NO_G2339 (scritta alla quota della pensilina, tagliata a meta').
   E il drappo e' stoffa piena: da semitrasparente la ringhiera che gli sta dietro veniva disegnata sopra le lettere. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs'; import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser(), TPL = ['borgo', 'inglese', 'arena', 'comunale'];
async function prova(tpl, rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: 'day', tpl, vw: 384, vh: 758, init: rosso ? { __CPM_NO_G2339: 1 } : {}, installCdnRoutes, sleep });
  const r = await page.evaluate(() => { const { scene } = window.__CPM3D, drappi = [], panche = []; scene.updateMatrixWorld(true);
    scene.traverse(o => { if (!o.isMesh) return; const e = o.userData; if (e.tifo485 === 'striscione' && o.getWorldPosition(new THREE.Vector3()).z < -30 && Math.abs(o.position.x) < 20) drappi.push(o); if (/^panchina-seduta/.test(e.ost245 || '')) panche.push(o); });
    let n = 0, tagliati = 0; const rag = new THREE.Raycaster();
    for (const d of drappi) { const p = d.geometry.parameters; for (const occhio of [[0, 5, 24], [0, 4, -8], [-16, 3.4, -14]]) for (let i = -8; i <= 8; i++) for (let j = -2; j <= 2; j++) {
      const q = d.localToWorld(new THREE.Vector3(i / 8 * p.width * .4, j / 2 * p.height * .21, 0)), a = new THREE.Vector3(...occhio), v = q.clone().sub(a), l = v.length(); rag.set(a, v.normalize()); rag.far = l - .05;
      n++; if (panche.some(m => { const h = []; THREE.Mesh.prototype.raycast.call(m, rag, h); return h.length; })) tagliati++; } }
    return { drappi: drappi.length, velati: drappi.filter(d => d.material.transparent).length, panche: panche.length, punti: n, tagliati: +(tagliati / n).toFixed(3) }; });
  await ctx.close(); return { tpl, ...r, errori: errs.length }; }
const V = [], R = []; for (const t of TPL) { const [v, r] = await Promise.all([prova(t, false), prova(t, true)]); V.push(v); R.push(r); }
await b.close(); srv.close(); for (const v of V) console.log('verde', JSON.stringify(v)); for (const r of R) console.log('rosso', JSON.stringify(r));
const ok = V.every(v => v.drappi === 2 && !v.velati && v.panche >= 2 && v.tagliati <= .01 && !v.errori), x = R.filter(r => r.tagliati > .14).length >= 2 && R.every(r => r.velati === 2);
console.log(ok && x ? '✅ VERDE: scritte intere sopra le panchine; braccio rosso visto rosso' : `❌ ROSSO: verde=${ok} rosso visto=${x}`); process.exit(ok && x ? 0 : 1);
