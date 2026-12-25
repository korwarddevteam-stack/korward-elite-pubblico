/* Giro 2342 / PO-2569 — i fotografi dietro la porta non sono cloni e hanno una faccia. Nei primi piani del gol stanno alle spalle di chi esulta:
   erano tutti nella stessa posa, col teleobiettivo nero al posto del viso. Si costruisce la gente a bordo campo e, per ogni fotografo, si tirano raggi dal campo
   verso testa e busto: quanti colgono pelle all'altezza della testa, e quanto le sagome sono diverse fra loro. Rosso: __CPM_NO_G2342. */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
async function braccio(rosso) {
  const page = await b.newPage(); await installCdnRoutes(page); const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G2342 = 1; }, rosso);
  await page.goto(`http://127.0.0.1:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await page.waitForFunction(() => { try { return typeof bordo1679 === 'function' && !!window.THREE; } catch (e) { return false; } }, null, { timeout: 60000 });
  const r = await page.evaluate(() => { const pelle = [], maniche = new Set(), pose = new Set(); let n = 0;
    for (const seme of ['a|b', '#aa2233|#2244aa', 'x|y']) { const s = new THREE.Scene(); bordo1679(s, seme); s.updateMatrixWorld(true); const M = []; s.traverse(o => { if (o.name === 'bordo1679') M.push(o); }); const rc = new THREE.Raycaster();
      for (const [tipo, x, z] of window.__CPM_X1679.tutti) { if (tipo !== 'foto') continue; n++; const m = M.find(o => { o.geometry.computeBoundingBox(); return o.geometry.boundingBox.max.x * x > 0 && Math.sign(o.geometry.boundingBox.max.x + o.geometry.boundingBox.min.x) === Math.sign(x); });
        let p = 0, firma = ''; for (let y = .55; y < 1.36; y += .045) for (let d = -.3; d <= .3; d += .03) { rc.set(new THREE.Vector3(x - Math.sign(x) * 5, y, z + d), new THREE.Vector3(Math.sign(x), 0, 0)); const h = []; THREE.Mesh.prototype.raycast.call(m, rc, h); h.sort((a, c) => a.distance - c.distance);
          const c = h[0] ? Math.floor(h[0].uv.x * 16) : -1; if (y > 1 && Math.abs(d) < .13 && c >= 6 && c <= 9) p++; if (y < .95 && c >= 0 && c !== 3 && c !== 2 && Math.abs(d) > .16) maniche.add(c); if (y > .9) firma += c < 0 ? '.' : '#'; }
        pelle.push(p); pose.add(firma); } }
    pelle.sort((a, c) => a - c); return { n, pelleMediana: pelle[pelle.length >> 1], pelleMin: pelle[0], maniche: maniche.size, sagome: pose.size }; });
  await page.close(); return { ...r, errori: errs.length };
}
const [v, r] = await Promise.all([braccio(false), braccio(true)]); await b.close(); srv.close(); console.log('verde', JSON.stringify(v), '\nrosso', JSON.stringify(r));
/* misurato: pelle 15 contro 9, maniche 8 contro 4 */ const ok = q => q.n >= 18 && !q.errori && q.maniche >= 5 && q.pelleMediana >= 12;
console.log(ok(v) && r.n >= 18 && !ok(r) ? 'VERDE: fotografi diversi e col viso visibile; braccio rosso visto rosso' : `ROSSO: verde=${ok(v)} rosso visto=${!ok(r)}`); process.exit(ok(v) && !ok(r) ? 0 : 1);
