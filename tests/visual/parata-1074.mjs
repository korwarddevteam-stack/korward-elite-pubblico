#!/usr/bin/env node
/* [giro 1074 · PO-1304, provvisori] GUARDIANO: NELLA PARATA UN TIFOSO SPENTO NON SI RICALCOLA, E QUANDO SI RIACCENDE E' GIUSTO.
   [giro 2534] La misura parte subito DOPO il disegno, dentro lo stesso render: chiesta da fuori cadeva a volte fra il movimento e il disegno e
   trovava TUTTI i tifosi spostati di un passo della via (3 corse su 6, anche col giro 2534 spento). Soglia invariata.
   Parata montata da sola (pagina nuova, 412x915, corpi accesi). Per 20 s, una volta al secondo fra due fotogrammi: per ogni tifoso
   ACCESO (userData.tifoso705) si copiano le matrici di mondo di tutto il ramo e si ricalcola il ramo da capo (forzato): devono essere
   identiche (scarto massimo 1e-5) a quelle con cui e' stato appena disegnato.
     verde: scarto <= 1e-5 su almeno 20 tifosi accesi; i rami spenti saltati (__CPM_P1074.salti > 0) e ripresi alla riaccensione (ripresi > 0).
     rosso (CPM_PROVA_ROSSO=1, __CPM_NO_G1074): nessun salto, il guardiano deve cadere.
   Uso: cd tests/visual && CPM_CHROME=/opt/pw-browsers/chromium node parata-1074.mjs */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const ROSSO = process.env.CPM_PROVA_ROSSO === '1';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 140)));
await page.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1074 = true; }, ROSSO);
await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
await page.evaluate((props) => { const W = window.__R1074 = {}; const O = THREE.WebGLRenderer; const N = function (o) { const r = new O(o); const R = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene) W.sc = s; const q = R(s, c); if (s && s === W.sc && W.misura) { const m = W.misura; W.misura = null; m(); } return q; }; return r; }; N.prototype = O.prototype; THREE.WebGLRenderer = N;
  document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el); ReactDOM.createRoot(el).render(React.createElement(ParataBus3D, props)); }, { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 });
await sleep(10000);
let scarto = 0, accesi = 0, prove = 0;
for (let i = 0; i < 20; i++) {
  await sleep(1000);
  const r = await page.evaluate(() => new Promise(fatto => { const W = window.__R1074; setTimeout(() => fatto(null), 20000); W.misura = () => { const s = W.sc; let mx = 0, n = 0;
    s.traverse(o => { if (!(o.userData && o.userData.tifoso705) || !o.visible) return; let vis = true; for (let p = o.parent; p; p = p.parent) if (!p.visible) vis = false; if (!vis) return;
      const L = []; o.traverse(x => L.push([x, x.matrixWorld.elements.slice()])); o.updateMatrixWorld(true); n++;
      for (const [x, e] of L) { const f = x.matrixWorld.elements; for (let j = 0; j < 16; j++) mx = Math.max(mx, Math.abs(f[j] - e[j])); } });
    fatto({ mx, n }); }; }));
  if (r) { prove++; scarto = Math.max(scarto, r.mx); accesi += r.n; }
}
const P = await page.evaluate(() => window.__CPM_P1074 || { salti: 0, ripresi: 0 });
await b.close(); srv.close();
console.log(`prove ${prove} · tifosi accesi controllati ${accesi} · scarto massimo ${scarto.toExponential(2)} · rami spenti saltati ${P.salti} · ripresi ${P.ripresi}${pe.length ? ' · ERR ' + pe[0] : ''}`);
const giusto = accesi >= 20 && scarto <= 1e-5 && !pe.length, salta = P.salti > 0 && P.ripresi > 0;
if (ROSSO) { if (giusto && !salta) { console.log('braccio ROSSO · PROVA DEL ROSSO RIUSCITA: senza la regola ogni ramo spento si ricalcola'); process.exit(0); } console.log('braccio ROSSO · PROVA DEL ROSSO FALLITA'); process.exit(1); }
console.log(`braccio VERDE · ${giusto && salta ? 'PASS' : 'FAIL'}`); process.exit(giusto && salta ? 0 : 1);
