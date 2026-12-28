/* Giro 2732 / PO-2959 — Antonio 25/12: «Per striscia, intendo il led dello stadio che vola». In partita vera, vista da telefono: sotto il tabellone di casa,
   lo schermo della curva opposta e le due insegne col nome non deve vedersi il cielo. Da dieci punti del campo e delle camere basse si guarda, in sette colonne,
   quanta altezza di cielo c'e' fra il bordo basso del pannello e il primo pezzo di stadio. Niente deve coprire il tabellone (il timpano dei quattro spalti lo faceva). E lo stadio del provino (sotto i 12.000 posti) non ha pannelli.
   Rosso: __CPM_NO_G2732. CPM_TUTTI=1 = tutti i tipi di stadio a due capienze (4 minuti); CPM_FOTO=<cartella> salva il caso peggiore di ognuno. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { apriPartita } from './lib/notte-206.mjs';
const SAVE = JSON.parse(fs.readFileSync(new URL('./fixtures/save-190-s12-ovr93.json', import.meta.url)));
const TUTTI = 'vela:18500 vela:75000 storico_it:21000 storico_it:71000 arena:53000 mattoni:15000 mattoni:32500 ferro:12500 ferro:76500 catino:16500 catino:36500 quattro:17500 quattro:37000 collina:15500 collina:32000 inglese:24500 inglese:51500 spagnolo:25500 spagnolo:61000 moderno_it:24000 moderno_it:39000 tedesco:18500 tedesco:49000 francese:20500 francese:47500 sudamericano:17500 sudamericano:28500 olandese:26500 olandese:46000 comunale:13000 comunale:29000 provincia:24500';
const CASI = (process.env.CPM_CASI || (process.env.CPM_TUTTI ? TUTTI : 'quattro:17500 quattro:37000 inglese:24500 inglese:51500 arena:53000 tedesco:49000 provincia:24500 storico_it:71000')).split(' ').map(q => q.split(':'));
const SOGLIA = 0.5, FOTO = process.env.CPM_FOTO;
const srv = await startServer(), b = await launchBrowser();
async function caso([tpl, cap], rosso) {
  const { ctx, page, errs } = await apriPartita(b, srv.address().port, SAVE, { tod: process.env.CPM_TOD || 'day', tpl, vw: 384, vh: 758, init: { __CPM_STADIUM_CAP_FORCE: +cap, ...(rosso ? { __CPM_NO_G2732: 1 } : {}) }, installCdnRoutes, sleep });
  const r = await page.evaluate(foto => {
    const { scene: s, renderer } = window.__CPM3D, V = THREE.Vector3, rc = new THREE.Raycaster(), S = window.__CPM_JUMBO458, pan = [], sol = []; s.updateMatrixWorld(true);
    s.traverse(o => { if (!o.isMesh || o.isInstancedMesh || o.isSkinnedMesh) return; for (let a = o; a; a = a.parent) if (!a.visible) return;
      const g = o.geometry, p = g.parameters || {}, piano = g.type === 'PlaneGeometry'; if (!g.boundingSphere) g.computeBoundingSphere();
      if (piano && p.width === 28 && p.height === 2.4) pan.push(['nome', o]); else if (o.name === 'schermo2295') pan.push(['nord', o]); else if (S && piano && Math.abs(p.width - S.w) < .02 && Math.abs(p.height - S.h) < .02) pan.push(['casa', o]);
      if (!/folla|cielo|fondale|sagoma/.test(o.name) && g.boundingSphere.radius < 150 && !(o.material.transparent && o.material.opacity < .5)) sol.push(o); });
    const occhi = [[0, 1.6, 0], [42, 1.6, 0], [-42, 1.6, 0], [0, 1.6, 28], [0, 1.6, -28], [30, 1.6, 22], [-30, 1.6, -22], [0, 14, 40], [-20, 18, 30], [0, 8, -10]], cielo = {}; let peggio = null, coperti = 0;
    for (const [n, o] of pan) { const p = o.geometry.parameters, nn = new V(0, 0, 1).transformDirection(o.matrixWorld), c = o.getWorldPosition(new V()); let max = 0;
      for (const e of occhi) { const E = new V(...e); if (E.clone().sub(c).dot(nn) < 4) continue; /* di spalle o quasi di taglio */
        if (n === 'casa') for (const [u, v] of [[-.45, -.3], [0, -.3], [.45, -.3], [0, 0], [0, .4]]) { const w = o.localToWorld(new V(u * p.width, v * p.height, 0)), d = w.sub(E), h = []; rc.far = d.length() - .1; rc.set(E, d.normalize()); rc.near = 1; /* giro 3528: l'occhio (0,14,40) puo' cadere a 4 cm dietro l'insegna del nome, cioe' dentro la tribuna: quello che sta a meno di un'unita' dall'occhio non copre il tabellone */ for (const q of sol) if (q !== o) THREE.Mesh.prototype.raycast.call(q, rc, h); rc.near = 0; if (h.length) coperti++; }
        for (const u of [-.49, -.35, -.2, 0, .2, .35, .49]) { let g = 0; for (let d = .12; d < 8; d += .15) { const w = o.localToWorld(new V(u * p.width, -p.height / 2 - d, 0)); rc.set(E, w.sub(E).normalize()); rc.far = 400; const h = []; for (const q of sol) THREE.Mesh.prototype.raycast.call(q, rc, h); if (h.length) break; g += .15; }
          if (g > max) max = g; if (!peggio || g > peggio[0]) peggio = [g, c, e]; } }
      cielo[n] = Math.max(cielo[n] || 0, +max.toFixed(2)); }
    let img = null; if (foto && peggio) { const cam = new THREE.PerspectiveCamera(50, 384 / 758, .1, 600); cam.position.set(...peggio[2]); cam.lookAt(peggio[1]); cam.updateMatrixWorld(true); renderer.render(s, cam); img = renderer.domElement.toDataURL('image/jpeg', .9); }
    const pr = stadiumConfigFor({ id: 'trial-hero', name: 'Selezione Granata', lg: 'Provini', prestige: 40 }, {});
    return { pannelli: pan.length, cielo, coperti, provino: pr && pr.capacity, img }; }, !!FOTO);
  if (FOTO && r.img) fs.writeFileSync(`${FOTO}/${tpl}-${cap}${rosso ? '-prima' : ''}.jpg`, Buffer.from(r.img.split(',')[1], 'base64'));
  delete r.img; await ctx.close(); return { caso: tpl + ' ' + cap, rosso: !!rosso, ...r, errori: errs.length };
}
const coda = [...CASI.map(c => [c, 0]), ...CASI.filter(c => /quattro|inglese/.test(c[0])).map(c => [c, 1])], out = [];
await Promise.all([0, 1, 2].map(async () => { while (coda.length) { const r = await caso(...coda.shift()); console.log(r.rosso ? 'rosso' : 'verde', JSON.stringify(r)); out.push(r); } }));
await b.close(); srv.close();
const max = r => Math.max(...Object.values(r.cielo)), V = out.filter(r => !r.rosso), R = out.filter(r => r.rosso);
const v = V.every(r => r.pannelli >= 3 && max(r) <= SOGLIA && !r.coperti && r.provino > 0 && r.provino < 12000 && !r.errori), x = R.length > 0 && R.every(r => max(r) > SOGLIA);
console.log(v && x ? `VERDE: ${V.length} stadi, cielo sotto i LED al massimo ${Math.max(...V.map(max))}; braccio rosso visto rosso (fino a ${Math.max(...R.map(max))})` : `ROSSO: verde=${v} rosso visto=${x}`); process.exit(v && x ? 0 : 1);
