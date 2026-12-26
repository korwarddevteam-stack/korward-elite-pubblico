#!/usr/bin/env node
/* [giri 3013-3014 · PO-3240/3241, Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!»] I VOLTI DELLE PERSONE DELLA CARRIERA SONO PRONTI PRIMA.
   COME MISURA: carriera vera ferma sulla Home, corpi accesi, disco delle teste acceso.
     A  la Home prepara da sola le persone che tornano in ogni scena (eroe, mister, presidente, medico, fisioterapista, autista, staff, compagni);
     B  si apre l'infermeria (eroe e medico): a velo alzato nessun volto in quadro senza la sua testa, e nessuna testa cotta a scena aperta;
     C  la memoria: le teste preparate non restano in memoria (al massimo 2);
     D  il disco pieno butta prima le altre: con un tetto di 3 teste, quelle dei cinque piu' importanti ci sono ancora;
     F  [giro 3015] le teste gia' sul disco non aspettano la fila: con la fila occupata, 5 compagni preparati si leggono lo stesso (col rosso __CPM_NO_G3015: 0);
     E  la fila sotto il velo: chi e' piu' grande nel quadro passa davanti, chi e' fuori quadro va in fondo.
   ROSSO (__CPM_NO_G3013 e __CPM_NO_G3014): la Home non prepara nessuno, le due teste si cuociono a scena aperta o mancano ancora a velo alzato, la fila resta com'era.
   Uso: node volti-casa-3013.mjs. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(ctx);
  await page.addInitScript(o => { if (!localStorage.getItem('cpm-v3')) localStorage.setItem('cpm-v3', o.s); localStorage.setItem('cpm-intro-seen', '1');
    Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_MS2356: 500, __CPM_NO_G2716: 1, __CPM_NO_G2715: 1 }, o.r ? { __CPM_NO_G3013: 1, __CPM_NO_G3014: 1 } : {}); }, { s: SAVE, r: rosso });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => typeof InfermeriaStage1018 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => { window.nomiPartita2356 = () => null; });/* le teste della prossima partita hanno il loro guardiano (casa-2356) */
  await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  const stato = () => page.evaluate(() => { const w = window.__CPM_G3013, t = window.__CPM_T2356 || {}; return { primi: w && w.primi ? w.primi.length : 0, poi: w && w.poi ? w.poi.length : 0, fatte: (t.lasciate | 0) + (t.gia | 0), chieste: t.chieste | 0, tenute: t.tenute | 0, rit: Object.keys(TESTE470.rit).filter(k => TESTE470.rit[k] && TESTE470.rit[k].tex).length, fila: _TURNO496.q.length, vivo: _TURNO496.vivo }; });
  let s = await stato(); for (let t0 = Date.now(); Date.now() - t0 < (rosso ? 8000 : 150000) && !(s.poi && s.fatte >= s.chieste && s.chieste > 5 && !s.vivo); await sleep(500)) s = await stato();
  /* B */
  const B = await page.evaluate(async save => { const p = JSON.parse(save).player, L = [], cotte = [], T = window.testa470, M = window._cotto496; window.testa470 = function (av, f) { L.push(av); return T.apply(this, arguments); };
    window._cotto496 = function (m) { cotte.push(m && m.R && m.R.n); return M.apply(this, arguments); };
    const e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99'; document.body.appendChild(e); const r = ReactDOM.createRoot(e), v0 = { ...(window.__CPM_VELO1029 || { velate: 0, rivelate: 0 }) }, t0 = performance.now();
    r.render(React.createElement(InfermeriaStage1018, { tipo: 'visita', club: p.club, avatarId: p.avatarId | 0, nome: p.name, heroNum: 9 }));
    const o = await new Promise(ok => { const g = () => { const v = window.__CPM_VELO1029; if (L.length > 1 && v && v.velate > v0.velate && v.rivelate > v0.rivelate) return ok({ ms: Math.round(performance.now() - t0), corpi: L.length, senza: L.filter(a => !(a.userData.testa470 && a.userData.testa470.pronta)).length }); if (performance.now() - t0 > 70000) return ok(null); requestAnimationFrame(g); }; g(); });
    r.unmount(); e.remove(); window.testa470 = T; window._cotto496 = M; return o && { ...o, cotte: cotte.length }; }, SAVE);
  /* F (solo verde, prima di D): la fila e' occupata da un lavoro che non finisce; cinque compagni col rosso, altri cinque senza */
  let F = null; if (!rosso) F = await page.evaluate(async () => { const N = window.__CPM_G3013.poi.filter(x => typeof x === 'string' && x.indexOf('/') < 0).slice(0, 10), k = x => aspettoFigurina225(x).n + '', calde = l => l.filter(x => { const R = TESTE470.rit[k(x)]; return R && R.tex; }).length; let via = null; const t0 = performance.now(); while (_TURNO496.vivo && performance.now() - t0 < 20000) await new Promise(r => setTimeout(r, 200)); _turno496(f => { via = f; });
    const prova = async (l, r) => { window.__CPM_NO_G3015 = r; preparaTeste502(l); await new Promise(ok => setTimeout(ok, 1500)); const t = performance.now(); while (!r && calde(l) < l.length && performance.now() - t < 8000) await new Promise(ok => setTimeout(ok, 100)); return calde(l); };
    const rs = await prova(N.slice(0, 5), 1), vd = await prova(N.slice(5), 0); window.__CPM_NO_G3015 = 0; if (via) via(); const t1 = performance.now(); while (_TURNO496.vivo && performance.now() - t1 < 20000) await new Promise(r => setTimeout(r, 200)); return { nomi: N.length, rs, vd }; });
  /* D (solo verde): tetto di 3 teste, una testa nuova */
  let D = null; if (!rosso) D = await page.evaluate(async () => { const cap = _DB502.CAP, S0 = _DB502.scritti; _DB502.CAP = 3; preparaTeste502(['Prova Tetto Uno', 'Prova Tetto Due'], { casa: true }); const t0 = performance.now(); while (_DB502.scritti < S0 + 2 && performance.now() - t0 < 40000) await new Promise(r => setTimeout(r, 300)); await new Promise(r => setTimeout(r, 1500)); _DB502.CAP = cap;
    const N = await new Promise(ok => { const q = _DB502.db.transaction('teste').objectStore('teste').getAllKeys(); q.onsuccess = () => ok(q.result.map(k => String(k).split('|')[0])); }); const P = window.__CPM_G3013.primi.map(x => String((typeof x === 'string' ? aspettoFigurina225(x) : { n: x }).n)); return { restano: P.filter(n => N.includes(n)).length, su: P.length, inTutto: N.length }; });
  /* E: tre corpi finti: 7 lontano, 8 vicino, 9 fuori quadro; la fila nasce 9, 7, 8 */
  const E = await page.evaluate(() => { const c = new THREE.PerspectiveCamera(40, 0.5, 0.1, 100); c.position.set(0, 1.5, 0); const T = _TURNO496, q0 = T.q.splice(0), m0 = new Map(_AR1073.m), tieni = []; _AR1073.m.clear(); const fai = (n, x, z) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.updateMatrixWorld(true); const U = { n }; g.userData.testa470 = U; tieni.push(g, U); _arrivo1073(U, g, 'testa470'); const j = () => {}; j._n3014 = n + ''; T.q.push(j); };
    fai(9, 0, 3); fai(7, 0, -12); fai(8, 0, -3); _O3014.t = -1e9; _ordina3014(c); const o = T.q.map(j => j._n3014).join(''); T.q.splice(0, T.q.length, ...q0); _AR1073.m.clear(); m0.forEach((v, k) => _AR1073.m.set(k, v)); return o + (tieni.length ? '' : '?'); });
  await ctx.close(); console.log(`  ${rosso ? 'rosso' : 'verde'}: chieste ${s.chieste} (primi ${s.primi}, poi ${s.poi}), sul disco ${s.fatte}, in memoria ${s.rit} · infermeria ${B ? `scoperta in ${(B.ms / 1000).toFixed(1)} s, volti non pronti ${B.senza} su ${B.corpi}, cotti a scena aperta ${B.cotte}` : 'non vista'} · ${D ? `disco a 3: restano ${D.restano} su ${D.su} (${D.inTutto} in tutto) · ` : ''}fila ${E}${F ? ` · fila occupata: letti dal disco ${F.vd} su 5 (rosso ${F.rs})` : ''}`);
  return { s, B, D, E, F }; }
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(); let v, r;
try { [v, r] = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (!v || !r || !v.B || !r.B || !v.D) { console.log('❌ volti-casa-3013: NON GIUDICATO'); process.exit(1); }
const A = v.s.primi >= 6 && v.s.poi >= 10 && v.s.fatte >= 14 && !v.s.tenute, B = !v.B.senza && !v.B.cotte, C = v.s.rit <= 2, D = v.D.restano === v.D.su, E = v.E === '879', F = !!v.F && v.F.nomi === 10 && v.F.vd === 5 && !v.F.rs, R = !r.s.primi && !r.s.chieste && r.B.cotte + r.B.senza >= 2 && r.E === '978';
console.log(`${A && B && C && D && E && F && R ? '✅' : '❌'} volti-casa-3013: A ${A} · B ${B} · C ${C} · D ${D} · E ${E} · F ${F} · rosso ${R}`); process.exit(A && B && C && D && E && F && R ? 0 : 1);
