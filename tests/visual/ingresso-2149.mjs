#!/usr/bin/env node
/* [giri 2149 e 2150 · PO-2376/2377] GUARDIANO: nell'ingresso in campo i bambini stanno composti e tengono davvero per mano il loro calciatore.
   Ingresso vero (salvataggio, corpi accesi, quadro piccolo per far presto), ossa lette DENTRO il disegno: le braccia si posano subito prima e si rimettono subito dopo.
   A in cammino e B in fila: per ogni coppia la mano destra del bambino (attacco delle dita) dalla sinistra del calciatore. VERDE: mediana <= 0,10 u e peggiore <= 0,16. ROSSO (__CPM_NO_G2150): mediana > 0,25.
   C in fila i bambini: collo in avanti <= 20 gradi, caviglie <= 0,22 u, pelle mostrata non piu' chiara di 0,93. ROSSO (__CPM_NO_G2149 con __CPM_NO_G3461, che dal giro 3461 raddrizza anche lui): collo > 35, caviglie > 0,28, pelle > 0,95.
   D in fila i calciatori: collo <= 22 gradi, caviglie <= 0,36 u, fronte uguale a quella del bambino entro 20 gradi. ROSSO: caviglie > 0,42 e fronte > 50.
   Meno di 10 coppie = non giudicato = rosso. Verde e rosso insieme, un minuto e mezzo circa. */
import fs from 'fs'; import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const save = JSON.parse(fs.readFileSync(new URL('./fixtures/save-194-primavera-w38.json', import.meta.url))), srv = await startServer(), b = await launchBrowser(), er = [];
const med = a => { a = [...a].sort((x, y) => x - y); return a.length ? a[a.length >> 1] : NaN; }, max = a => Math.max(...a), r2 = x => +x.toFixed(2);
async function braccio(fl, pronto) {
  const c = await b.newContext({ viewport: { width: 280, height: 620 } }), p = await c.newPage(); await installCdnRoutes(p);
  await p.addInitScript(([s, fl]) => { window.__CPM_GLB = true; window.__CPM_WALKTEST74 = 1; for (const f of fl) window[f] = true; localStorage.setItem('cpm-v3', JSON.stringify(s));
    const mis = S => { const T = THREE, V = () => new T.Vector3(), L = (window.__CPM_HYPER_MASCOT_LIST || []).filter(m => m.glb911 && m.glb911.rig1108 && m.glb911.root.visible), A = [], out = [];
      S.traverseVisible(o => { if (o.isSkinnedMesh && o.skeleton) { const v = o.skeleton.bones.find(q => q.name === 'pelvis'); if (v && !A.includes(o.skeleton)) A.push(o.skeleton); } });
      const oss = f => { const M = {}; f(q => { if (q.isBone && !M[q.name]) M[q.name] = q.getWorldPosition(V()); }); return M; }, corpi = A.map(k => oss(g => k.bones.forEach(g)));
      const collo = (M, a, h, z) => { const v = M[h].clone().sub(M[a]); return Math.abs(Math.atan2(v.dot(z), v.y) * 57.3); };
      for (const m of L) { const K = oss(g => m.glb911.rig1108.kid.traverse(g)), P = corpi.filter(M => M.pelvis && M.hand_l && Math.hypot(M.pelvis.x - m.p.position.x, M.pelvis.z - m.p.position.z) < 0.3 && M.head.y > 1.35)[0]; if (!P) continue;
        const ry = m.glb911.root.rotation.y, z = new T.Vector3(Math.sin(ry), 0, Math.cos(ry)), up = V().set(0, 1, 0), fr = P.upperarm_l.clone().sub(P.upperarm_r).setY(0).normalize().cross(up)/* sinistra x alto = avanti */; let pelle = 0; m.glb911.rig1108.kid.traverse(o => { if (o.isMesh) for (const q of [].concat(o.material)) if (/Skin_Arm/.test(q.name || '')) { const k = q.color.clone().convertLinearToSRGB(); pelle = Math.max(k.r, k.g, k.b); } });
        const av = fr.clone(); out.push({ mano: K.R_Mid1.distanceTo(P.middle_01_l), cb: collo(K, 'NeckTwist01', 'Head', z), pb: Math.hypot(K.L_Foot.x - K.R_Foot.x, K.L_Foot.z - K.R_Foot.z), pelle, ca: collo(P, 'neck_01', 'head', av), pa: Math.hypot(P.foot_l.x - P.foot_r.x, P.foot_l.z - P.foot_r.z), fronte: Math.acos(Math.max(-1, Math.min(1, av.dot(z)))) * 57.3, v: m._sp227 || 0 }); } return out; };
    const t = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(t); const O = T.WebGLRenderer, N = function (a) { const x = new O(a), f = x.render; x.render = function (s, k) { if (window.__CHIEDI && !x.getRenderTarget()) { window.__CHIEDI = 0; try { window.__DATO = mis(s); } catch (e) { window.__DATO = String(e.stack || e); } } return f.call(x, s, k); }; return x; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 1); }, [save, fl]);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0); await sleep(1200);
  try { await p.getByText('Continua', { exact: false }).first().click({ timeout: 5000 }); } catch (e) {} await p.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 }); await sleep(1500);
  await p.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} window.__CPM_CAREER.playMatch(); });
  for (let i = 0; i < 40; i++) { if (await p.evaluate(() => { if (window.__CPM_PHASE && window.__CPM_PHASE() === 'walkout') return 1; if (window.__CPM_FORCE_WALKOUT) window.__CPM_FORCE_WALKOUT(); return 0; })) break; await sleep(1500); }
  if (pronto) pronto();
  const R = { cam: [], fila: [] }, t0 = Date.now(); let filaN = 0, corto = false;
  while (Date.now() - t0 < 200000 && filaN < 3) { await p.evaluate(() => { window.__DATO = undefined; window.__CHIEDI = 1; }); const d = await p.waitForFunction(() => window.__DATO, null, { timeout: 20000 }).then(h => h.jsonValue()).catch(() => null); if (typeof d === 'string') { er.push(d.slice(0, 200)); break; } if (d && d.length >= 10) { if (!corto && d.every(x => x.v > 1.5)) { R.cam.push(...d); if (R.cam.length >= 44) { corto = true; await p.evaluate(() => { for (const m of window.__CPM_HYPER_MASCOT_LIST) if (m.p && m.p._wx != null) { m.p.position.x = m.p._wx; m.p.position.z = m.p._wz + 0.3; } });/* il resto della strada si salta: due letture in cammino bastano, l'ultimo passo e l'arrivo sono veri */ } } if (d.every(x => x.v < 0.05)) { filaN++; if (filaN > 1) R.fila.push(...d); await sleep(800); } } await sleep(corto ? 300 : 1500)/* a banco carico la fila dura poche letture: dopo l'accorciamento si legge fitto */; if (await p.evaluate(() => window.__CPM_PHASE()) !== 'walkout') break; }
  await c.close(); return R; }
