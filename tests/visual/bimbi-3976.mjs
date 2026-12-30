#!/usr/bin/env node
/* [giri 3974 e 3976 · PO-4203/4201, Antonio 30/12 «Le scene con i bambini vanno migliorate, in una escono dal muro!»] GUARDIANO, a tempo di scena fermo (niente orologio di parete).
   A · campetto (giorno e sera): chi passa il piano del muro di fondo lo passa SOLO dentro l'apertura del cancelletto, con 12 cm di spalla liberi per parte.
   B · accademia (tre livelli): dal cancello allo stacco e dopo, nessuna testa di bambino tagliata dal bordo del quadro ne' a meno di 3 m dalla camera; allo stacco i bambini sono fermi.
   Uso: node bimbi-3976.mjs → braccio verde e braccio rosso (__CPM_NO_G3976 / __CPM_NO_G3974), che deve essere bocciato su tutte e due. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const srv = await startServer(), b = await launchBrowser();
const caso = async (tipo, liv, variante, flags, tempi) => {
  const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 1 }), p = await ctx.newPage(); await installCdnRoutes(p); const pe = []; p.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await p.addInitScript(f => Object.assign(window, { __CPM_GLB: true, __CPM_TIENI1095: 1, __CPM_TETTO1050: 90000, __CPM_S2576_T: 0 }, f), flags);
  await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0, null, { timeout: 90000 });
  await p.evaluate(P => { const O = THREE.WebGLRenderer; THREE.WebGLRenderer = function (o) { const r = new O(o), f = r.render.bind(r); r.render = (s, c) => { if (s && s.isScene && !s.userData.sagome1895) window.__D = { s, c, n: ((window.__D || {}).n || 0) + 1 }; return f(s, c); }; return r; }; THREE.WebGLRenderer.prototype = O.prototype;
    document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;background:#000'; document.body.appendChild(el);
    ReactDOM.createRoot(el).render(React.createElement(StaffStage2576, { tipo: P.tipo, liv: P.liv, variante: P.variante, avatarId: 3, club: CLUBS[0], nome: 'Marco Ferrante', heroNum: 9, val: { insegna: 'Accademia Ferrante', inv: { amt: 200000, gain: 58400 } } })); }, { tipo, liv, variante });
  await p.waitForFunction(() => { const v = window.__CPM_VELO1029, s = window.__CPM_S2576; return s && s.pronta && v && v.velate > 0 && v.rivelate >= v.velate; }, null, { timeout: 100000 }); await sleep(400);
  const R = await p.evaluate(async T => { const out = [], att = () => new Promise(r => { const n = window.__D.n, f = () => window.__D.n >= n + 2 ? r() : requestAnimationFrame(f); f(); });
    for (const t of T) { window.__CPM_S2576_T = t; await att(); const { s, c } = window.__D; c.updateMatrixWorld(true); const v = new THREE.Vector3(), k = [];
      s.traverse(o => { if (!(o.userData && o.userData.chi240 && o.userData.chi240.ruolo === 'bambino')) return; const w = o.getWorldPosition(new THREE.Vector3()); if (Math.abs(w.x) > 12 || w.y < -1) return; let h = null; const R = o.userData.rig1108, a = (R && R.kid) || o; a.updateMatrixWorld(true); a.traverse(q => { if (!h && q.isBone && /^head$/i.test(q.name || '')) h = q; });
        if (h) h.getWorldPosition(v); else v.set(w.x, 1.2, w.z); const d = v.distanceTo(c.position); /* la testa: centro e i suoi 14 cm attorno */ let fuori = 0; const c0 = v.clone(); c0.y += 0.08; const dr = new THREE.Vector3().setFromMatrixColumn(c.matrixWorld, 0); for (const [i, j] of [[-1, 0], [1, 0], [0, 1], [0, -1]]) { const q = c0.clone().addScaledVector(dr, i * 0.09); q.y += j * 0.12; q.project(c); if (Math.abs(q.x) > 1 || Math.abs(q.y) > 1) fuori++; }
        k.push({ x: +w.x.toFixed(3), z: +w.z.toFixed(3), d: +d.toFixed(2), fuori }); }); out.push({ t, k }); }
    return { out, varco: window.__CPM_S2576.varco3976 || null }; }, tempi); await ctx.close(); if (pe.length) throw new Error(pe[0]); return R; };
const passi = (a, z, d) => { const r = []; for (let t = a; t <= z + 1e-6; t += d) r.push(+t.toFixed(3)); return r; }, ZM = -6.6, SP = 0.12;
const muro = async (variante, flags) => { const { out, varco } = await caso('campetto', 1, variante, flags, passi(0, 2.6, 0.05)), mal = []; let pass = 0; const n = out[0].k.length;
  for (let i = 1; i < out.length; i++) for (let j = 0; j < n; j++) { const a = out[i - 1].k[j], q = out[i].k[j]; if (!a || !q || (a.z - ZM) * (q.z - ZM) > 0 || a.z === q.z) continue; pass++; const x = a.x + (q.x - a.x) * (ZM - a.z) / (q.z - a.z); if (!varco || x - SP < varco[0] || x + SP > varco[1]) mal.push(`${out[i].t}s x ${x.toFixed(2)}`); }
  return { ok: n >= 3 && pass >= 3 && !mal.length, d: `bambini ${n}, passaggi dal muro ${pass}, fuori dall'apertura ${mal.length}${mal.length ? ' (' + mal.slice(0, 3).join(' · ') + ')' : ''}` }; };
const teste = async (liv, flags) => { const { out } = await caso('accademia', liv, 0, flags, [...passi(1.2, 3.45, 0.15), 3.7, 5, 7, 8.5]), mal = [], n = out[0].k.length; let min = 99;
  for (const o of out) for (const k of o.k) { min = Math.min(min, k.d); if (k.fuori && k.d < 7 || k.d < 3) mal.push(`${o.t}s a ${k.d} m`); }
  const f = out.filter(o => o.t >= 3.2 && o.t < 3.5), moto = Math.max(...f[0].k.map((k, i) => Math.hypot(k.x - f.at(-1).k[i].x, k.z - f.at(-1).k[i].z)));
  return { ok: n >= 3 && !mal.length && moto < 0.02, d: `bambini ${n}, teste tagliate o addosso ${mal.length}${mal.length ? ' (' + mal.slice(0, 3).join(' · ') + ')' : ''}, il piu' vicino ${min} m, mossi prima dello stacco ${moto.toFixed(2)} m` }; };
let ko = 0; const di = (n, r, att) => { const bene = r.ok === att; if (!bene) ko++; console.log(`${bene ? '✓' : '✗'} ${n}: ${r.d}${att ? '' : r.ok ? ' — IL ROSSO E\' PASSATO' : ' — bocciato, come deve'}`); };
try {
  di('campetto di giorno', await muro(0, {}), true); di('campetto di sera', await muro(1, {}), true); for (const l of [1, 2, 3]) di('accademia livello ' + l, await teste(l, {}), true);
  di('ROSSO campetto', await muro(0, { __CPM_NO_G3976: 1 }), false); di('ROSSO accademia', await teste(2, { __CPM_NO_G3974: 1 }), false);
} catch (e) { ko++; console.log('✗ errore: ' + String(e && e.message || e).slice(0, 300)); }
await b.close(); srv.close(); console.log(ko ? `ESITO: ROSSO (${ko})` : 'ESITO: VERDE'); process.exit(ko ? 1 : 0);
