#!/usr/bin/env node
/* [giro 3551 · PO-3778, Antonio 28/12 «le prestazioni del gioco devono essere davvero importanti»] NIENTE SCATTI APPENA LA SCENA SI APRE.
   Due lavori stavano tutti in un fotogramma: la passata anti-sfarfallio (fino a 8 per scena) e i bambini fra i tifosi della parata.
   COME MISURA: ritiro e parata montati da soli; a scena ferma si rifa' la passata per intero (rosso __CPM_NO_G3551) e poi a pezzi, spostando la scena fra un pezzo e l'altro.
     A · stesse coppie, stessi oggetti spostati, stessa fila di strati
     B · almeno 3 pezzi, e il pezzo piu' lungo dura al massimo 0,6 volte la passata intera (mediana di 7 confronti)
     C · parata: i bambini nascono prima che i loro tifosi entrino in scena; col rosso dopo, tutti insieme
   Uso: npm run scatti-apertura-3551 */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
SCENE.ritiro[1] = { ...SCENE.ritiro[1], idea: 'campo' };
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
let ok = true; const dici = (c, m) => { if (!c) ok = false; console.log((c ? '  ✓ ' : '  ✗ ') + m); }, med = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
async function scena(n, rosso, passate) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  try {
    await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_G2794 = 1; if (r) window.__CPM_NO_G3551 = 1; }, rosso);
    await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
    await p.evaluate(([comp, props]) => {
      const W = window.__S3551 = { fuori: 0, dentro: 0, S: null };
      const f = window.bimbo1108; window.bimbo1108 = function (s, g, drv) { const R = f.apply(this, arguments); if (R) W[drv.parent ? 'dentro' : 'fuori']++; return R; };
      const G = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new G(o), R = r.render; r.render = function (s, c) { const v = r.__velo1029; if (s && s.isScene && c.isPerspectiveCamera && (!v || !v.velato)) W.S = s; return R.apply(r, arguments); }; return r; }; THREE.WebGLRenderer.prototype = G.prototype;
      document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
      ReactDOM.createRoot(el).render(React.createElement(typeof comp === 'string' ? eval(comp) : comp, props));
    }, SCENE[n]);
    await p.waitForFunction(q => window.__S3551.S && (!q || window.__S3551.fuori + window.__S3551.dentro > 0), n === 'parata', { timeout: 60000, polling: 100 }); await sleep(2500);
    return await p.evaluate(async ([n, passate]) => {
      const W = window.__S3551, S = W.S, u = S.userData, rd = { info: { memory: { geometries: 0 } } }, out = [];
      const azzera = () => S.traverse(o => { delete o.userData.c1241; });
      const passa = intera => { window.__CPM_NO_G3551 = intera ? 1 : 0; azzera(); u.k3551 = null; u.z1241 = 0; u.t1241 = -1e9; let mx = 0, k = 0; const x0 = S.position.x;
        do { const a = performance.now(); _avviaPasso(); mx = Math.max(mx, performance.now() - a); k++; if (!intera) { S.position.x += 0.07; S.updateMatrixWorld(true); } } while (u.k3551 && k < 500);
        S.position.x = x0; S.updateMatrixWorld(true); const z = window.__CPM_Z1241[n]; return { k, mx, esito: z.coppie + '|' + z.spostati + '|' + z.lv, coppie: z.coppie }; };
      const _avviaPasso = () => window._antiZ1241(S, n, rd);
      for (let i = 0; i < passate; i++) { await new Promise(r => setTimeout(r, 150)); const I = passa(true), P = passa(false); out.push({ I, P }); }
      return { out, fuori: W.fuori, dentro: W.dentro };
    }, [n, passate]);
  } finally { await x.close(); }
}
const prova = async (n, r, k) => { try { return await scena(n, r, k); } catch (e) { return { err: String(e.message).slice(0, 160) }; } };
const [rit, par, parR] = await Promise.all([prova('ritiro', false, 7), prova('parata', false, 7), prova('parata', true, 0)]);
for (const [n, R] of [['ritiro', rit], ['parata', par]]) {
  if (R.err) { dici(false, `${n}: NON GIUDICATA, ${R.err}`); continue; }
  const ug = R.out.filter(q => q.I.esito === q.P.esito).length, I = med(R.out.map(q => q.I.mx)), P = med(R.out.map(q => q.P.mx)), k = Math.min(...R.out.map(q => q.P.k));
  dici(ug === R.out.length && R.out[0].I.coppie > 0, `A · ${n}: risultato uguale ${ug}/${R.out.length} (${R.out[0].I.coppie} coppie)`);
  dici(k >= 3 && P <= 0.6 * I, `B · ${n}: passata intera ${I.toFixed(1)} ms, a pezzi il piu' lungo ${P.toFixed(1)} ms (pezzi ${k} o piu')`);
}
if (par.err || parR.err) dici(false, `C · parata: NON GIUDICATA, ${par.err || parR.err}`);
else dici(par.fuori > 0 && par.dentro === 0 && parR.dentro === par.fuori && parR.fuori === 0, `C · parata: bambini montati con la folla ${par.fuori}, dopo ${par.dentro} · rosso ${parR.fuori} e ${parR.dentro}`);
await b.close(); srv.close(); console.log(ok ? 'PASS niente scatti appena aperta' : 'FAIL'); process.exit(ok ? 0 : 1);
