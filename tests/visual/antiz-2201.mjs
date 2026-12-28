#!/usr/bin/env node
/* [giro 2201 · PO-2428] GUARDIANO: LA PASSATA ANTI-SFARFALLIO DELLE SCENE FUORI PARTITA E' PIU' CORTA E DA' LO STESSO RISULTATO.
   Causa misurata (CPU x4, corpi accesi): nella parata in pullman 8 passate di _antiZ1241 (src/16) per 0,9 s, con fotogrammi da 100-150 ms
   dopo il velo; il tempo andava in chiavi di testo (piano per triangolo, casella per piano, split a ogni confronto). Ora sono numeri.
   Metodo: scena montata da sola (come costo-scene-1073), dopo CPM_ATTESA s si forzano 10 coppie di passate nello STESSO compito
   (nessun disegno in mezzo: scena identica), la prima col braccio di turno (verde / rosso __CPM_NO_G2201, alternati) e la seconda con
   l'altro. A) ogni coppia da' le stesse coppie, gli stessi oggetti spostati e la stessa fila di strati; B) la prima passata verde
   mediana <= 0,75 x la rossa. CPM_ROSSO2201=1: anche il braccio verde gira con le chiavi di testo e B deve cadere (prova del rosso).
   Uso: cd tests/visual && npm run antiz-2201. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }],
  autografi: ['AutografiStage883', { club: CLUB, avatarId: 3, nome: 'Marco Ferrante', heroNum: 9, stagione: 1, gradino: 2 }],
};
const ROSSO = process.env.CPM_ROSSO2201 === '1', ATT = +(process.env.CPM_ATTESA || 16);
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2 : NaN; };
let ok = true; const motivi = [];
for (const [nome, [comp, props]] of Object.entries(SCENE)) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_NO_G3551 = 1;/* [giro 3551] qui si misura la passata intera, senza dividerla a pezzi */ });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const mont = await page.evaluate(([comp, props]) => { try { const W = window.__A2201 = {}; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene && !s.userData.sagome1895) W.scene = s; return Or(s, c); }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    const C = eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e.message); } }, [comp, props]);
  if (mont !== true) { ok = false; motivi.push(`${nome} non montata: ${mont}`); await ctx.close(); continue; }
  await sleep(ATT * 1000);
  const R = await page.evaluate(async ([nome, ROSSO]) => { const sc = window.__A2201.scene; if (!sc || typeof window._antiZ1241 !== 'function') return null; const out = []; const rd = { info: { memory: { geometries: 0 } } };
    const pass = (arm) => { window.__CPM_NO_G2201 = (arm || ROSSO) ? 1 : 0; const u = sc.userData; u.z1241 = 0; u.t1241 = -1e9; const a = performance.now(); window._antiZ1241(sc, nome, rd); const ms = performance.now() - a; const z = (window.__CPM_Z1241 || {})[nome] || {}; return { ms, lv: z.lv, c: z.coppie, s: z.spostati }; };
    for (let i = 0; i < 10; i++) { await new Promise(r => setTimeout(r, 400)); const arm = i % 2; const p1 = pass(arm), p2 = pass(1 - arm); out.push({ arm, ms: p1.ms, ug: p1.lv === p2.lv && p1.c === p2.c && p1.s === p2.s, c: p1.c | 0 }); }
    window.__CPM_NO_G2201 = 0; return out; }, [nome, ROSSO]);
  await ctx.close();
  if (!R) { ok = false; motivi.push(`${nome}: non giudicata (scena o passata non trovata)`); continue; }
  const v = med(R.filter(x => !x.arm).map(x => x.ms)), r = med(R.filter(x => x.arm).map(x => x.ms)), ug = R.filter(x => x.ug).length, c = Math.max(...R.map(x => x.c));
  console.log(`${nome}: A coppie uguali ${ug}/10 (coppie trovate ${c}) · B prima passata verde ${v.toFixed(1)} ms · rossa ${r.toFixed(1)} ms (x${(v / r).toFixed(2)}) · errori ${errs.length}`);
  if (ug < 10) { ok = false; motivi.push(`${nome}: A ${ug}/10`); }
  if (!(c > 0)) { ok = false; motivi.push(`${nome}: nessuna coppia, non giudicata`); }
  if (errs.length) { ok = false; motivi.push(`${nome}: errori ${errs[0]}`); }
  if (!(v <= 0.75 * r)) { ok = false; motivi.push(`${nome}: B x${(v / r).toFixed(2)}`); }
}
await b.close(); srv.close();
if (ROSSO) { const soloB = !ok && motivi.every(m => / B x/.test(m));
  console.log(soloB ? `✅ PASS antiz-2201 (braccio rosso): senza le chiavi numeriche la passata non si accorcia (${motivi.join(' · ')})` : `❌ FAIL antiz-2201 (braccio rosso): ${ok ? 'il guardiano non separa' : motivi.join(' · ')}`); process.exit(soloB ? 0 : 1); }
console.log(ok ? '✅ PASS antiz-2201: passata anti-sfarfallio piu\' corta, stesso risultato' : '❌ FAIL antiz-2201: ' + motivi.join(' · ')); process.exit(ok ? 0 : 1);
