#!/usr/bin/env node
/* [giro 3388 · PO-3615] GUARDIANO valigia-presa-3388 — `npm run valigia-presa-3388`. L'ULTIMO GIORNO DI MERCATO, atto «Parto»: la mano stringe il manico.
   D) ogni dito, pollice compreso, passa a 17-31 mm dall'asse del manico (sotto entra nel manico, sopra non lo tocca); P) il polso non supera 62 gradi;
   O) sotto la valigia c'e' l'ombra. ROSSO window.__CPM_NO_G3388: almeno due dita fuori misura e niente ombra. «Non giudicato» = rosso. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium'; if (!process.env.PLAYWRIGHT_BROWSERS_PATH) process.env.PLAYWRIGHT_BROWSERS_PATH = '/opt/pw-browsers';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(), b = await launchBrowser(), guai = [], dice = (ok, t) => { console.log(`  ${ok ? 'ok' : 'NO'} ${t}`); if (!ok) guai.push(t); };
async function misura(rosso) { const pg = await (await b.newContext({ viewport: { width: 384, height: 758 } })).newPage(), pe = []; pg.on('pageerror', e => pe.push(String(e.message).slice(0, 160))); await installCdnRoutes(pg);
  await pg.addInitScript(r => { Object.assign(window, { __CPM_GLB: true, __CPM_TIENI1095: 1, __CPM_TETTO1050: 90000 }); if (r) window.__CPM_NO_G3388 = true; }, rosso);
  await pg.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await pg.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await pg.evaluate(() => { const add = THREE.Object3D.prototype.add; THREE.Object3D.prototype.add = function (...a) { if (this.isScene) window.__SC = this; return add.apply(this, a); };
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:9999'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(Mercato2805, { n: { h: 23, club: 'Real Marina', variante: 0 }, player: { name: 'Marco Ferrante', avatarId: 3, jerseyNum: 9, club: CLUBS[3], stats: {}, season: 3 }, onFine: () => {} })); });
  const su = await pg.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_S2576; return s && s.pronta && s.fotogrammi > 5 && s.manico && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 110000 }).then(() => 1, () => 0);
  if (!su) { await pg.close(); return { err: 'scena non pronta', pe }; }
  const f0 = await pg.evaluate(() => { window.__CPM_N2804_U = 3; window.__CPM_N2804.vai('parto'); return window.__CPM_S2576.fotogrammi; }); await pg.waitForFunction(f => window.__CPM_S2576.u === 3 && window.__CPM_S2576.fotogrammi > f + 25, f0, { timeout: 60000 }).catch(() => {});
  const r = await pg.evaluate(() => { const S = window.__SC, m = S.getObjectByName('manico2805'); if (!m) return { err: 'manico non trovato' }; S.updateMatrixWorld(true); const V = () => new THREE.Vector3(), O = m.getWorldPosition(V()), A = V().setFromMatrixColumn(m.matrixWorld, 0).normalize(); let sk = null; S.traverseVisible(o => { if (!sk && o.isSkinnedMesh && o.skeleton.bones.some(x => x.name === 'thumb_03_l')) sk = o.skeleton; }); if (!sk) return { err: 'mano non trovata' };
    const w = n => sk.bones.find(x => x.name === n + '_l').getWorldPosition(V()), z = V(), D = {};
    for (const f of ['index', 'middle', 'ring', 'pinky', 'thumb']) { const p = [1, 2, 3].map(k => w(f + '_0' + k)); p.push(p[2].clone().add(p[2].clone().sub(p[1]).multiplyScalar(0.85))); let d = 9; for (let i = 0; i < 3; i++) for (let k = 0; k <= 10; k++) { z.lerpVectors(p[i], p[i + 1], k / 10).sub(O); const u = z.dot(A); d = Math.min(d, Math.hypot(z.addScaledVector(A, -u).length(), Math.max(0, Math.abs(u) - 0.09))); } D[f] = +(d * 1000).toFixed(1); }
    const h = w('hand'); return { D, polso: Math.round(h.clone().sub(w('lowerarm')).angleTo(w('middle_01').sub(h)) * 57.3), ombra: S.getObjectByName('ombra3388') ? 1 : 0 }; }); r.pe = pe; await pg.close(); return r; }
const [v, r] = await Promise.all([misura(false), misura(true)]), fuori = x => Object.values(x.D || {}).filter(d => d < 17 || d > 31).length;
dice(!v.err && !v.pe.length && fuori(v) === 0, `D ogni dito sul manico (17-31 mm dall'asse) ${JSON.stringify(v)}`); dice(!v.err && v.polso <= 62, `P polso ${v.polso} gradi`); dice(!v.err && v.ombra === 1, `O ombra sotto la valigia ${v.ombra}`);
dice(!r.err && fuori(r) >= 2 && !r.ombra, `ROSSO __CPM_NO_G3388: dita fuori misura ${fuori(r)}, ombra ${r.ombra} ${JSON.stringify(r)}`);
await b.close(); srv.close(); console.log(`${guai.length ? 'ROSSO' : 'VERDE'} valigia-presa-3388${guai.length ? ': ' + guai.length + ' prove cadute' : ''}`); process.exit(guai.length ? 1 : 0);
