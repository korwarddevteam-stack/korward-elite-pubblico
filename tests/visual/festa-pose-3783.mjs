#!/usr/bin/env node
/* GUARDIANO giro 3783 (PO-4010): nelle feste nessuno resta con UN SOLO braccio teso in alto (si puo' fraintendere) ne' con la testa rovesciata all'indietro. Sul corpo vero si suonano a 60 passi
   tutte le clip di festa del pacchetto rohr e le esultanze a mano. Un braccio teso solo = mano fra 10 e 78 gradi sopra la spalla col gomito quasi dritto (< 35 gradi) e l'altra mano oltre 25 gradi
   sotto la spalla. Testa: verso del viso contro la posa ferma `idle`, mediana sui 60 passi (atan2: oltre i 90 gradi non si ripiega). VERDE: braccio solo in al massimo 5 passi su 100 e testa
   entro 60 gradi in ogni gesto. `rohr-fist-up-cheering` e' il pugno chiuso che pompa: ammesso solo se si muove (corsa >= 15 gradi). ROSSO (__CPM_NO_G3783): `pointing-up-cheering` col braccio solo
   in almeno 25 passi su 100 e `hands-up-looking-up` con la testa oltre 90 gradi. Uso: npm run festa-pose-3783 */
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser(), IND = 'rohr-pointing-up-cheering', SU = 'rohr-hands-up-looking-up', PUGNO = 'rohr-fist-up-cheering';
async function braccio(rosso) { const ctx = await b.newContext(), p = await ctx.newPage(); await installCdnRoutes(p); if (rosso) await p.addInitScript(() => { window.__CPM_NO_G3783 = 1; });
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => { try { return typeof loadGLB === 'function' && typeof corpoCG23 === 'function' && typeof _esulta577 === 'function'; } catch (e) { return false; } }, null, { timeout: 90000 });
  const r = await p.evaluate(async rosso => { const T = THREE, V = T.Vector3, D = 180 / Math.PI, [pk, ro] = await Promise.all(['cgtrader-review-lod1-kit-adapter', 'cgtrader-clip-rohr'].map(n => loadGLB('./assets/' + n + '.glb')));
    const av = corpoCG23(pk, { shirt: '#a00', shorts: '#fff', socks: '#a00', altezza: 1.8 }), B = {}; av.traverse(o => { if (o.isBone && !B[o.name]) B[o.name] = o; }); const P = n => B[n].getWorldPosition(new V()), id = pk.animations.find(c => c.name === 'idle'), C = [], R = {};
    for (const n of ['clapping-hands-up', 'fist-up-cheering', 'pointing-up-cheering', 'standing-clapping', 'clapping-and-agree', 'clap-twice-hand-up', 'swaying-arms', 'hands-up-swaying', 'hands-up-looking-up']) { const c = ro.animations.find(a => a.name === 'rohr-' + n); if (c) C.push([c.name, c]); }
    if (!rosso) for (const n of [...Object.keys(CHIAVI577), ...Object.keys(CHIAVI2326)]) { const c = _esulta577(id, av, n); if (c) C.push(['mano/' + n, c]); }
    const suona = (c, N, f) => { const mx = new T.AnimationMixer(av); mx.clipAction(c).play(); for (let k = 0; k < N; k++) { mx.setTime(c.duration * k / N); av.updateMatrixWorld(true); f(); } mx.stopAllAction(); mx.uncacheRoot(av); };
    let q0 = null; suona(id, 1, () => { q0 = B.head.getWorldQuaternion(new T.Quaternion()).invert(); });
    for (const [nome, c] of C) { let solo = 0; const te = [], el = []; suona(c, 60, () => { const o = {}; for (const s of ['l', 'r']) { const u = P('upperarm_' + s), e = P('lowerarm_' + s), h = P('hand_' + s); o[s] = [Math.asin(h.clone().sub(u).normalize().y) * D, e.clone().sub(u).angleTo(h.clone().sub(e)) * D]; }
        const su = s => o[s][0] > 10 && o[s][0] < 78 && o[s][1] < 35; if ((su('l') && o.r[0] < -25) || (su('r') && o.l[0] < -25)) solo++; el.push(Math.max(o.l[0], o.r[0]));
        const q = B.head.getWorldQuaternion(new T.Quaternion()).multiply(q0), w = new V(0, 0, 1).applyQuaternion(q), y = new V(0, 1, 0).applyQuaternion(q); te.push(Math.atan2(w.y, y.y) * D); });
      te.sort((a, b) => a - b); R[nome] = { solo: Math.round(solo / 0.6), testa: Math.round(te[30]), corsa: Math.round(Math.max(...el) - Math.min(...el)) }; } return R; }, rosso); await ctx.close(); return r; }
const V = await braccio(false), R = await braccio(true); await b.close(); srv.close(); console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const letto = Object.keys(V).length >= 30 && Object.keys(R).length === 9 && V[IND] && V[SU] && V[PUGNO], male = Object.entries(V).filter(([n, x]) => x.testa > 60 || (n === PUGNO ? x.corsa < 15 : x.solo > 5)).map(e => e[0]);
const rosso = letto && R[IND].solo >= 25 && R[SU].testa > 90, ok = letto && !male.length && rosso;
console.log(ok ? '✅ festa-pose-3783: verde col verde, rosso col rosso' : `❌ festa-pose-3783${letto ? (male.length ? ': ' + male.join(', ') : ': braccio rosso cieco') : ': non giudicato'}`); process.exit(ok ? 0 : 1);
