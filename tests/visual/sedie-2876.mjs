#!/usr/bin/env node
/* [giro 2876 · PO-3103] LE SEDIE DELLA RIUNIONE TECNICA HANNO LO SCHIENALE IN UN PEZZO SOLO. Erano cinque assicelle dritte affiancate: da dietro, l'inquadratura di tutta la riunione,
   il bordo faceva i gradini. COME MISURA: monta la riunione, manda un raggio da dietro ogni 4 mm lungo lo schienale della sedia piu' vicina e cerca i gradini, cioe' di quanto la
   superficie devia dalla retta fra i due punti vicini. Verde (sala del club e hotel): gradino massimo sotto 0,6 mm e nessun buco. Rosso __CPM_NO_G2876: oltre 1,5 mm. Uso: node sedie-2876.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(); let male = 0;
async function braccio(liv, dove, rosso) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 480 } }), page = await ctx.newPage(); await installCdnRoutes(page); await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G2876 = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([liv, dove]) => {
    const O = THREE.WebGLRenderer, N = function (o) { const r = new O(o), f = r.render.bind(r); r.render = function (s, c) { if (s && s.isScene && c && c.isPerspectiveCamera) window.__SC = s; return f(s, c); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    window.__CPM_R2789_T = 1; window.__CPM_TIENI1095 = 1; document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    const A = eval('CLUBS'), C = A.filter(c => c.lg === A[0].lg), me = C[0], o = C[3], P = { club: me, season: 3, week: 20, proStatus: 'pro', name: 'Marco Ferrante', coach: { name: 'Ezio Marangoni' }, standings: C.map((c, i) => ({ id: c.id, played: 18, pts: 40 - i, gf: 38 - i, ga: 14 + i, gd: 24 - 2 * i })) };
    const d = { ...eval('dati2789')(P, { type: 'league', opponentId: o.id, isHome: dove !== 'hotel' }, o, { tipo: 'big', etichetta: 'Big match' }, null), compagni: ['Dario Lenzi', 'Marek Holub', 'Tiago Moura', 'Sam Okoye', 'Luca Berti'], passo: 0, liv };
    ReactDOM.createRoot(el).render(React.createElement(eval('StaffStage2576'), { tipo: 'riunione', liv, club: me, avatarId: 3, nome: P.name, heroNum: 9, val: { riunione: d } })); }, [liv, dove]);
  await page.waitForFunction(() => window.__CPM_S2576 && (window.__CPM_S2576.pronta || window.__CPM_S2576.err) && window.__SC, null, { timeout: 120000 }).catch(() => {}); await sleep(600);
  const m = await page.evaluate(() => { const S = window.__SC; if (!S) return null; S.updateMatrixWorld(true); const F = []; S.traverse(o => { if (o.isMesh && !o.isSkinnedMesh && !o.isInstancedMesh && o.visible && o.geometry.attributes.position) F.push(o); });
    const R = new THREE.Raycaster(), Z = [], X0 = -0.40; for (let x = -0.17; x <= 0.1701; x += 0.004) { R.set(new THREE.Vector3(X0 + x, 0.8, 2.15), new THREE.Vector3(0, 0, -1)); R.far = 0.8; const h = R.intersectObjects(F, false)[0]; Z.push(h ? h.point.z : null); }
    let g = 0; for (let i = 1; i < Z.length - 1; i++) if (Z[i - 1] != null && Z[i] != null && Z[i + 1] != null) g = Math.max(g, Math.abs(Z[i] - (Z[i - 1] + Z[i + 1]) / 2)); return { punti: Z.length, buchi: Z.filter(z => z == null).length, mm: +(g * 1000).toFixed(2) }; });
  await ctx.close(); return m; }
const dillo = (n, m, ok) => { console.log(`${ok ? '✓' : '✗'} ${n}: ${m ? `gradino massimo ${m.mm} mm, buchi ${m.buchi} su ${m.punti}` : 'non giudicato'}`); if (!ok) male++; };
for (const [l, d] of [[3, 'casa'], [1, 'hotel']]) { const m = await braccio(l, d, 0); dillo(`verde ${d}`, m, m && !m.buchi && m.mm < 0.6); }
const r = await braccio(3, 'casa', 1); dillo('rosso', r, r && r.mm > 1.5);
await b.close(); srv.close(); console.log(male ? 'ROSSO' : 'VERDE'); process.exit(male ? 1 : 0);
