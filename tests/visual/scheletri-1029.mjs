// Guardiano giro 1029 (PO-1219), pezzo 18: un corpo CGTrader (corpoCG23) ha UNO scheletro condiviso dalle sue 7 maglie con pelle.
// Misura negli autografi: scheletri vivi in scena e trame caricate. Verde: scheletri = corpi; rosso (__CPM_NO_G1029Q): uno per maglia.
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME = process.env.CPM_CHROME || '/opt/pw-browsers/chromium';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita' };
const srv = await startServer(); const b = await launchBrowser();
async function braccio(rosso) {
  const page = await (await b.newContext({ viewport: { width: 412, height: 915 } })).newPage(); await installCdnRoutes(page);
  const errori = []; page.on('pageerror', e => errori.push(String(e)));
  await page.addInitScript(r => { if (r) window.__CPM_NO_G1029Q = 1; }, rosso);
  await page.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 });
  await page.evaluate(c => { const O = THREE.WebGLRenderer; const N = function (x) { const r = new O(x); window.__RR = r; const R = r.render.bind(r); r.render = (s, cm) => { window.__SC = s; return R(s, cm); }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(AutografiStage883, { club: c, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 })); }, CLUB);
  await page.waitForFunction(() => !!window.__SC && window.__CPM_AUT883 && window.__CPM_AUT883.pronta, null, { timeout: 120000 }); await sleep(3000);
  const m = await page.evaluate(() => { const sk = new Set(), corpi = new Set(); let maglie = 0;
    window.__SC.traverse(o => { if (!o.isSkinnedMesh) return; let r = o; while (r.parent && r.parent.type !== 'Scene' && !r.userData.alt431) r = r.parent; if (!r.userData.alt431) return; maglie++; sk.add(o.skeleton); corpi.add(r); });
    return { corpi: corpi.size, maglie, scheletri: sk.size, trame: window.__RR.info.memory.textures, testimone: window.__CPM_SK1029 || 0 }; });
  await page.close(); return { ...m, errori };
}
const v = await braccio(false), r = await braccio(true); await b.close(); srv.close();
console.log('verde', JSON.stringify(v)); console.log('rosso', JSON.stringify(r));
const ok = v.corpi >= 5 && v.scheletri === v.corpi && v.testimone > 0 && r.scheletri === r.maglie && r.maglie > r.corpi && r.testimone === 0 && v.trame < r.trame && !v.errori.length && !r.errori.length;
console.log(ok ? 'scheletri-1029 VERDE (braccio rosso distinto)' : 'scheletri-1029 ROSSO'); process.exit(ok ? 0 : 1);
