#!/usr/bin/env node
/* [giro 969 · PO-940] sonda: monta la parata (corpi accesi) e conta dove stanno i tifosi (folla della partita + corpi 705):
   istanze per lato e per fascia di x, e quanti tifosi cadono nel quadro di ogni inquadratura. CPM_ROSSO=<interruttore> CPM_OUT/CPM_TAG per le foto */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const OUT = process.env.CPM_OUT || '/tmp/g969', TAG = process.env.CPM_TAG || 'x', ROSSO = process.env.CPM_ROSSO || '';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const errs = []; page.on('pageerror', e => errs.push(String(e).slice(0, 160)));
await page.addInitScript(([r, f, rr]) => { if (r) for (const k of r.split(',')) window[k] = 1; if (f) window.__CPM_FOLLA499 = f; if (rr) window.__CPM_R969 = JSON.parse(rr); }, [ROSSO, process.env.CPM_FORMA || '', process.env.CPM_R969 || '']);
await page.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded', timeout: 90000 });
await page.waitForFunction(() => typeof window.__CPM_PARATA198_C === 'function', null, { timeout: 90000 });
await page.evaluate(() => { document.body.innerHTML = '<div id="parata" style="position:fixed;inset:0"></div>';
  const club = { id: 'mer', n: 'FC Merseyside', a: 'MER', p: 80, c: '#dc2626', c2: '#ffffff', nat: '', lg: 'x' };
  ReactDOM.createRoot(document.getElementById('parata')).render(React.createElement(window.__CPM_PARATA198_C, { club, euroWin: false, avatarId: 0, heroNum: 10 })); });
for (let t = 0; t < 120; t++) { await sleep(1000); const ok = await page.evaluate(() => { const P = window.__CPM_PARATA; return !!(P && P.cg23 >= 8 && (!P.g705 || P.g705.pronta) && (!P.g833 || P.g833.pronta)); }); if (ok) break; }
await sleep(2000);
const conta = () => page.evaluate(() => { const P = window.__CPM_PARATA, sc = P.bus.parent, cam = P.cam, T = window.THREE;
  cam.updateMatrixWorld(true); const pv = new T.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
  const m = new T.Matrix4(), v = new T.Vector3(), lati = { S: {}, D: {} }; let quadro = 0, quadroVicini = 0, tot = 0; const seen = new Set();
  const conta1 = (w, peso) => { tot++; const lato = w.x < 0 ? 'S' : 'D', f = Math.floor(Math.abs(w.x)); lati[lato][f] = (lati[lato][f] || 0) + 1; const zb = 'z' + Math.floor(w.z / 20) * 20; lati[lato][zb] = (lati[lato][zb] || 0) + 1;
    const c = w.clone().applyMatrix4(pv); if (c.z < 1 && Math.abs(c.x) < 1 && c.y > -1 && c.y < 1) { quadro++; lati[lato].q = (lati[lato].q || 0) + 1; lati[lato].qx = +(((lati[lato].qx || 0) * (lati[lato].q - 1) + c.x) / lati[lato].q).toFixed(2); if (w.distanceTo(cam.position) < 45) quadroVicini++; } };
  sc.traverse(o => { if (o.isInstancedMesh && o.name === 'folla129' && o.visible && (!o.parent || o.parent.visible !== false)) { o.updateMatrixWorld(true); for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); m.premultiply(o.matrixWorld); v.setFromMatrixPosition(m); conta1(v.clone()); } }
    else if (o.userData && (o.userData.tifoso705 || o.userData.tifoso969)) { o.getWorldPosition(v); conta1(v.clone()); } });
  return { tot, quadro, quadroVicini, lati, cam: cam.position.toArray().map(x => +x.toFixed(1)) }; });
const n = +(process.env.CPM_N || 4), righe = [];
for (let i = 0; i < n; i++) { righe.push(await conta()); if (process.env.CPM_FOTO !== '0') await page.screenshot({ path: `${OUT}/${TAG}-${i}.png` }); await sleep(+(process.env.CPM_PASSO || 5000)); }
for (const r of righe) console.log('QUADRO ' + JSON.stringify({ cam: r.cam, tot: r.tot, quadro: r.quadro, vicini: r.quadroVicini, S: [r.lati.S.q || 0, r.lati.S.qx], D: [r.lati.D.q || 0, r.lati.D.qx] }));
console.log('LATI ' + JSON.stringify(righe[0].lati));
console.log('G ' + JSON.stringify(await page.evaluate(() => ({ g705: window.__CPM_PARATA.g705 && window.__CPM_PARATA.g705.tifosi, g833: window.__CPM_PARATA.g833, g969: window.__CPM_PARATA.g969 || null, heap: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1e6) : null }))) + ' errs ' + JSON.stringify(errs));
await b.close(); srv.close();
