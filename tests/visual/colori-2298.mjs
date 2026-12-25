#!/usr/bin/env node
/* [giro 2298 · PO-2525] GUARDIANO: LA VISITA DEI COLORI DELLE SCENE FUORI PARTITA (sviluppoColore178, src/11) NON RIPERCORRE PIU' TUTTA
   LA SCENA A OGNI FOTOGRAMMA E VISITA GLI STESSI OGGETTI. Causa misurata (CPU x4, corpi accesi): nella parata in pullman s.traverse su
   2.005 nodi a fotogramma, 8,2 ms di scene.onBeforeRender su ~55 di JavaScript. Ora l'elenco degli oggetti con materiale o luce si rifa'
   solo quando la scena cambia forma (_VER1338).
   Metodo: scena montata da sola (come costo-scene-1073), con __CPM_VERIFICA2298 acceso dal primo fotogramma (ogni fotogramma confronta
   l'elenco tenuto con una visita completa, anche mentre arrivano corpi, capelli e coppe). A) dopo CPM_ATTESA s: elenchi diversi 0, con
   giri e rifacimenti > 0. B) solo parata: verifica spenta, 12 finestre da 1,5 s alternate verde / rosso (__CPM_NO_G2298), costo medio di
   scene.onBeforeRender per fotogramma: mediana verde <= 0,6 x la rossa. CPM_ROSSO2298=1: anche le finestre verdi girano col rosso e B
   deve cadere (prova del rosso).
   Uso: cd tests/visual && npm run colori-2298. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const CLUB = { id: 'prova1029', n: 'Atletico Valdora', a: 'ATV', c: '#8a1c2b', c2: '#f2d14b', p: 70, lg: 'ita', nat: '🇮🇹' };
const SCENE = {
  parata: ['ParataBus3D', { club: CLUB, euroWin: false, avatarId: 3, heroNum: 9 }, 'parata', true],
  presentazione: ['PresentationStage3D', { club: CLUB, beat: 2, total: 6, seed: 7, avatarId: 3, heroNum: 9 }, 'presentazione', false],
};
const ROSSO = process.env.CPM_ROSSO2298 === '1', ATT = +(process.env.CPM_ATTESA || 16);
const srv = await startServer(); const url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`; const b = await launchBrowser();
const med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? (s[(s.length - 1) >> 1] + s[s.length >> 1]) / 2 : NaN; };
let ok = true; const motivi = [];
for (const [nome, [comp, props, chiave, tempi]] of Object.entries(SCENE)) {
  const ctx = await b.newContext({ viewport: { width: 412, height: 915 } }); const page = await ctx.newPage(); await installCdnRoutes(page);
  const errs = []; page.on('pageerror', e => errs.push(String(e.message).slice(0, 120)));
  await page.addInitScript(() => { window.__CPM_GLB = true; window.__CPM_VERIFICA2298 = 1; });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 });
  await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000 }); await sleep(800);
  const cdp = await ctx.newCDPSession(page); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const mont = await page.evaluate(([comp, props]) => { try { const W = window.__A2298 = {}; const Orig = THREE.WebGLRenderer;
    const N = function (o) { const rr = new Orig(o); const Or = rr.render.bind(rr); rr.render = function (s, c) { if (s && s.isScene && !s.userData.sagome1895 && s.onBeforeRender && s.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender) W.scene = s; return Or(s, c); }; return rr; }; N.prototype = Orig.prototype; THREE.WebGLRenderer = N;
    const C = eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(C, props)); return true; } catch (e) { return String(e.message); } }, [comp, props]);
  if (mont !== true) { ok = false; motivi.push(`${nome} non montata: ${mont}`); await ctx.close(); continue; }
  await sleep(ATT * 1000);
  const R = await page.evaluate(async ([chiave, tempi, ROSSO]) => { const c = (window.__CPM_V2298 || {})[chiave]; const A = c ? { giri: c.giri, rifatti: c.rifatti, diversi: c.diversi, el: c.l ? c.l.length : 0 } : null;
    window.__CPM_VERIFICA2298 = 0; if (!tempi) return { A };
    const sc = window.__A2298.scene; if (!sc) return { A, B: null }; const ob = sc.onBeforeRender; let acc = 0, n = 0;
    sc.onBeforeRender = function () { const a = performance.now(); try { return ob.apply(this, arguments); } finally { acc += performance.now() - a; n++; } };
    const B = { verde: [], rosso: [] }; for (let i = 0; i < 12; i++) { const rosso = i % 2 === 1; window.__CPM_NO_G2298 = (rosso || ROSSO) ? 1 : 0; acc = 0; n = 0; await new Promise(r => setTimeout(r, 1500)); if (n) B[rosso ? 'rosso' : 'verde'].push(acc / n); }
    window.__CPM_NO_G2298 = 0; sc.onBeforeRender = ob; return { A, B }; }, [chiave, tempi, ROSSO]);
  await ctx.close();
  const A = R && R.A; if (!A || !(A.giri > 0) || !(A.rifatti > 0)) { ok = false; motivi.push(`${nome}: A non giudicata (${JSON.stringify(A)})`); continue; }
  let riga = `${nome}: A elenchi diversi ${A.diversi} su ${A.giri} fotogrammi (${A.el} oggetti, ${A.rifatti} rifacimenti) · errori ${errs.length}`;
  if (A.diversi !== 0) { ok = false; motivi.push(`${nome}: A ${A.diversi} elenchi diversi`); }
  if (errs.length) { ok = false; motivi.push(`${nome}: errori ${errs[0]}`); }
  if (tempi) { const B = R.B; if (!B || B.verde.length < 4 || B.rosso.length < 4) { ok = false; motivi.push(`${nome}: B non giudicata`); }
    else { const v = med(B.verde), r = med(B.rosso); riga += ` · B colori verde ${v.toFixed(2)} ms/fot · rosso ${r.toFixed(2)} (x${(v / r).toFixed(2)})`; if (!(v <= 0.6 * r)) { ok = false; motivi.push(`${nome}: B x${(v / r).toFixed(2)}`); } } }
  console.log(riga);
}
await b.close(); srv.close();
if (ROSSO) { const soloB = !ok && motivi.every(m => / B x/.test(m));
  console.log(soloB ? `✅ PASS colori-2298 (braccio rosso): con la visita completa il costo non scende (${motivi.join(' · ')})` : `❌ FAIL colori-2298 (braccio rosso): ${ok ? 'il guardiano non separa' : motivi.join(' · ')}`); process.exit(soloB ? 0 : 1); }
console.log(ok ? '✅ PASS colori-2298: visita dei colori sull\'elenco tenuto, stessi oggetti' : '❌ FAIL colori-2298: ' + motivi.join(' · ')); process.exit(ok ? 0 : 1);
