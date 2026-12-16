// Guardiano giro 1029 (PO-1219), pezzo 17: le chiome degli alberi del bordocampo sono morbide, non poliedri a facce piatte.
// Misura sulla scena vera: quota di triangoli della chioma istanziata con le tre normali uguali (= faccia piatta).
// Verde: quasi nessuno (normali dal centro); rosso (__CPM_NO_G1029T): tutti.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1029T = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(c => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); const R = r.render.bind(r); r.render = (s, cm) => { window.__SC = s; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(BordoCampoStage876, { club: c, coachName: 'Rinaldi' })); }, CLUB);
  await page.waitForFunction(() => !!window.__SC, null, { timeout: 90000 }); await sleep(2500);
  const m = await page.evaluate(() => { let ch = null; window.__SC.traverse(o => { if (!ch && o.isInstancedMesh && o.count === 42) ch = o; }); if (!ch) return { chioma: false };
    const n = ch.geometry.attributes.normal, t = n.count / 3; let piatti = 0;
    for (let i = 0; i < t; i++) { const a = i * 3; let ug = true; for (let k = 1; k < 3; k++) for (let c = 0; c < 3; c++) if (Math.abs(n.array[(a + k) * 3 + c] - n.array[a * 3 + c]) > 1e-3) ug = false; if (ug) piatti++; }
    return { chioma: true, triangoli: t, piatti: +(piatti / t).toFixed(3), testimone: window.__CPM_BCT1029 || null }; });
  await page.close(); return { ...m, errori };
}
const v = await braccio(false), r = await braccio(true); await b.close(); srv.close();
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = v.chioma && r.chioma && v.piatti <= 0.05 && r.piatti >= 0.9 && v.testimone && !r.testimone && !v.errori.length && !r.errori.length;
console.log(ok ? 'chioma-bordocampo-1029 VERDE (braccio rosso distinto)' : 'chioma-bordocampo-1029 ROSSO'); process.exit(ok ? 0 : 1);
