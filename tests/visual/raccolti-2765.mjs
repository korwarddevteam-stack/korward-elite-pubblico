#!/usr/bin/env node
/* GUARDIANO [giro 2765 · PO-2992 «Cura tutte le scene 3d»] I CAPELLI RACCOLTI VANNO VERSO IL NODO. Due teste coi capelli legati, vestite nella scena dello spot: per ogni ciocca si guarda se la punta e'
   piu' vicina al nodo della radice e se il suo colore e' quello dei capelli. Verde: almeno il 95 % delle ciocche punta al nodo, nessuna e' chiara come la pelle. Rosso __CPM_NO_G2765 (il verso del 2764:
   frangia sulla fronte), al massimo il 50 %.   Uso: npm run raccolti-2765 (~30 s). Uscita 0 = verde. */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const NOMI = ['Ivan Sala', 'Andrea Greco'];
const FLAG = { verde: {}, rosso: { __CPM_NO_G2765: 1 } }, err = [], R = {};
async function testa(p, nome, k) {
  await p.evaluate(nome => { window.__V = { p: [] }; window.__CPM_G240W = { chiedi: false, scena: 'x', esiti: [], foto: [], fotoMax: 0 }; const el = document.createElement('div'); el.id = 'bv'; el.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999'; document.body.appendChild(el); window.__rv = ReactDOM.createRoot(el); window.__rv.render(React.createElement(ImpegnoStage863, { tipo: 'spot', club: CLUBS.find(c => c.id === 'alm'), avatarId: 3, heroNum: 9, stagione: 1, nome })); }, nome);
  await p.waitForFunction(() => { const V = window.__V, x = V.p[0]; if (!x || !V.c || !_nessunoInArrivo1073()) return false; return x.userData.testa470 && x.userData.testa470.pronta; }, null, { timeout: 60000 }); await sleep(300);
  const r = await p.evaluate(() => { const x = window.__V.p[0], S = TESTE470, N = [S.CX, S.CY + .034, S.CZ - .098]; let c = null; x.traverse(o => { if (o.userData && o.userData.ricci478 && o.userData.ricci478.ciocche) c = o; }); const cls = x.userData.testa470.mod.cls; if (!c) return { cls, n: 0 };
    const G = c.geometry.attributes.position.array, C = c.geometry.attributes.color.array, n = G.length / 18, L = []; let su = 0; for (let i = 0; i < n; i++) { const d = v => Math.hypot(...[0, 1, 2].map(k => (G[(i * 6 + v) * 3 + k] + G[(i * 6 + v + 1) * 3 + k]) / 2 - N[k])); if (d(4) < d(0)) su++; const j = i * 18; L.push(C[j] * .3 + C[j + 1] * .59 + C[j + 2] * .11); }
    const m = L.slice().sort((a, b) => a - b)[n >> 1]; return { cls, n, nodo: Math.round(su / n * 100), chiare: L.filter(l => l > m * 4 + .02).length }; });
  await p.evaluate(() => { window.__rv.unmount(); document.getElementById('bv').remove(); }); return r;
}
const srv = await startServer(), b = await launchBrowser(), url = `http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`;
await Promise.all(Object.keys(FLAG).map(async k => { const ctx = await b.newContext({ viewport: { width: 384, height: 758 }, serviceWorkers: 'block' }), p = await ctx.newPage(); await installCdnRoutes(p); p.on('pageerror', e => err.push(k + ': ' + String(e).slice(0, 160))); await p.addInitScript(o => Object.assign(window, o), { __CPM_GLB: true, ...FLAG[k] });
  await p.goto(url, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => { try { _caricaVolti23(); return !!window.__CPM_FIG240('Kone', 'mister') && document.getElementById('root').children.length > 0; } catch (e) { return false; } }, null, { timeout: 90000 });
  await p.evaluate(n => { document.getElementById('root').style.display = 'none'; const F = window.figurina240, M = window.misuraPelle240; window.figurina240 = function (av) { window.__V && window.__V.p.push(av); return F.apply(this, arguments); }; window.misuraPelle240 = function (sc, re, s, c) { if (window.__V) Object.assign(window.__V, { s, c, re }); return M.apply(this, arguments); }; preparaTeste502(n); }, NOMI);
  await p.waitForFunction(() => { const z = window.__CPM_PRE502; return z && z.chiesti > 0 && z.pronti >= z.chiesti; }, null, { timeout: 90000 }); R[k] = {}; for (const n of NOMI) R[k][n] = await testa(p, n, k); await ctx.close(); }).map(q => q.catch(e => err.push(String(e).slice(0, 300))))); await b.close(); srv.close();
for (const e of err) console.log('errore', e); let ok = !err.length; const no = t => { ok = false; return '  <- NO: ' + t; };
for (const n of NOMI) { const v = (R.verde || {})[n], r = (R.rosso || {})[n]; if (!v || !r) { console.log(`  ${n}: NON GIUDICATO`); ok = false; continue; }
  console.log(`  ${n} (${v.cls}): ${v.n} ciocche, verso il nodo ${v.nodo} %, chiare come la pelle ${v.chiare} | rosso: ${r.nodo} %${v.cls === 'L' && v.n > 100 ? '' : no('testa sbagliata')}${v.nodo >= 95 ? '' : no('frangia')}${v.chiare === 0 ? '' : no('ciocche color pelle')}${r.n > 100 && r.nodo <= 50 ? '' : no('il rosso non separa')}`); }
console.log(ok ? '✅ VERDE raccolti-2765' : '❌ ROSSO raccolti-2765'); process.exit(ok ? 0 : 1);
