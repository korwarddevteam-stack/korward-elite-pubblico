#!/usr/bin/env node
/* [giro 2535 · PO-2762] GUARDIANO: CHI ASPETTA IL PULLMAN SULLA PIAZZA.
   Scena montata da sola (telefono 412x915, corpi accesi), cronologia fermata a piu' istanti dopo che la gente e' pronta. Chiede:
     gente     12 corpi pronti senza errori; almeno 3 disegnati in ogni istante (0,3 · 2 · 3,5 · 5,2 · 6,5 s)
     interi    nessun corpo disegnato con un pezzo della maglia scartato da solo
     posto     nessuno dentro un altro (>= 0,6 u), ne' sulla corsia (z >= 1,2), ne' sulla traiettoria della camera (>= 1,2 u)
     leggibile a pullman fermo nessuno davanti al muso ne' al nome sulla fiancata (raggi dalla camera ai loro punti)
     sciarpe   almeno 5 nei colori del club; colori: nessuna trama sRGB nella scena che esce in lineare (pelle color mattone)
     costo     triangoli in piu' al massimo 80.000 nell'istante peggiore (misurati 72.000: la scena passa da 33 a 105 mila, la parata ne ha 350)
     tempi     la cronologia parte entro 1,4 s dal primo fotogramma (piu' il fotogramma in corso: sul banco il secondo arriva dopo 2,4 s, che compila) anche se la gente non e' pronta (modelli rallentati di 3,5 s) e chi arriva tardi
               non compare davanti alla camera
   CPM_ROSSO=1 gira con __CPM_NO_G2535: deve uscire rosso. */
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', ISTANTI = [0.3, 2, 3.5, 5.2, 6.5];
const PROPS = { club: { id: 'parm', n: 'FC Parmense', a: 'PAR', c: '#1d4ed8', c2: '#f8fafc' }, opp: { id: 'tor', n: 'Torino Granata', a: 'TOR', c: '#7f1d1d', c2: '#f8fafc' }, stadio: 'Stadio Olimpico Granata' };
const srv = await startServer(), b = await launchBrowser();
async function apri(no, lento) {
  const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p); const err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 160)));
  if (lento) await p.route('**/cgtrader-clip-rohr.glb*', async r => { await sleep(3500); await r.continue(); });
  await p.addInitScript(k => { localStorage.setItem('cpm-intro-seen', '1'); window.__CPM_GLB = true; if (k) window.__CPM_NO_G2535 = true; }, no);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => typeof window.__CPM_APRI1020 === 'function', null, { timeout: 90000 });
  await p.evaluate(() => { const O = THREE.WebGLRenderer, N = function (o) { const r = new O(o), R = r.render.bind(r); r.render = (s, c) => { r.info.autoReset = false; r.info.reset(); const q = R(s, c); window.__V2535 = { r, s, c, tri: r.info.render.triangles, dis: r.info.render.calls }; return q; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N; });
  return { p, err };
}
async function giro(no) {
  const { p, err } = await apri(no); await p.evaluate(q => { window.__CPM_FERMA1020 = 0; window.__CPM_APRI1020(q); }, PROPS);
  if (!no) await p.waitForFunction(() => window.__CPM_G1020 && window.__CPM_G1020.gente2535 && window.__CPM_G1020.gente2535.pronti, null, { timeout: 90000 });
  await p.waitForFunction(() => !!window.__CPM_AUT2450, null, { timeout: 60000 }).catch(() => {}); await sleep(600);/* [giro 2601] l'autista (giro 2450, ~16.000 triangoli) in tutti e due i bracci: il rosso misurava il primo istante prima che arrivasse */
  const out = [];
  for (const t of ISTANTI) { await p.evaluate(x => { window.__CPM_FERMA1020 = x; }, t); await p.waitForFunction(x => window.__CPM_G1020.tScena >= x - 0.01, t, { timeout: 60000 }); await sleep(1200);
    out.push(await p.evaluate(() => { const V = window.__V2535, P = window.__CPM_G1020.gente2535, T = THREE, F = P ? P.F : [], q = { tri: V.tri, dis: V.dis, visti: 0, tagliati: 0, sciarpe: 0, srgb: 0, copre: [], cam: V.c.position.toArray(), pos: F.map(f => f.av.position.toArray()) };
      for (const f of F) { f.av.traverse(m => { if (m.name === 'sciarpa2535') q.sciarpe++; if (m.isSkinnedMesh) { if (f.av.visible && m.frustumCulled) q.tagliati++; for (const c of [].concat(m.material)) if (c.map && c.map.encoding === T.sRGBEncoding && V.r.outputEncoding === T.LinearEncoding) q.srgb++; } }); if (f.av.visible) q.visti++; }
      const bus = V.s.children.find(o => o.isGroup && Math.abs(o.position.z + 6.3) < 0.01 && o.children.length > 20), xb = bus ? bus.position.x : 0, R = new T.Raycaster();
      for (const [n, x, y, z] of [['muso', xb - 6.3, 1.0, -6.3], ['muso', xb - 6.0, 2.2, -5.6], ['nome', xb - 1.6, 1.1, -5.0], ['nome', xb + 0.4, 1.1, -5.0]]) { const v = new T.Vector3(x, y, z), w = v.clone().project(V.c); if (Math.abs(w.x) > 1) continue; const d = v.clone().sub(V.c.position); for (const f of F) { if (!f.av.visible) continue; const c = f.av.position, k = Math.max(0, Math.min(1, ((c.x - V.c.position.x) * d.x + (c.z - V.c.position.z) * d.z) / (d.x * d.x + d.z * d.z))), px = V.c.position.x + d.x * k, pz = V.c.position.z + d.z * k, py = V.c.position.y + d.y * k; if (Math.hypot(px - c.x, pz - c.z) < 0.35 && py < c.y + 1.9) q.copre.push(n); } }
      return q; })); }
  const g = await p.evaluate(() => { const P = window.__CPM_G1020.gente2535; return P ? { n: P.n, e: P.errore } : null; }); await p.close(); return { out, g, err };
}
async function lento() {
  const { p, err } = await apri(false, true); const r = await p.evaluate(q => new Promise(ok => { const t0 = performance.now(); let via = null, comparsi = 0; const primi = []; const prima = new Set(); window.__CPM_APRI1020(q);
    const gira = () => { const G = window.__CPM_G1020; if (primi.length < 6) primi.push(Math.round(performance.now() - t0)); if (G) { if (via == null && G.pronta) via = G.attesa2535; const P = G.gente2535; if (P && P.F.length && P.pronti && G.tScena > 0.2) { const V = window.__V2535, fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(V.c.projectionMatrix, V.c.matrixWorldInverse)); P.F.forEach((f, i) => { const d = fr.containsPoint(new THREE.Vector3(f.av.position.x, 1, f.av.position.z)); if (f.av.visible && !prima.has(i)) { prima.add(i); if (d && !window['__F' + i]) comparsi++; } if (!d) window['__F' + i] = 1; }); } if (G.fine) return ok({ via, primi, comparsi, n: P ? P.n : 0 }); } if (performance.now() - t0 > 40000) return ok({ via, comparsi, scaduto: true }); requestAnimationFrame(gira); }; gira(); }), PROPS);
  await p.close(); return { ...r, err };
}
const [A, Z, L] = ROSSO ? [await giro(true), null, null] : [...await Promise.all([giro(false), giro(true)]), await lento()];/* i tempi da soli: in tre un fotogramma arriva a 8 s */
await b.close(); srv.close();
const guai = [...A.err]; if (!A.g || A.g.n < 12 || A.g.e) guai.push('gente: ' + JSON.stringify(A.g));
A.out.forEach((o, i) => { const t = ISTANTI[i]; if (o.visti < 3) guai.push(`${t}s: ${o.visti} persone vicine (minimo 3)`); if (o.tagliati) guai.push(`${t}s: ${o.tagliati} pezzi scartabili da soli`); if (o.srgb) guai.push(`${t}s: ${o.srgb} trame sRGB`); if (o.sciarpe < 5) guai.push(`${t}s: ${o.sciarpe} sciarpe`);
  if (t >= 5 && o.copre.length) guai.push(`${t}s: coperto ${o.copre.join(',')}`); for (const p of o.pos) { if (p[2] < 1.2) guai.push('uno sulla corsia'); if (Math.hypot(p[0] - o.cam[0], p[2] - o.cam[2]) < 1.2) guai.push(`${t}s: uno addosso alla camera`); }
  for (let a = 0; a < o.pos.length; a++) for (let c = 0; c < a; c++) if (Math.hypot(o.pos[a][0] - o.pos[c][0], o.pos[a][2] - o.pos[c][2]) < 0.6) guai.push(`sovrapposti ${a}/${c}`); });
if (Z) { const d = A.out.map((o, i) => o.tri - Z.out[i].tri); console.log('triangoli in piu\'', d.join(' '), '· disegni in piu\'', A.out.map((o, i) => o.dis - Z.out[i].dis).join(' ')); if (Math.max(...d) > 80000) guai.push(`costo: +${Math.max(...d)} triangoli`); }
if (L) { console.log('modelli lenti', JSON.stringify(L)); const passo = Math.max(...L.primi.slice(1).map((x, i) => x - L.primi[i])); if (L.via == null || L.via - passo > 1400) guai.push(`cronologia partita dopo ${L.via} ms`); if (L.comparsi) guai.push(`${L.comparsi} comparsi davanti alla camera`); guai.push(...L.err); }
console.log(JSON.stringify(A.out.map(o => [o.visti, o.sciarpe, o.tri, o.dis, o.copre.join()])));
const u = [...new Set(guai)]; console.log(`\npullman-gente-2535${ROSSO ? ' (braccio ROSSO)' : ''}: ${u.length ? 'ROSSO\n - ' + u.slice(0, 12).join('\n - ') : 'VERDE'}`); process.exit(u.length ? 1 : 0);
