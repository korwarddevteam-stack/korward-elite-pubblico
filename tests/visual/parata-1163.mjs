#!/usr/bin/env node
/* [giro 1163 · PO-1389] GUARDIANO della squadra sul pullman della parata (corpi accesi, 412x915).
   Verde: 16 giocatori + il mister sul tetto, le suole di TUTTI i corpi sul piano scoperto (5,40 nel riferimento del pullman,
   misurate sui vertici delle scarpe in tre momenti: 5,39-5,47), almeno 5 bambini fra i tifosi.
   Rosso (__CPM_NO_G1163): il difetto si deve vedere (8 corpi, suole sotto 5,37, niente mister, niente bimbi).
   Stampa anche memoria (heap JS) e fotogrammi al secondo dei due bracci, per confronto. Uso: node parata-1163.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
process.env.CPM_CHROME ||= '/opt/pw-browsers/chromium';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const club = { id: 'mer', n: 'FC Merseyside', a: 'MER', p: 90, c: '#d0121b', c2: '#ffffff', nat: '', lg: 'Lega A' };
async function braccio(rosso) {
  const p = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(p);
  await p.addInitScript(r => { if (r) window.__CPM_NO_G1163 = 1; }, rosso);
  await p.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'domcontentloaded', timeout: 120000 });
  await p.waitForFunction(() => typeof window.__CPM_PARATA198_C === 'function', null, { timeout: 120000 });
  await p.evaluate(c => { document.body.innerHTML = '<div id="parata" style="position:fixed;inset:0"></div>';
    ReactDOM.createRoot(document.getElementById('parata')).render(React.createElement(window.__CPM_PARATA198_C, { club: c, euroWin: false, avatarId: 0, heroNum: 9, coachName: 'Mister Prova' })); }, club);
  await p.waitForFunction(r => { const P = window.__CPM_PARATA; return P && (P.cg23 || 0) >= 8 && P.g705 && P.g705.pronta && (r || P.bimbi1163 != null); }, rosso, { timeout: 300000 });
  await sleep(3000);
  const suole = [];
  for (let k = 0; k < 3; k++) { if (k) await sleep(2500);
    suole.push(await p.evaluate(() => { const P = window.__CPM_PARATA, bus = P.bus, v = new THREE.Vector3(); const L = P.tutti1163 || P.men23 || []; return L.map(av => { av.updateMatrixWorld(true); let mn = 1e9;
      av.traverse(o => { if (!o.isSkinnedMesh || !o.visible) return; const nm = [].concat(o.material).map(x => x && x.name).join(); if (!/Shoe|Sock|Leg/i.test(nm)) return;
        const Q = o.geometry.attributes.position; for (let i = 0; i < Q.count; i += 3) { v.fromBufferAttribute(Q, i); o.boneTransform(i, v); v.applyMatrix4(o.matrixWorld); bus.worldToLocal(v); if (v.y < mn) mn = v.y; } });
      return +mn.toFixed(3); }); })); }
  const info = await p.evaluate(async () => { const P = window.__CPM_PARATA; let n = 0; const t0 = performance.now(); await new Promise(res => { const f = () => { n++; if (performance.now() - t0 < 6000) requestAnimationFrame(f); else res(); }; requestAnimationFrame(f); });
    let kid = 0; P.bus.parent.traverse(o => { if (o.userData && o.userData.bimbo1163) kid++; });
    return { cg23: P.cg23, rosa: P.g1163 ? P.g1163.rosa : (P.men23 || []).length, mister: !!(P.g1163 && P.g1163.mister), bimbi: P.bimbi1163 || 0, kidInScena: kid,
      fps: +(n / ((performance.now() - t0) / 1000)).toFixed(1), heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1e6) : null }; });
  await p.close();
  const tutte = suole.flat(); return { ...info, suolaMin: Math.min(...tutte), suolaMax: Math.max(...tutte), sotto: tutte.filter(x => x < 5.39).length, n: tutte.length };
}
const V = await braccio(false), R = await braccio(true);
await b.close(); srv.close();
console.log('verde', JSON.stringify(V)); console.log('rosso', JSON.stringify(R));
const g = [];
if (!(V.cg23 === 17 && V.rosa === 16 && V.mister)) g.push(`verde: sul tetto ${V.rosa} giocatori, mister ${V.mister} (attesi 16 + mister)`);
if (V.sotto > 0 || V.suolaMax > 5.47) g.push(`verde: suole fuori dal piano del tetto (min ${V.suolaMin}, max ${V.suolaMax}, ${V.sotto}/${V.n} sotto 5,39)`);
if (!(V.bimbi >= 5 && V.kidInScena === V.bimbi)) g.push(`verde: bambini fra i tifosi ${V.bimbi} (in scena ${V.kidInScena}, attesi >= 5)`);
if (!(R.suolaMin < 5.37 && R.rosa === 8 && !R.mister && R.bimbi === 0)) g.push('rosso: il difetto non si vede ' + JSON.stringify(R));
if (g.length) { console.log('ROSSO\n - ' + g.join('\n - ')); process.exit(1); }
console.log(`VERDE · suole ${V.suolaMin}-${V.suolaMax} (rosso min ${R.suolaMin}) · 16 + mister · ${V.bimbi} bimbi · heap ${R.heapMB}->${V.heapMB} MB · fps ${R.fps}->${V.fps}`);