let via; const ROSSO = ['__CPM_NO_G2149', '__CPM_NO_G3461', '__CPM_NO_G2150'], partito = new Promise(k => { via = k; }), pV = braccio([], via), pX = partito.then(() => braccio(ROSSO)); let X = await pX, V = await pV;/* il secondo carica quando il primo e' in campo: due caricamenti insieme si bloccavano */
const sint = R => ({ cammino: R.cam.length, fila: R.fila.length, manoCam: [r2(med(R.cam.map(x => x.mano))), r2(max(R.cam.map(x => x.mano)))], manoFila: [r2(med(R.fila.map(x => x.mano))), r2(max(R.fila.map(x => x.mano)))], ...Object.fromEntries(['cb', 'pb', 'pelle', 'ca', 'pa', 'fronte'].map(k => [k, [r2(med(R.fila.map(x => x[k]))), r2(max(R.fila.map(x => x[k])))]])) });
/* [giro 3406 · PO-3633] col banco carico l'ingresso finisce prima delle letture: il braccio rimasto senza coppie si rigioca una volta, da solo. I limiti non cambiano */
const corto = R => R.cam.length < 10 || R.fila.length < 10; if (corto(V)) { console.log('verde senza letture: rigiocato'); V = await braccio([]); } if (corto(X)) { console.log('rosso senza letture: rigiocato'); X = await braccio(ROSSO); }
const v = sint(V), x = sint(X); console.log('VERDE', JSON.stringify(v)); console.log('ROSSO', JSON.stringify(x));
const no = (q, t) => { if (!q) er.push(t); };
for (const [n, s] of [['verde', v], ['rosso', x]]) no(s.cammino >= 10 && s.fila >= 10, n + ' non giudicato');
for (const k of ['manoCam', 'manoFila']) { no(v[k][0] <= 0.10 && v[k][1] <= 0.16, `verde ${k} ${v[k]}`); no(x[k][0] > 0.25, `rosso ${k} ${x[k]}`); }
no(v.cb[1] <= 20 && v.pb[1] <= 0.22 && v.pelle[1] <= 0.93, 'verde C'); no(x.cb[0] > 35 && x.pb[0] > 0.28 && x.pelle[1] > 0.95, 'rosso C');
no(v.ca[1] <= 22 && v.pa[1] <= 0.36 && v.fronte[1] <= 20, 'verde D'); no(x.pa[0] > 0.42 && x.fronte[0] > 50, 'rosso D');
await b.close(); srv.close(); console.log(er.length ? '❌ ingresso-2149: ' + er.join(' · ') : '✅ ingresso-2149: bambini composti e mano nella mano (rosso confermato)'); process.exitCode = er.length ? 1 : 0;
