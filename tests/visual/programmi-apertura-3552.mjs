#!/usr/bin/env node
/* [giro 3552 · PO-3779, Antonio 28/12 «le prestazioni del gioco devono essere davvero importanti»] LE ORME SI PREPARANO SOTTO IL VELO.
   L'ombra sotto i piedi (orme2900) nasceva nascosta: la scheda grafica la preparava alla prima orma, a scena gia' aperta.
   COME MISURA: ogni scena si apre da sola, col giro acceso e spento; per 5 s dal primo disegno senza velo si guarda se nasce un programma grafico delle orme.
     A · verde: in nessuna scena il programma delle orme nasce dopo l'apertura, e le orme ci sono davvero
     B · rosso (__CPM_NO_G3552): in almeno 2 scene nasce dopo
   Uso: npm run programmi-apertura-3552 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const NOMI = (process.argv[2] || 'spogliatoiogrande,firma,zonamista,natale1').split(','), Q = NOMI.flatMap(n => [[n, false], [n, true]]);
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, R = {};
let ok = true; const dici = (c, m) => { if (!c) ok = false; console.log((c ? '  ✓ ' : '  ✗ ') + m); };
async function scena(n, spento) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  try {
    await p.addInitScript(no => { Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_SCENE2569: 1, __CPM_UFFICIO862: 1 }, no ? { __CPM_NO_G3552: 1 } : {}); }, spento);
    await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
    await p.evaluate(([comp, props]) => {
      const L = window.__L3552 = { su: 0, tardi: 0, orme: 0 }, G = THREE.WebGLRenderer;
      THREE.WebGLRenderer = function (o) { const r = new G(o), R = r.render; r.render = function (s, c) {
        const scena = s && s.isScene && c.isPerspectiveCamera, prima = new Set((r.info.programs || []).map(q => q.id)), z = R.apply(r, arguments); if (!scena) return z;
        if (!L.su && !(r.__velo1029 && r.__velo1029.velato) && !_veloAttivo1029()) L.su = performance.now();
        const Z = s.userData.orme2900; if (Z) { L.orme = Math.max(L.orme, Z.IP.count); const q = r.properties.get(Z.IP.material), g = q.currentProgram || q.program; if (L.su && g && !prima.has(g.id)) L.tardi++; }
        return z; }; return r; }; THREE.WebGLRenderer.prototype = G.prototype;
      document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      ReactDOM.createRoot(el).render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, props));
    }, SCENE[n]);
    await p.waitForFunction(() => { const L = window.__L3552; return L.su && L.orme > 0 && performance.now() - L.su > 5000; }, null, { timeout: 60000, polling: 200 });
    return await p.evaluate(() => window.__L3552);
  } catch (e) { return { err: String(e.message).slice(0, 140) }; } finally { await x.close(); }
}
await Promise.all([0, 1, 2].map(async () => { while (Q.length) { const [n, s] = Q.shift(); R[n + s] = await scena(n, s); } }));
let rossi = 0;
for (const n of NOMI) { const v = R[n + false], r = R[n + true]; if (v.err || r.err) { dici(false, `${n}: NON GIUDICATA, ${v.err || r.err}`); continue; } if (r.tardi) rossi++; dici(!v.tardi, `A · ${n}: orme ${v.orme}, preparate dopo l'apertura ${v.tardi} volte (rosso ${r.tardi})`); }
dici(rossi >= 2, `B · rosso: in ${rossi} scene su ${NOMI.length} si preparavano dopo l'apertura (minimo 2)`);
await b.close(); srv.close(); console.log(ok ? 'PASS orme pronte prima dell\'apertura' : 'FAIL'); process.exit(ok ? 0 : 1);
