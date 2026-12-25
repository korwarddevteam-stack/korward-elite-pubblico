#!/usr/bin/env node
/* [giro 2625 · PO-2852, Antonio 25/12 «Cura tutte le scene 3d»] GUARDIANO: IL PULLMAN SCOPERTO DELLA PARATA REGGE DA VICINO.
   La parata si monta da sola (?cpmtest=1, 412x915), pagina nuova per braccio; le misure sono raggi contro le superfici VISIBILI del pullman e un
   fotogramma di prova da tre quarti. VERDE: (A) le quattro ruote stanno dentro la fiancata (sporgono al massimo a x 3,21) e attorno alla gomma c'e' il
   passaruota (la carrozzeria non si incontra a 1,11 dal mozzo); (B) la scritta e' su tutte e due le fiancate e di sbieco si vede bianca; (C) retro coi
   fanali e ombra sulla strada; (D) al massimo 10 disegni in piu' del braccio rosso; (E) nessun errore di pagina.
   ROSSO window.__CPM_NO_G2625: A e C devono cadere. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
async function braccio(rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G2625 = 1; }, rosso);
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(500);
  await page.evaluate(C => {
    const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o), R = r.render.bind(r); window.__q = { r, R }; r.render = (s, c) => { if (c && c.isPerspectiveCamera) { window.__q.s = s; window.__q.c = c; } return R(s, c); }; return r; }; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(ParataBus3D, { club: C, euroWin: false, avatarId: 3, heroNum: 9 }));
  }, CLUB);
  await page.waitForFunction(() => window.__CPM_PARATA && window.__CPM_PARATA.g705 && window.__CPM_PARATA.g705.pronta, null, { timeout: 120000 }).catch(() => {});
  await sleep(2500);
  const m = await page.evaluate(() => {
    const q = window.__q, B = window.__CPM_PARATA.bus, V = (x, y, z) => new THREE.Vector3(x, y, z); B.updateMatrixWorld(true);
    const vis = []; const giro = o => { if (!o.visible) return; if (o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && !(o.material && !Array.isArray(o.material) && o.material.transparent)) vis.push(o); if (o.isSkinnedMesh || o.isBone) return; o.children.forEach(giro); }; giro(B);
    const rc = new THREE.Raycaster(); const colpo = (y, z, s) => { const a = B.localToWorld(V(s * 9, y, z)), d = B.localToWorld(V(0, y, z)).sub(a).normalize(); rc.set(a, d); const h = rc.intersectObjects(vis, false)[0]; return h ? Math.abs(B.worldToLocal(h.point.clone()).x) : 0; };
    let fuori = 0, aperto = 0, tot = 0;
    for (const s of [1, -1]) for (const z of [-5.6, 5.6]) {
      for (const [dy, dz] of [[0.95, 0], [0.5, 0.75], [0.5, -0.75], [0, 0.9], [0, -0.9]]) fuori = Math.max(fuori, colpo(1.05 + dy, z + dz, s));
      for (const a of [30, 60, 90, 120, 150]) { tot++; const x = colpo(1.05 + 1.11 * Math.sin(a * Math.PI / 180), z + 1.11 * Math.cos(a * Math.PI / 180), s); if (x < 3.17) aperto++; }
    }
    /* di sbieco: il pannello bianco della scritta si deve vedere, su tutte e due le fiancate */
    const bianco = []; const R = q.r, d0 = R.getSize(new THREE.Vector2()), pr = R.getPixelRatio(); R.setPixelRatio(1); R.setSize(600, 500, false);
    for (const s of [1, -1]) { const c = new THREE.PerspectiveCamera(48, 1.2, 0.1, 300); c.position.copy(B.localToWorld(V(s * 9, 3, 13))); c.lookAt(B.localToWorld(V(0, 2.6, 3))); c.updateMatrixWorld(true); q.R(q.s, c);
      const g = R.getContext(); let ok = 0; for (const z of [3.9, 3.6, -3.4]) { const p = B.localToWorld(V(s * 3.24, 1.9, z)).project(c), px = new Uint8Array(4); g.readPixels(Math.round((p.x + 1) * 300), Math.round((p.y + 1) * 250), 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); if (Math.min(px[0], px[1], px[2]) > 150) ok++; } bianco.push(ok); }
    const c2 = new THREE.PerspectiveCamera(48, 1.2, 0.1, 300); c2.position.copy(B.localToWorld(V(5, 2.4, -14))); c2.lookAt(B.localToWorld(V(0, 2.6, -8))); q.R(q.s, c2); const foto = R.domElement.toDataURL('image/jpeg', 0.85);
    const g = R.getContext(); const buf = new Uint8Array(600 * 500 * 4); g.readPixels(0, 0, 600, 500, g.RGBA, g.UNSIGNED_BYTE, buf); let fan = 0; for (let i = 0; i < buf.length; i += 4) if (buf[i] > 200 && buf[i + 1] < 90 && buf[i + 2] < 90) fan++;
    R.setPixelRatio(pr); R.setSize(d0.x, d0.y, false); q.R(q.s, q.c); const om = q.s.getObjectByName('ombra2625');
    return { fuori: +fuori.toFixed(3), aperto, tot, bianco, fanali: fan, ombra: !!(om && om.visible), disegni: R.info.render.calls, foto };
  });
  fs.mkdirSync('out/parata-bus-2625', { recursive: true }); fs.writeFileSync(`out/parata-bus-2625/retro-${rosso ? 'prima' : 'dopo'}.jpg`, Buffer.from(m.foto.split(',')[1], 'base64')); delete m.foto;
  m.pe = pe; await ctx.close(); return m;
}
const v = await braccio(false), r = await braccio(true); await b.close(); srv.close();
const A = m => m.fuori > 2.5 && m.fuori <= 3.21 && m.aperto === m.tot, C = m => m.fanali > 60 && m.ombra;
const ok = { A: A(v), B: v.bianco[0] >= 2 && v.bianco[1] >= 2, C: C(v), D: v.disegni <= r.disegni + 10, E: v.pe.length === 0 }, rossoOk = !A(r) && !C(r);
console.log(JSON.stringify({ verde: v, rosso: r })); console.log('esiti', JSON.stringify(ok), 'rosso', rossoOk ? 'ok' : 'NON ROSSO');
const t = Object.values(ok).every(Boolean) && rossoOk; console.log(t ? '✅ parata-bus-2625 VERDE' : '❌ parata-bus-2625 ROSSO'); process.exit(t ? 0 : 1);
