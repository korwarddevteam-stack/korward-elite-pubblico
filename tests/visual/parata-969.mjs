#!/usr/bin/env node
/* [giro 969 · PO-940 «nella parata del titolo la folla e' ancora rada»] GUARDIANO. Monta la parata (corpi accesi, 412x915) e per ~32 s di
   regia (tutte le inquadrature) conta i tifosi DAVVERO visibili da vicino: nel quadro, entro 45 u dalla camera e oltre il raggio sotto cui
   lo shader li nasconde (R833 5,5 u; R969 16,5 u per la banda del marciapiede sinistro). Verde: banda 969 costruita (>= 900 tifosi),
   48 corpi 705 a sinistra e 24 a destra, e almeno SOGLIA tifosi visibili da vicino nella inquadratura migliore. Rosso window.__CPM_NO_G969
   (CPM_ROSSO=1): deve uscire rosso. Uscita 0 = verde nel braccio chiesto. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_ROSSO === '1', SOGLIA = +(process.env.CPM_SOGLIA || 100);
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
await page.addInitScript(r => { if (r) window.__CPM_NO_G969 = 1; }, ROSSO);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForFunction(() => typeof window.__CPM_PARATA198_C === 'function', null, { timeout: 90000 });
await page.evaluate(() => { document.body.innerHTML = '<div id="parata" style="position:fixed;inset:0"></div>';
  const club = { id: 'mer', n: 'FC Merseyside', a: 'MER', p: 80, c: '#dc2626', c2: '#ffffff', nat: '', lg: 'x' };
  ReactDOM.createRoot(document.getElementById('parata')).render(React.createElement(window.__CPM_PARATA198_C, { club, euroWin: false, avatarId: 0, heroNum: 10 })); });
let pronta = false;
for (let t = 0; t < 150; t++) { await sleep(1000); pronta = await page.evaluate(() => { const P = window.__CPM_PARATA; return !!(P && P.cg23 >= 8 && P.g705 && P.g705.pronta && P.g833 && P.g833.pronta); }); if (pronta) break; }
if (!pronta) { console.log('🔴 NON GIUDICATO: la parata non e\' pronta (corpi o folla mancanti) ' + JSON.stringify(errs)); process.exit(1); }
await sleep(1500);
const campione = () => page.evaluate(() => { const P = window.__CPM_PARATA, sc = P.bus.parent, cam = P.cam, T = window.THREE;
  cam.updateMatrixWorld(true); const pv = new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
  const m = new T.Matrix4(), v = new T.Vector3(), c = new T.Vector3(); let vis = 0, s705 = 0, d705 = 0;
  const inQ = w => { c.copy(w).applyMatrix4(pv); return c.z < 1 && Math.abs(c.x) < 1 && Math.abs(c.y) < 1; };
  sc.traverse(o => {
    if (o.isInstancedMesh && o.name === 'folla129' && o.visible) { o.updateMatrixWorld(true);
      for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); m.premultiply(o.matrixWorld); v.setFromMatrixPosition(m);
        const d = v.distanceTo(cam.position), r = (v.x < -13.4 && v.x > -18.45) ? 16.5 : 5.5; if (d < 45 && d > r && inQ(v)) vis++; } }
    else if (o.userData && o.userData.tifoso705) { o.getWorldPosition(v); if (v.x < 0) s705++; else d705++; } });
  return { vis, s705, d705, cam: cam.position.toArray().map(x => +x.toFixed(1)) }; });
const righe = []; for (let i = 0; i < 14; i++) { righe.push(await campione()); await sleep(2300); }
const g = await page.evaluate(() => ({ g969: window.__CPM_PARATA.g969 || null, g833: window.__CPM_PARATA.g833 || null }));
const best = Math.max(...righe.map(r => r.vis)), r0 = righe[0];
console.log('CAMPIONI ' + righe.map(r => r.vis + '@' + r.cam.join(',')).join(' · '));
const ok969 = !!(g.g969 && g.g969.tifosi >= 900), okCorpi = r0.s705 === 48 && r0.d705 === 24, okVis = best >= SOGLIA, okErr = errs.length === 0;
const verde = ok969 && okCorpi && okVis && okErr;
console.log(`braccio ${ROSSO ? 'ROSSO (__CPM_NO_G969)' : 'VERDE'} · banda 969: ${g.g969 ? g.g969.tifosi : 0} tifosi ${ok969 ? '✅' : '❌'} · corpi 705 sinistra/destra ${r0.s705}/${r0.d705} ${okCorpi ? '✅' : '❌'} · tifosi visibili da vicino (inquadratura migliore) ${best} (soglia ${SOGLIA}) ${okVis ? '✅' : '❌'} · errori pagina ${errs.length} ${okErr ? '✅' : '❌ ' + JSON.stringify(errs)}`);
console.log(verde ? '✅ VERDE parata-969' : '🔴 ROSSO parata-969');
await b.close(); srv.close(); process.exit(verde ? 0 : 1);
