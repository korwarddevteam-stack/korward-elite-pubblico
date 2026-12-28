#!/usr/bin/env node
/* [giro 3116 · PO-3343, Antonio 26/12 «Nelle scene 3D i volti devono essere già caricati!»] CHI RESTAVA FUORI DALLA LISTA DELLA HOME.
     A  zona mista: chi tiene il microfono, per ogni cronista della carriera e ogni testata, e' nella lista preparata dalla Home (scena vera montata);
     B  autografi: quando la fila sta per arrivare, tutti i volti della scena vera sono nella lista;
     C  un club nuovo fa un'offerta (carriera vera sulla Home): presidente e medico finiscono sul disco senza aprire nessuna scena;
     D  si apre la firma con quel club: a velo alzato e per i 9 s dopo nessuna testa cambia in quadro (il presidente entra solo nella foto finale).
   ROSSO (__CPM_NO_G3116): giornalisti e bambini fuori lista, nessuno preparato, il presidente si cuoce a scena aperta.
   Uso: node volti-altri-3116.mjs. Uscita 0 = verde. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const SAVE = fs.readFileSync(new URL('./fixtures/carriera-2483.json', import.meta.url), 'utf8');
async function braccio(b, url, rosso) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), page = await ctx.newPage(); await installCdnRoutes(ctx);
  await page.addInitScript(o => { localStorage.setItem('cpm-v3', o.s); localStorage.setItem('cpm-intro-seen', '1');
    Object.assign(window, { __CPM_GLB: true, __CPM_DISCO502: 1, __CPM_MS2356: 600000, __CPM_AUTOGRAFI883: 1 }, o.r ? { __CPM_NO_G3116: 1, __CPM_NO_G3396: 1/* [giro 3396] coi volti gia' pronti l'offerta arriva in tempo comunque */ } : {}); }, { s: SAVE, r: rosso });
  await page.goto(url, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => typeof figurina240 === 'function' && document.getElementById('root').children.length > 0, null, { timeout: 90000 }); await sleep(800);
  await page.evaluate(() => { window.nomiPartita2356 = () => null; }); await page.getByText('Continua', { exact: false }).first().click({ timeout: 8000 }).catch(() => {}); await page.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 60000 }); await sleep(800);
  await page.evaluate(() => { try { window.__CPM_CAREER.dismiss(); } catch (e) {} });
  /* C */
  const C = await page.evaluate(async rosso => { await voltiPronti225(8000, false); const cid = 'mer', club = CLUBS.find(c => c.id === cid) || CLUBS.find(c => c.lg !== 'x'), r = window.__CPM_CAREER.forceOffer ? window.__CPM_CAREER.forceOffer(0, club.id) : 'manca';
    const t0 = performance.now(), T = () => window.__CPM_T2356 || {}; let fatte = 0; while (performance.now() - t0 < (rosso ? 4000 : 40000)) { fatte = (T().lasciate | 0) + (T().gia | 0); if (fatte >= 2) break; await new Promise(k => setTimeout(k, 200)); }
    window.__C3116 = club; return { r, club: club.n, lista: (window.__CPM_F3116 || []).length, fatte, ms: Math.round(performance.now() - t0) }; }, rosso);
  /* A e B: si montano le scene vere e si leggono i volti che chiedono */
  const AB = await page.evaluate(async save => { const p = JSON.parse(save).player, num = x => { const f = typeof x === 'object' ? x : aspettoFigurina225(x); return f && f.n != null ? f.n + '' : null; }, visti = []; const F = window.figurina240; window.figurina240 = function (av, k, s, r, t) { const f = F.apply(this, arguments); visti.push([k, f && f.n != null ? f.n + '' : null, s]); return f; };
    const monta = async (comp, props, quanti) => { const e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99'; document.body.appendChild(e); const r = ReactDOM.createRoot(e), n0 = visti.length, t0 = performance.now(); r.render(React.createElement(comp, props)); while (visti.length - n0 < quanti && performance.now() - t0 < 25000) await new Promise(k => setTimeout(k, 60)); r.unmount(); e.remove(); await new Promise(k => setTimeout(k, 100)); return visti.slice(n0); };
    const test = (p.journalists || []).map(j => ({ c: j.color || '#475569', s: String(j.paper || j.name || '').split(/\s+/).map(w => w[0]).join('').slice(0, 3).toUpperCase() })), Q = new Set(persone3013(p).poi.concat(persone3013(p).primi).map(num)), A = [];
    for (const j of [...(p.journalists || []).slice(0, 2), ...NEWSPAPERS.slice(0, 2)]) { const v = await monta(ZonaMista2048, { club: p.club, avatarId: 3, jName: j.name, eroe: p.name, testate: test }, 2); const g = v.find(x => x[0] !== p.name); A.push([j.name, g && g[0], !!g && Q.has(g[1])]); }
    const pa = { ...p, popularity: 37, autografi883: gradinoPop883(37) }, g = gradinoPop883(43), QB = new Set(persone3013(pa).poi.concat(persone3013(pa).primi).map(num)); const vb = await monta(AutografiStage883, { club: pa.club, avatarId: 3, nome: pa.name, heroNum: 9, stagione: pa.season || 1, gradino: g }, 9);
    window.figurina240 = F; return { A, B: { n: vb.length, fuori: vb.filter(x => !QB.has(x[1])).map(x => x[0]) } }; }, SAVE);
  /* D */
  const D = await page.evaluate(async save => { const p = JSON.parse(save).player, L = [], cotte = [], T = window.testa470, M = window._cotto496; await new Promise(k => { const g = () => _TURNO496.vivo || _TURNO496.q.length ? setTimeout(g, 200) : k(); g(); });
    window.testa470 = function (av, f) { L.push([av, f && f.n]); return T.apply(this, arguments); }; const pres = aspettoFigurina225(chiavePres2620(window.__C3116), 'dirigente').n + '', v0 = (window.__CPM_VELO1029 || {}).rivelate | 0; window._cotto496 = function (m) { cotte.push(m && m.R && m.R.n + ''); return M.apply(this, arguments); };
    const e = document.createElement('div'); e.style.cssText = 'position:fixed;inset:0;background:#000;z-index:99'; document.body.appendChild(e); const r = ReactDOM.createRoot(e); r.render(React.createElement(FirmaStage1019, { club: window.__C3116, tipo: 'trasferimento', nome: p.name, avatarId: 3, heroNum: 9 }));
    const t0 = performance.now(); let tv = 0, tp = 0; while (performance.now() - t0 < 60000) { const t = performance.now(), a = L.find(x => x[1] + '' === pres), v = (window.__CPM_VELO1029 || {}).rivelate | 0; if (!tv && v > v0) tv = t; if (!tp && a && a[0].userData.testa470 && a[0].userData.testa470.pronta) tp = t; if (tv && (tp || t - tv > 15000)) break; await new Promise(k => setTimeout(k, 30)); }
    r.unmount(); e.remove(); window.testa470 = T; window._cotto496 = M; return { corpi: L.length, velo: tv ? Math.round(tv - t0) : null, pres: tp ? Math.round(tp - t0) : null, presCotto: cotte.includes(pres) }; }, SAVE);
  await ctx.close(); console.log(`  ${rosso ? 'rosso' : 'verde'}: offerta di ${C.club} (${C.r}) in lista ${C.lista}, sul disco ${C.fatte} in ${(C.ms / 1000).toFixed(1)} s · microfono ${AB.A.map(x => `${x[0]} → ${x[1]} ${x[2] ? 'pronto' : 'FUORI'}`).join(', ')} · autografi ${AB.B.n} volti, fuori lista ${AB.B.fuori.length} · firma: velo ${D.velo} ms, presidente pronto a ${D.pres} ms${D.presCotto ? ', COTTO a scena montata' : ''}`);
  return { C, AB, D }; }
const srv = await startServer(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, b = await launchBrowser(); let v, r;
try { [v, r] = await Promise.all([braccio(b, url, false), braccio(b, url, true)]); } catch (e) { console.log('errore', String(e && e.message || e).slice(0, 300)); } await b.close(); srv.close();
if (!v || !r || v.AB.A.some(x => !x[1]) || v.AB.B.n < 9 || !v.D.velo || !v.D.pres || !r.D.velo) { console.log('❌ volti-altri-3116: NON GIUDICATO'); process.exit(1); }
const A = v.AB.A.every(x => x[2]), B = !v.AB.B.fuori.length, C = v.C.lista === 2 && v.C.fatte >= 2, D = !v.D.presCotto && v.D.pres <= v.D.velo, R = r.AB.A.every(x => !x[2]) && r.AB.B.fuori.length >= 6 && !r.C.lista && r.D.presCotto;
console.log(`${A && B && C && D && R ? '✅' : '❌'} volti-altri-3116: A ${A} · B ${B} · C ${C} · D ${D} · rosso ${R}`); process.exit(A && B && C && D && R ? 0 : 1);
