/* Giro 2295 / PO-2522 — lo schermo della Curva Nord (grandi impianti) sta sopra la curva e mostra il tabellino.
   A) tutti i modelli costruiti con buildStadium: bordo basso sopra il punto piu' alto della curva e nessun pezzo dello stadio fra il campo e lo schermo.
   B) in partita, sul telefono (prima c'era solo su PC): la stessa tela del tabellone di casa. Rosso: __CPM_NO_G2295 (azzurro vuoto davanti ai tifosi o dentro il tetto). */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const srv = await startServer(), b = await launchBrowser();
async function modelli(rosso) {
  const page = await b.newPage(); await installCdnRoutes(page); await page.addInitScript(r => { if (r) window.__CPM_NO_G2295 = 1; }, rosso);
  await page.goto(`http://127.0.0.1:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await page.waitForFunction(() => { try { return typeof buildStadium === 'function' && !!window.THREE; } catch (e) { return false; } }, null, { timeout: 60000 });
  const r = await page.evaluate(() => { const base = stadiumConfigFor(CLUBS[0], {}), V = THREE.Vector3, rc = new THREE.Raycaster(), guai = []; let n = 0;
    for (const [id, t] of Object.entries(STADIUM_TEMPLATES)) for (const cap of [30000, 60000]) { const s = new THREE.Scene();
      buildStadium(s, '#aa2233', '#2244aa', { prestige: 90, style: 0, capacity: cap, isDesktop: true, tpl: { ...base, ...t, template: id, kind: t.kind || null, megaCurva: !!t.megaCurva, asym: !!t.asym, capacity: cap, screens: 2 } });
      s.updateMatrixWorld(true); const q = s.getObjectByName('schermo2295'); if (!q) { guai.push(id + ' ' + cap + ' senza schermo'); continue; } n++;
      const L = []; s.traverse(o => { if (o.isMesh && !o.isInstancedMesh && o !== q && !/2295/.test(o.name) && !(o.material && o.material.transparent && o.material.opacity < .5)) L.push(o); });
      const p = q.geometry.parameters; let coperti = 0, dietro = 0; for (const [u, v] of [[-.45, -.45], [.45, -.45], [0, 0], [-.45, .45], [.45, .45]]) { const w = q.localToWorld(new V(u * p.width, v * p.height, 0));
        const da = new V(0, 8, 0), d = w.clone().sub(da), l = d.length(); rc.set(da, d.normalize()); rc.far = l - .05; const h = []; for (const o of L) THREE.Mesh.prototype.raycast.call(o, rc, h); if (h.length) coperti++;
        rc.set(w, new V(-1, 0, 0)); rc.far = 60; const k = []; for (const o of L) THREE.Mesh.prototype.raycast.call(o, rc, k); if (k.some(x => x.distance > .7)) dietro++; }
      if (coperti || dietro) guai.push(`${id} ${cap}: coperti ${coperti}/5, tribuna dietro ${dietro}/5`); }
    return { n, guai }; });
  await page.close(); return r;
}
async function partita(rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: 'day', tpl: 'mattoni', ...(rosso ? {} : { vw: 384, vh: 758 }), init: rosso ? { __CPM_NO_G2295: 1 } : {}, installCdnRoutes, sleep });
  const r = await page.evaluate(() => { const s = window.__CPM3D.scene, q = s.getObjectByName('schermo2295'); let altri = 0; if (q && q.material.map) s.traverse(o => { if (o !== q && o.isMesh && o.material.map === q.material.map) altri++; }); return { c: !!q, tela: !!(q && q.material.map), casa: altri }; });
  await ctx.close(); return { ...r, errori: errs.length };
}
const [m, mr, p, pr] = await Promise.all([modelli(false), modelli(true), partita(false), partita(true)]); await b.close(); srv.close();
console.log('modelli', JSON.stringify(m), '\nmodelli rosso', mr.n, 'guasti', mr.guai.length, mr.guai.slice(0, 3).join(' · '), '\npartita', JSON.stringify(p), 'rosso', JSON.stringify(pr));
const v = m.n >= 20 && !m.guai.length && p.tela && p.casa >= 1 && !p.errori, x = mr.guai.length >= mr.n / 2 && pr.c && !pr.tela;
console.log(v && x ? 'VERDE: schermo sopra la curva col tabellino; braccio rosso visto rosso' : `ROSSO: verde=${v} rosso visto=${x}`); process.exit(v && x ? 0 : 1);
