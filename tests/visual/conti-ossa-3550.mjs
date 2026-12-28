#!/usr/bin/env node
/* [giro 3550 · PO-3777, Antonio 28/12 «le prestazioni del gioco devono essere davvero importanti»] MENO CONTI SULLE OSSA, STESSE POSE.
   Respiro, mani sulle cosce, pollice sul bicchiere e sguardo rifacevano gli stessi calcoli di matrici decine di volte a fotogramma.
   COME MISURA: ogni scena si apre due volte, col giro acceso e spento (__CPM_NO_G3550), con lo STESSO orologio finto (1/10 s a passo) e gli stessi numeri a caso:
     A · tutte le ossa di tutti i corpi, a ogni passo, stanno nello stesso punto e nello stesso verso (differenza massima 1e-9)
     B · i calcoli di matrici per fotogramma sono al massimo QUOTA di quelli di prima
     C · le quattro regole hanno girato davvero (altrimenti A non dimostra niente)
   Uso: npm run conti-ossa-3550 · node conti-ossa-3550.mjs natale0,spogliatoio · PASSI=150 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const PASSI = +(process.env.PASSI || 150), QUOTA = 0.75, REGOLE = ['_respira2224', '_segueCoscia2442', '_pollice2775', '_sguardo891'];
const scelte = (process.argv[2] || 'natale0,spogliatoio').split(','), srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
let ok = true; const dici = (c, m) => { if (!c) ok = false; console.log((c ? '  ✓ ' : '  ✗ ') + m); }, usate = new Set();
async function scena(n, spento) { const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  try { await p.addInitScript(no => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_SCENE2569: 1, __CPM_UFFICIO862: 1 }, no ? { __CPM_NO_G3550: 1 } : {});
      /* orologio fermo finche' la scena non e' pronta, poi avanza solo a passi; numeri a caso sempre uguali */
      const V = window.__V = { on: false, t: 1000, q: [], N: performance.now.bind(performance) }; performance.now = () => V.t; let z = 7; Math.random = () => (z = (z * 16807) % 2147483647) / 2147483647;
      const O = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = cb => { if (V.on) { V.q.push(cb); return 1; } return O(t => V.on ? V.q.push(cb) : cb(t)); };/* anche chi era gia' in attesa quando l'orologio si ferma passa dalla fila */ }, spento);
    await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
    await p.evaluate(([comp, props, regole]) => { const V = window.__V, U = V.usi = {}; for (const r of regole) { const f = window[r]; window[r] = function () { U[r] = (U[r] | 0) + 1; return f.apply(this, arguments); }; }
      { const f = window._respira2224, C = new Map(); window._respira2224 = (av, o) => { if (!C.has(av)) C.set(av, C.size * 3.7 + 1); return f(av, { ...(o || {}), seme: C.get(av) }); }; }/* il seme viene dal numero dell'oggetto, che dipende dall'ordine di arrivo dei file */
      const P = THREE.Object3D.prototype; V.conti = 0; for (const k of ['updateMatrixWorld', 'updateWorldMatrix']) { const f = P[k]; P[k] = function (a, c) { V.conti++; return f.call(this, a, c); }; }
      const W = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new W(o), R = r.render; r.render = function (s, c) { const z = R.apply(r, arguments), v = r.__velo1029; if (s && s.isScene && c.isPerspectiveCamera && (!v || !v.velato) && !V.S) { V.S = s; V.on = true; } return z; }; return r; }; THREE.WebGLRenderer.prototype = W.prototype;
      document.getElementById('root').style.display = 'none'; const ld = document.getElementById('ld'); if (ld) ld.style.setProperty('display', 'none', 'important'); const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      ReactDOM.createRoot(el).render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, props)); }, [...SCENE[n], REGOLE]);
    await p.waitForFunction(() => window.__V.S && window.__V.q.length && !((window.__CPM_G3035 || {}).mancano | 0), null, { timeout: 60000, polling: 200 });
    await sleep(400);
    return await p.evaluate(async passi => { const V = window.__V, S = V.S, H = []; let conti = 0; const MS = []; 
      for (let k = 0; k < passi; k++) { const q = V.q; V.q = []; V.t += 100; const c0 = V.conti, a = V.N(); for (const c of q) c(V.t); MS.push(V.N() - a); conti += V.conti - c0; S.updateMatrixWorld(true); const h = []; S.traverse(o => { if (o.isBone) { const e = o.matrixWorld.elements; h.push(e[12], e[13], e[14], e[0], e[6]); } }); H.push(h); if (k % 10 === 9) await new Promise(r => setTimeout(r, 0)); }
      return { H, conti: conti / passi, ms: MS.sort((x, y) => x - y)[passi >> 1], usi: V.usi }; }, PASSI);
  } finally { await x.close(); } }
for (const n of scelte) { let v, r; try { [v, r] = await Promise.all([scena(n, false), scena(n, true)]); } catch (e) { dici(false, `${n}: NON GIUDICATA, ${String(e.message).slice(0, 160)}`); continue; }
  let m = 0, da = -1, quante = true; v.H.forEach((h, k) => { if (h.length !== r.H[k].length) quante = false; h.forEach((q, i) => { const e = Math.abs(q - r.H[k][i]); if (e > 1e-9 && da < 0) da = k; if (e > m) m = e; }); });
  Object.keys(v.usi).forEach(k => usate.add(k));
  dici(quante && v.H.at(-1).length > 0 && m <= 1e-9, `A · ${n}: ${v.H.at(-1).length / 5} ossa per ${PASSI} passi, differenza massima ${m.toExponential(1)}${da >= 0 ? ' dal passo ' + da : ''}`);
  dici(v.conti <= r.conti * QUOTA, `B · ${n}: calcoli per fotogramma ${Math.round(v.conti)} contro ${Math.round(r.conti)} (quota ${(v.conti / r.conti).toFixed(2)}, massimo ${QUOTA}) · tempo mediano ${v.ms.toFixed(1)} contro ${r.ms.toFixed(1)} ms`); }
if (!process.argv[2]) dici(REGOLE.every(k => usate.has(k)), `C · regole usate: ${[...usate].join(', ')}`);
await b.close(); srv.close(); console.log(ok ? 'PASS stesse pose con meno conti' : 'FAIL'); process.exit(ok ? 0 : 1);
