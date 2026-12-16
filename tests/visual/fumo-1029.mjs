// Guardiano giro 1029 (PO-1219), pezzo 16: i fumogeni della parata sono sbuffi rotondi e sfumati, non quadrati pieni.
// Verde: i 4 pennacchi (Points con 90 sbuffi) hanno la trama radiale condivisa e la dimensione >= 3; il testimone __CPM_FUMO1029 conta 4.
// Rosso (__CPM_NO_G1029N): punti senza trama (quadrati), testimone assente.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1029N = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(c => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const R = r.render.bind(r); r.render = (s, cm) => { window.__SC = s; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(ParataBus3D, { club: c, euroWin: false, avatarId: 3, heroNum: 9 })); }, CLUB);
  await page.waitForFunction(() => !!window.__SC, null, { timeout: 90000 }); await sleep(3000);
  const m = await page.evaluate(() => { const p = []; window.__SC.traverse(o => { if (o.isPoints && o.geometry.attributes.position.count === 90 && o.material.depthWrite === false && o.material.transparent && o.material.blending === THREE.NormalBlending) p.push({ map: !!o.material.map, size: o.material.size }); });
    return { pennacchi: p, testimone: window.__CPM_FUMO1029 || 0 }; });
  await page.close(); return { ...m, errori };
}
const v = await braccio(false), r = await braccio(true); await b.close(); srv.close();
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = v.pennacchi.length === 4 && v.pennacchi.every(x => x.map && x.size >= 3) && v.testimone === 4
  && r.pennacchi.length === 4 && r.pennacchi.every(x => !x.map) && r.testimone === 0 && !v.errori.length && !r.errori.length;
console.log(ok ? 'fumo-1029 VERDE (braccio rosso distinto)' : 'fumo-1029 ROSSO'); process.exit(ok ? 0 : 1);
