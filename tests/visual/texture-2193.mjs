#!/usr/bin/env node
/* [giro 2193 · PO-2420] GUARDIANO «il controllo delle texture non riscorre i materiali gia' visti». Banco, corpi accesi, telefono 412x915,
   gi14 in scelta, CPU x4.
   A (meno lavoro): durata MEDIANA del giro del controllo (testimone __CPM_T1338: ms per giro; un giro che carica una texture dura di piu'; si scartano i giri in cui l'elenco degli oggetti si rifa', uno ogni otto), giri alternati col gioco acceso e col rosso
     __CPM_NO_G2193 sulla stessa pagina (12 per lato): almeno il 20% in meno (misurato 31%).
   B (stessa firma): la firma dei materiali (__CPM_T1338.sg) e' la stessa nei due lati (decide quando si ricompila).
   C (una texture nuova si carica ancora): si mette in un materiale gia' visto una texture nuova mai caricata: il controllo la carica entro 2 s.
   ROSSO (CPM_ROSSO2193=1): rosso acceso in entrambi i lati, A deve cadere (differenza sotto il 10%). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO2193 === '1';
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
let esito = false, R = {};
try {
  const { page } = await apriPartita780(b, port, { name: 'Tex2193' }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara: async p => {
    await p.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_NO_ESIT2112 = 1;
      const iv = setInterval(() => { if (!window.THREE || !THREE.Object3D) return; clearInterval(iv); const O = THREE.WebGLRenderer;
        const N = function (x) { const r = new O(x); const RR = r.render.bind(r); r.render = (sc, c) => { if (sc && sc.isScene && sc.children.length > 20) { window.__SC2193 = sc; window.__RN2193 = r; } return RR(sc, c); }; return r; };
        N.prototype = O.prototype; THREE.WebGLRenderer = N; }, 2); }); } });
  const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), 14);
  await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && window.__CPM_PHASE() === 'hl_choose'; } catch (e) { return false; } }, 14, { timeout: 90000 }).catch(() => {});
  await sleep(2500);
  const cdp = await page.context().newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  R.giri = await page.evaluate(async rosso => { const A = { s: { n: 0, ms: 0, sg: new Set(), L: [] }, a: { n: 0, ms: 0, sg: new Set(), L: [] } }; const med = L => { const x = [...L].sort((p, q) => p - q); return x.length ? +x[Math.floor(x.length / 2)].toFixed(2) : 0; };
    const giro = () => new Promise(r => { const W = window.__CPM_T1338 || {}; const n0 = W.n | 0; const t0 = performance.now(); const f = () => { const X = window.__CPM_T1338 || {}; if ((X.n | 0) > n0 || performance.now() - t0 > 5000) r(); else setTimeout(f, 20); }; f(); });
    await giro();
    for (let k = 0; k < 36; k++) { const lato = k % 2 ? 'a' : 's'; window.__CPM_NO_G2193 = (lato === 's' || rosso) ? 1 : undefined;
      await giro(); /* questo giro e' partito col lato di prima */ const W0 = Object.assign({}, window.__CPM_T1338); await giro(); const W1 = window.__CPM_T1338;
      if ((W1.n | 0) === (W0.n | 0) + 1 && (W1.rifatti | 0) === (W0.rifatti | 0)) { A[lato].n++; A[lato].ms += W1.ms - W0.ms; A[lato].L.push(W1.ms - W0.ms); A[lato].sg.add(W1.sg); } }
    window.__CPM_NO_G2193 = undefined;
    return { spento: { giri: A.s.n, ms: med(A.s.L), tutti: A.s.L.map(x => +x.toFixed(1)), firme: [...A.s.sg] }, acceso: { giri: A.a.n, ms: med(A.a.L), tutti: A.a.L.map(x => +x.toFixed(1)), firme: [...A.a.sg] } }; }, ROSSO);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  R.nuova = await page.evaluate(async () => { const sc = window.__SC2193, rn = window.__RN2193; let m = null; sc.traverseVisible(o => { if (!m && o.isMesh && o.material && !Array.isArray(o.material) && o.material.map && o.material.map.image) m = o.material; });
    if (!m || !rn) return { nota: 'nessun materiale con texture' };
    const cv = document.createElement('canvas'); cv.width = cv.height = 8; const t = new THREE.CanvasTexture(cv); const vecchia = m.map; m.map = t;
    const t0 = performance.now(); let ok = false; while (performance.now() - t0 < 2500) { await new Promise(r => setTimeout(r, 100)); if ((rn.properties.get(t) || {}).__webglTexture) { ok = true; break; } }
    const ms = Math.round(performance.now() - t0); m.map = vecchia; return { caricata: ok, ms }; });
  R.errori = pe.length; if (pe.length) R.pe = pe.slice(0, 3);
  const meno = R.giri.spento.ms > 0 ? 1 - R.giri.acceso.ms / R.giri.spento.ms : 0; R.meno = +(meno * 100).toFixed(1) + '%';
  const firmaOk = R.giri.spento.firme.length >= 1 && R.giri.spento.firme.every(x => R.giri.acceso.firme.includes(x)) && R.giri.acceso.firme.every(x => R.giri.spento.firme.includes(x));
  const okA = meno >= 0.20 && R.giri.spento.giri >= 6 && R.giri.acceso.giri >= 6, okC = R.nuova.caricata === true;
  R.firmaUguale = firmaOk;
  esito = ROSSO ? (meno < 0.10 && pe.length === 0) : (okA && firmaOk && okC && pe.length === 0);
} catch (e) { R.errore = String(e.message || e).slice(0, 200); }
console.log(JSON.stringify(R));
console.log(ROSSO ? (esito ? '✅ PASS texture-2193 rosso: a giro spento il controllo costa uguale' : '❌ FAIL texture-2193 rosso: il guardiano non separa')
  : (esito ? '✅ PASS texture-2193: controllo piu\' corto, stessa firma, la texture nuova si carica' : '❌ FAIL texture-2193'));
await b.close(); srv.close(); process.exit(esito ? 0 : 1);
