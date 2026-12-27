#!/usr/bin/env node
/* [giro 3257 · PO-3484, Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!»] ALLO SCADERE DEL VELO SI GUARDANO TUTTI I VISI VICINI.
   Gli autografi si aprono con meta' dei tifosi mai preparati e col tetto del velo anticipato (__CPM_TETTO1050), cosi' il tetto scatta mentre la scena sta ancora preparando le
   persone, come su un telefono lento. GIUDICA quando il velo si alza: nessun corpo ancora da preparare e nessun viso del pacchetto alto 26 punti o piu'.
   ROSSO (__CPM_NO_G3257): il velo si alza coi visi provvisori. Uso: node visi-vicini-3257.mjs [tetto ms]. Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes } from './lib/harness.mjs';
const src = fs.readFileSync(new URL('./censimento-scene-1029.mjs', import.meta.url), 'utf8'), pz = src.slice(src.indexOf('const CLUB'), src.indexOf('const scelte'));
const { SCENE } = await import('data:text/javascript;base64,' + Buffer.from(pz + '\nexport {SCENE};').toString('base64'));
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser();
async function braccio(rosso, tetto) {
  const x = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await x.newPage(); await installCdnRoutes(x);
  try {
    await p.addInitScript(([r, t]) => Object.assign(window, { __CPM_GLB: true, __CPM_G2794: 1, __CPM_TETTO1050: t, __CPM_NO_G3257: r }), [rosso, tetto]);
    await p.goto(url, { waitUntil: 'load', timeout: 90000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0 && typeof _tiene3227 === 'function', null, { timeout: 60000 });
    await p.evaluate(() => voltiPronti225(9000, false));
    /* eroe e primi quattro tifosi gia' pronti; gli altri quattro si preparano a scena aperta */
    await p.evaluate(q => { const ch = sceltaTifosi2715(semeAut2715(q.club, q.gradino, q.stagione, q.nome), q.nome), L = [q.nome]; for (let i = 0; i < 4; i++) L.push(ch(i)); preparaTeste502(L); }, SCENE.autografi[1]); 
    await p.waitForFunction(() => { const s = Object.values(_PRE502.stato); return s.length >= 5 && s.every(q => q !== 'coda'); }, null, { timeout: 60000, polling: 100 });
    await p.evaluate(([comp, props]) => {
      const W = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new W(o), R = r.render; r.render = function (s, c) { if (s && s.isScene && c.isPerspectiveCamera) { window.__S = s; window.__C = c; window.__R = r; } return R.call(r, s, c); }; return r; };
      document.getElementById('root').style.display = 'none'; const ld = document.getElementById('ld'); if (ld) ld.style.setProperty('display', 'none', 'important');
      const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el); window.__T0 = performance.now(); ReactDOM.createRoot(el).render(React.createElement(eval(comp), props)); }, SCENE.autografi);
    await p.waitForFunction(() => { const v = window.__CPM_VELO1029; if (!(v && v.velate > 0 && v.rivelate >= v.velate)) return false; if (!window.__E) { const n = _mancano3035(window.__S, window.__C, window.__R), G = window.__CPM_G3035 || {}; window.__E = { t: +((performance.now() - window.__T0) / 1000).toFixed(1), corpi: _TIENI1521, n, manca: n ? (G.L || []).filter(q => !q[1] && q[0] >= 26).map(q => q[0]) : [] }; } return true; }, null, { timeout: 60000, polling: 30 });
    return await p.evaluate(() => window.__E);
  } catch (e) { return { err: String(e.message || e).slice(0, 160) }; } finally { await x.close(); } }
const T = +process.argv[2] || 8500, [v, r] = await Promise.all([braccio(false, T), braccio(true, T)]); await b.close(); srv.close();
const male = q => q.corpi > 0 || q.manca.length > 0, s = q => q.err ? 'errore ' + q.err : `velo alzato a ${q.t} s · corpi ancora da preparare: ${q.corpi > 0 ? 'sì' : 'no'} · visi del pacchetto da 26 punti in su: ${q.corpi > 0 ? 'nemmeno guardati' : q.manca.length}${q.manca.length ? ' (' + q.manca.join(', ') + ')' : ''}`;
console.log(`  verde ${s(v)}\n  rosso ${s(r)}`);
if (v.err || r.err) { console.log('❌ visi-vicini-3257: NON GIUDICATO'); process.exit(1); }
const okV = !male(v), okR = male(r); console.log(`${okV && okR ? '✅' : '❌'} visi-vicini-3257: ${okV ? 'i visi vicini ci sono tutti' : 'VISI PROVVISORI ALL\'APERTURA'} · rosso ${okR ? 'separa' : 'NON SEPARA'}`); process.exit(okV && okR ? 0 : 1);
