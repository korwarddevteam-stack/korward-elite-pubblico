#!/usr/bin/env node
/* [giro 2186 · PO-2413 «migliora tutti i dettagli 3D»] GUARDIANO: LA TESTA E' TONDA (banco teste-470.html, teste vere, due bracci, circa 15 s).
   Su quattro figurine e due livelli di dettaglio, sulla geometria che si disegna (dopo volume dei capelli e forma del volto), nella zona dei capelli lontano dalle orecchie:
   SPIGOLO  = angolo fra due facce vicine, gradi, pesato sulla lunghezza del lato (99esimo percentile): e' l'angolo che si vede sulla sagoma;
   PIEGHE   = triangoli rivolti in dentro (schegge chiare); FESSURE = lati con una faccia sola oltre a quelli del file; TRIANGOLI entro il tetto; NODO = codino con normali lisce.
   Rosso __CPM_NO_G2186: spigoli alti e nodo sfaccettato. «Non giudicato» = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const camp = [7, 60, 140, 230].map(i => tutti[i]), TETTO = { lod0: 9500, lod1: 4000 };
const srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx);
const gira = async rosso => { const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2186 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) for (const lod of ['lod0', 'lod1']) out.push(await p.evaluate(async ([n, file, pelle, lod]) => { const S = TESTE470, c = await LAB.corpo(lod); LAB.mostra(lod); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = Date.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && Date.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    if (!(c.av.userData.testa470 && c.av.userData.testa470.geo)) return { n, lod };
    const aperti = g => { const rep = _salda470(g), I = g.index.array, N = rep.length, Q = new Map(); for (let t = 0; t < I.length; t += 3) for (let k = 0; k < 3; k++) { const a = rep[I[t + k]], d = rep[I[t + (k + 1) % 3]]; if (a === d) continue; const h = Math.min(a, d) * N + Math.max(a, d); Q.set(h, (Q.get(h) || 0) + 1); } return [...Q.values()].filter(v => v === 1).length; };
    const file0 = await new Promise(r => _glb470(_base470() + 'assets/teste470/testa-' + lod + '.glb').then(r)), src = S.geo[lod], C = src.attributes.color, K = C.itemSize, q = C.array instanceof Float32Array ? 1 : 255, rep = _salda470(src);
    const g = c.testa.geometry, P = g.attributes.position, I = g.index.array, N = P.count, V = i => new THREE.Vector3().fromBufferAttribute(P, i), CC = new THREE.Vector3(S.CX, S.CY, S.CZ), E = new Map(), or = []; for (let i = 0; i < N; i++) if (C.array[i * K + 1] / q > .02) or.push(V(i));
    const lontano = v => or.every(o => o.distanceToSquared(v) > .0004); let pieghe = 0, lati = [];
    for (let t = 0; t < I.length; t += 3) { const v = [0, 1, 2].map(k => I[t + k]); if (v.some(i => C.array[i * K] / q < .9)) continue; const [x, y, z] = v.map(V), f = y.clone().sub(x).cross(z.clone().sub(x)), ar = f.length() / 2; if (ar < 2e-7) continue; f.normalize(); const m = x.clone().add(y).add(z).divideScalar(3); if (!lontano(m)) continue; if (f.dot(m.sub(CC).normalize()) < 0) pieghe++;
      for (let k = 0; k < 3; k++) { const a = rep[v[k]], d = rep[v[(k + 1) % 3]], h = Math.min(a, d) + '_' + Math.max(a, d), e = E.get(h); if (e) lati.push([Math.acos(Math.max(-1, Math.min(1, e.dot(f)))) * 180 / Math.PI, V(a).distanceTo(V(d))]); else E.set(h, f); } }
    lati.sort((x, y) => x[0] - y[0]); const tot = lati.reduce((s, l) => s + l[1], 0); let s = 0, sp = 0; for (const l of lati) { s += l[1]; if (s >= tot * .99) { sp = l[0]; break; } }
    let nodo = null; c.av.traverse(o => { if (o.userData && o.userData.nodo470) { const A = o.geometry.attributes, M = new Map(); nodo = 0; for (let i = 0; i < A.position.count; i++) { const h = [0, 1, 2].map(k => Math.round(A.position.array[i * 3 + k] * 1e4)).join(), v = new THREE.Vector3().fromBufferAttribute(A.normal, i), e = M.get(h); if (e) nodo = Math.max(nodo, Math.acos(Math.min(1, e.dot(v))) * 180 / Math.PI); else M.set(h, v); } } });
    return { n, lod, lati: lati.length, spigolo: sp, pieghe, fessure: aperti(src) - aperti(file0), tri: I.length / 3, nodo }; }, [num(m), '../../' + m.file, PELLE[num(m)] || null, lod]));
  await p.close(); return { out, err }; };
const [V, R] = await Promise.all([gira(0), gira(1)]); await b.close(); srv.close();
if (V.err.length || R.err.length || [...V.out, ...R.out].some(o => !(o.lati > 200)) || !V.out.some(o => o.nodo !== null)) { console.log('NON GIUDICATO = rosso', V.err[0] || R.err[0] || JSON.stringify([...V.out, ...R.out])); process.exit(1); }
const max = (o, l, k) => Math.max(...o.filter(x => x.lod === l && x[k] !== null).map(x => x[k])), min = (o, l, k) => Math.min(...o.filter(x => x.lod === l && x[k] !== null).map(x => x[k]));
for (const [e, o] of [['ROSSO (__CPM_NO_G2186)', R.out], ['VERDE', V.out]]) for (const l of ['lod0', 'lod1']) console.log(`[tondo-2186] ${e} ${l}: spigolo ${min(o, l, 'spigolo').toFixed(1)}-${max(o, l, 'spigolo').toFixed(1)} gradi · pieghe ${max(o, l, 'pieghe')} · fessure nuove ${max(o, l, 'fessure')} · triangoli ${max(o, l, 'tri')} · codino ${max(o, l, 'nodo').toFixed(0)} gradi`);
const okV = max(V.out, 'lod0', 'spigolo') <= 10 && max(V.out, 'lod1', 'spigolo') <= 22 && V.out.every(o => o.pieghe === 0 && o.fessure <= 0 && o.tri <= TETTO[o.lod] && !(o.nodo > 2)), okR = min(R.out, 'lod1', 'spigolo') > 40 && min(R.out, 'lod0', 'spigolo') > 12 && R.out.some(o => o.nodo > 10);
/* misurato: verde 7,0 e 14,8 gradi, rosso 14,4 e 61,9 */
console.log(okV ? 'VERDE' : 'ROSSO', '·', okR ? 'rosso come atteso' : 'il rosso NON separa'); process.exit(okV && okR ? 0 : 1);
