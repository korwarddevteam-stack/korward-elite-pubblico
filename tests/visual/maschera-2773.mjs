// [giro 2773 · PO-3000] LA MASCHERA DELL'OSSIGENO STA SUL VISO (Antonio 25/12: «non è attaccata al viso»).
// Test da sforzo del centro (preparatore, livello 3), eroe che corre, tre volti (chiaro con la barba, ricci, scuro).
// In 8 momenti della corsa, sui vertici veri (ossa applicate), misura: distanza del bordo dalla pelle; viso che buca il guscio;
// elastici lontani dalla testa; capi del tubo; passo del tubo fra due fotogrammi. Verde: tutto a contatto. Rosso __CPM_NO_G2773 = maschera di prima.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const val = { vel: 74, fis: 71, forma: 68, fatica: 22, bpm: 170, riposo: 55 };
const srv = await startServer(), b = await launchBrowser(); let ok = true;
const no = (c, m) => { if (!c) { ok = false; console.log('  ✗ ' + m); } };
async function braccio(volto, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 480 } }), pg = await ctx.newPage(); await installCdnRoutes(pg);
  const pe = []; pg.on('pageerror', e => pe.push(String(e.message).slice(0, 200)));
  if (rosso) await pg.addInitScript(() => { window.__CPM_NO_G2773 = 1; });
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load' });
  await pg.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await pg.evaluate(p => {
    window.__CPM_TIENI1095 = 1; window.__CPM_TETTO1050 = 90000; window.__CPM_EROE23 = p.eroe;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(eval('StaffStage2576'), p));
  }, { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, val, tipo: 'prep', liv: 3, eroe: { nome: 'Marco Ferrante', volto, avatarId: 3, ruolo: 'Attaccante', col: '#8a1c2b', col2: '#f2d14b' } });
  await pg.waitForFunction(() => window.__CPM_S2576 && (window.__CPM_S2576.pronta || window.__CPM_S2576.err), null, { timeout: 120000 });
  await pg.waitForFunction(() => { const v = window.__CPM_VELO1029; return v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 100000 }).catch(() => {});
  await sleep(1500);
  const r = { n: 0, bordo: 0, buca: 0, elast: 0, tuboA: 0, tuboB: 0, err: null };
  const moto = () => r.ys ? (Math.max(...r.ys) - Math.min(...r.ys)) * 1000 : 0;
  // almeno 8 momenti, e si va avanti (fino a 30) finche' la testa non ha fatto un passo intero: a pochi fotogrammi al secondo 8 campioni possono cadere nello stesso punto della falcata
  for (let i = 0; i < 30 && (i < 8 || moto() <= 6); i++) {
    const m = await pg.evaluate(() => {
      const T = THREE, S = window.__CPM_S2576, mm = v => v * 1000; if (S.errMaschera || S.errTubo) return { err: S.errMaschera || S.errTubo };
      const q = S.mas2773 && S.mas2773(); let guscio, viso, bordo = [], elast = [];
      const mondo = (o, i) => { const v = new T.Vector3().fromBufferAttribute(o.geometry.attributes.position, i); if (o.isSkinnedMesh) o.boneTransform(i, v); return v.applyMatrix4(o.matrixWorld); };
      if (q) { guscio = q.m; viso = q.viso; } else { let R = S.bocca; while (R && R.parent) R = R.parent; if (!R) return { err: 'niente maschera' };
        const L = []; R.traverse(o => { if (o.isSkinnedMesh && o.visible) { o.geometry.computeBoundingBox(); const g = o.geometry.boundingBox; if (g.max.y > 1.6 && g.min.y > 1.2) L.push(o); } if (o.isMesh && o.geometry.type === 'SphereGeometry' && Math.abs(o.scale.x - 0.043) < 1e-4) guscio = o; });
        if (!guscio) return { err: 'niente palla' }; const C = new T.Vector3().setFromMatrixPosition(guscio.matrixWorld); viso = L.sort((a, c) => mondo(a, 0).distanceTo(C) - mondo(c, 0).distanceTo(C))[0]; }
      const P = viso.geometry.attributes.position, ix = viso.geometry.index, W = []; for (let k = 0; k < P.count; k++) W.push(mondo(viso, k));
      const tri = []; for (let k = 0; k < (ix ? ix.count : P.count); k += 3) tri.push([0, 1, 2].map(e => W[ix ? ix.getX(k + e) : k + e]));
      const tr = new T.Triangle(), c = new T.Vector3(), dist = p => { let d = 9; for (const t of tri) { if (t[0].distanceTo(p) > 0.12) continue; tr.set(...t); tr.closestPointToPoint(p, c); const e = c.distanceTo(p); if (e < d) d = e; /* un triangolo senza area da' NaN e cancellava tutta la misura */ } return d; };
      const G = guscio.geometry.attributes.position;
      // assi della testa nel mondo: avanti dell'osso, dalla maschera stessa
      const B = viso.skeleton.bones.findIndex(x => x.name === 'head'), M = viso.skeleton.bones[B].matrixWorld.clone().multiply(viso.skeleton.boneInverses[B]).multiply(viso.bindMatrix), I = M.clone().invert(), scala = new T.Vector3().setFromMatrixColumn(M, 2).length();
      if (q) { for (let k = q.N; k < 2 * q.N; k += 2) bordo.push(dist(mondo(guscio, k))); for (let k = q.nF; k < G.count; k += 22) elast.push(dist(mondo(guscio, k))); }
      else { // il contorno della palla visto da davanti: per 28 direzioni il vertice piu' esterno
        const X = []; for (let k = 0; k < G.count; k++) { const w = mondo(guscio, k); X.push([w, w.clone().applyMatrix4(I)]); } const c0 = new T.Vector3().setFromMatrixPosition(guscio.matrixWorld).applyMatrix4(I);
        for (let a = 0; a < 28; a++) { const dx = Math.cos(a / 28 * 6.283), dy = Math.sin(a / 28 * 6.283); let m = -9, w = null; for (const [p, l] of X) { const s = (l.x - c0.x) * dx + (l.y - c0.y) * dy; if (s > m) { m = s; w = p; } } bordo.push(dist(w)); } }
      // il viso che buca il guscio: raggio dal davanti, parallelo all'asse della testa
      const gt = [], gi = guscio.geometry.index, H = []; for (let k = 0; k < G.count; k++) H.push(mondo(guscio, k).applyMatrix4(I)); for (let k = 0; k < gi.count; k += 3) { const t = [0, 1, 2].map(e => gi.getX(k + e)); if (!q || Math.max(...t) < q.nF) gt.push(t.map(e => H[e])); }
      const cx = H.slice(0, q ? q.N : G.count).reduce((s, p) => s + p.x, 0) / (q ? q.N : G.count), cy = q ? 1.5705 : H.reduce((s, p) => s + p.y, 0) / G.count, ray = new T.Ray(), hit = new T.Vector3(); let buca = 0;
      for (const w of W) { const l = w.clone().applyMatrix4(I); if (l.z < 0.05 || Math.hypot((l.x - cx) / 0.028, (l.y - cy) / 0.032) > 1) continue; ray.origin.set(l.x + 0.0013, l.y + 0.0007, 0.4); ray.direction.set(0, 0, -1); let z = -9; for (const t of gt) if (ray.intersectTriangle(...t, false, hit)) z = Math.max(z, hit.z); buca = Math.max(buca, l.z - z); }
      let tuboA = 99, tuboB = 99; if (q && q.tubo) { const p = new T.Vector3(), d = new T.Vector3(); q.bocca(p, d); const t = q.tubo.geometry.attributes.position, cen = i => { const s = new T.Vector3(); for (let k = 0; k < 10; k++) s.add(new T.Vector3().fromBufferAttribute(t, i * 10 + k)); return s.multiplyScalar(0.1); }; tuboA = mm(cen(0).distanceTo(p)); const e = cen(t.count / 10 - 1); let R = q.tubo; while (R.parent) R = R.parent; const rc = new T.Raycaster(e.clone().add(new T.Vector3(0, 0.05, 0)), new T.Vector3(0, -1, 0)); const h = rc.intersectObjects(R.children.filter(o => !o.isSkinnedMesh && o !== q.tubo), true).filter(x => x.object !== q.tubo && !x.object.isSkinnedMesh); tuboB = h.length ? mm(Math.abs(h[0].point.y - e.y)) : 99; }
      const ord = bordo.slice().sort((x, y) => x - y); return { scala, bordo: mm(ord[Math.floor(ord.length * 0.95)]), elast: elast.length ? mm(elast.sort((x, y) => x - y)[Math.floor(elast.length * 0.95)]) : 0, buca: mm(Math.max(0, buca)), tuboA, tuboB, y: W[0].y };
    });
    if (m.err) { r.err = m.err; break; } r.n++; for (const k of ['bordo', 'buca', 'elast', 'tuboA', 'tuboB']) r[k] = Math.max(r[k], m[k]); (r.ys = r.ys || []).push(m.y); await sleep(170 + (i % 5) * 60);
  }
  r.corre = moto(); delete r.ys; r.pe = pe.join('|'); await ctx.close();
  console.log(`${rosso ? 'ROSSO' : 'VERDE'} volto ${volto}: ` + Object.entries(r).map(([k, v]) => k + ' ' + (typeof v === 'number' ? v.toFixed(1) : v)).join(' · ')); return r;
}
const contatto = r => !r.err && r.n >= 8 && r.bordo <= 6 && r.buca <= 0.5;
for (const v of [7, 23, 64]) { const r = await braccio(v, false); no(contatto(r), `volto ${v}: bordo ${r.bordo.toFixed(1)} mm (max 6), viso fuori dal guscio ${r.buca.toFixed(1)} mm (max 0,5) ${r.err || ''}`); no(r.elast <= 14, `volto ${v}: elastico a ${r.elast.toFixed(1)} mm (max 14)`); no(r.tuboA <= 6 && r.tuboB <= 25, `volto ${v}: capi del tubo ${r.tuboA.toFixed(1)} / ${r.tuboB.toFixed(1)} mm`); no(r.corre > 5, `volto ${v}: la testa non si muove, prova non valida`); no(!r.pe, 'errore pagina ' + r.pe); }
const R = await braccio(7, true); no(!R.err && R.n >= 8 && !contatto(R), 'il rosso doveva fallire: ' + JSON.stringify(R));
await b.close(); srv.close(); console.log(ok ? 'maschera-2773 VERDE (3 volti in corsa, rosso rosso)' : 'maschera-2773 ROSSO'); process.exit(ok ? 0 : 1);
