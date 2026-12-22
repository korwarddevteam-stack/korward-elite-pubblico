// Guardiano giro 1029 (PO-1219), pezzo 14: transenne del pullman all'arrivo (Pullman1020) fuse in un solo InstancedMesh.
// Verde: testimone __CPM_TR1029 con 44 transenne e geometrie in scena molto meno del braccio rosso (__CPM_NO_G1029U = 44 gruppi da 11 scatole).
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const OPP = { id: 'opp1029', n: 'Real Montebruno', a: 'RMB', c: '#1d4ed8', c2: '#ffffff', p: 66, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e)));
  /* [giro 1216] dal giro 1180 la scena unisce i pezzi fermi (_pullman1180): unisce anche le 484 scatole del braccio rosso, e i due bracci contavano
     le stesse mesh (147 contro 146). Il giro 1180 si spegne in ENTRAMBI i bracci, come bordocampo-1029 col 1173: qui si misura solo la transenna. CPM_NO1216=1 = prima. */
  await page.addInitScript(([r, x]) => { if (r) window.__CPM_NO_G1029U = 1; if (x) window.__CPM_NO_G1180 = 1; }, [rosso, !process.env.CPM_NO1216]);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(([c, o]) => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); window.__RR = r; const R = r.render.bind(r); r.render = (s, cm) => { window.__SC = s; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(Pullman1020, { club: c, opp: o, stadio: 'Stadio Valdora' })); }, [CLUB, OPP]);
  await page.waitForFunction(() => !!window.__SC, null, { timeout: 60000 }); await sleep(2500);
  const m = await page.evaluate(() => { let n = 0; window.__SC.traverse(o => { if (o.isMesh) n++; }); return { mesh: n, geo: window.__RR.info.memory.geometries, tr: window.__CPM_TR1029 || null }; });
  await page.close(); return { ...m, errori };
}
const v = await braccio(false), r = await braccio(true);
await b.close(); srv.close();
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = v.tr && v.tr.transenne === 44 && !r.tr && v.geo < r.geo * 0.6 && v.mesh < r.mesh * 0.5 && !v.errori.length && !r.errori.length;
console.log(ok ? 'transenne-1029 VERDE (braccio rosso distinto)' : 'transenne-1029 ROSSO'); process.exit(ok ? 0 : 1);
