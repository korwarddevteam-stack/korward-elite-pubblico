#!/usr/bin/env node
/* [giro 3860 · PO-4087] GUARDIANO: i modelli con tante animazioni si leggono a tratti e restano identici.
   Stessa pagina del gioco, gli stessi due file (corpo con la maglia, clip del pacchetto) letti tre volte per braccio, alternati: come prima (__CPM_NO_G3860) e a tratti.
     T · il compito piu' lungo durante la lettura del corpo dura al massimo il 65% di prima (mediana di tre letture per braccio, stessa macchina);
     I · identici: nomi, albero e ordine dei nodi, ossa, forme, nome, durata, ordine e ogni numero di ogni traccia;
     A · il modello non arriva piu' tardi di 1,6 volte prima (mediana).
   Uso: npm run modelli-3860 · CPM_ROSSO=1 deve far cadere T. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO === '1', srv = await startServer(), b = await launchBrowser(), ctx = await b.newContext({ viewport: { width: 412, height: 915 }, serviceWorkers: 'block' }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = []; p.on('pageerror', e => err.push(String(e.message).slice(0, 120)));
await p.goto(`http://localhost:${srv.address().port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await p.waitForFunction(() => document.getElementById('root').children.length > 0 && typeof _carica1552 === 'function', null, { timeout: 90000 }); await sleep(2500);
const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
const leggi = (u, no) => p.evaluate(async ([u, no]) => { if (no) window.__CPM_NO_G3860 = 1; else delete window.__CPM_NO_G3860; const L = [], po = new PerformanceObserver(l => l.getEntries().forEach(e => L.push(e.duration))); po.observe({ entryTypes: ['longtask'] }); await new Promise(r => setTimeout(r, 300)); L.length = 0; const t = performance.now();
  const g = await new Promise((ok, ko) => _carica1552(u, ok, undefined, ko)), ms = performance.now() - t; await new Promise(r => setTimeout(r, 200)); po.disconnect();
  const H = a => { let h = 2166136261; const x = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); for (let i = 0; i < x.length; i++) h = Math.imul(h ^ x[i], 16777619); return h >>> 0; }, S = q => H(new TextEncoder().encode(q)), N = []; let tracce = 0, h = 0;
  g.scene.traverse(o => N.push([o.name, o.type, o.parent ? o.parent.name : '', o.position.toArray(), o.quaternion.toArray(), o.scale.toArray(), o.isMesh ? Object.keys(o.geometry.attributes).sort().map(k => k + H(o.geometry.attributes[k].array)) : '', o.skeleton ? o.skeleton.bones.map(z => z.name) : ''].join('|')));
  const nodi = N.length; if (/kit-adapter/.test(u)) N.sort();/* le maglie del corpo entrano nell'albero quando arriva la loro immagine: l'ordine cambia da una lettura all'altra anche col codice di prima */
  h = S(N.join('\n')); for (const c of g.animations) for (const q of c.tracks) { tracce++; h = (Math.imul(h, 31) + S(c.name + c.duration + q.name + q.constructor.name) + H(q.times) * 3 + H(q.values) * 7) >>> 0; } return { ms, mx: Math.max(0, ...L), h, nodi, tracce, clip: g.animations.length }; }, [u, no]);
const med = a => a.slice().sort((x, y) => x - y)[a.length >> 1], F = ['./assets/cgtrader-review-lod1-kit-adapter.glb', './assets/cgtrader-clip-mixamo.glb'], R = {}; await leggi(F[0], true);/* la prima lettura paga la compilazione: non si conta */
for (const u of F) { R[u] = { A: [], B: [] }; for (let i = 0; i < 3; i++) { R[u].A.push(await leggi(u, true)); R[u].B.push(await leggi(u, ROSSO)); } }
await b.close(); srv.close(); const c = R[F[0]], mA = med(c.A.map(x => x.mx)), mB = med(c.B.map(x => x.mx)), tA = med(c.A.map(x => x.ms)), tB = med(c.B.map(x => x.ms)), uguali = F.every(u => new Set([...R[u].A, ...R[u].B].map(x => x.h + '/' + x.nodi + '/' + x.tracce)).size === 1);
const E = [['T', mA > 50 && mB <= mA * .65, `compito piu' lungo ${Math.round(mB)} ms, prima ${Math.round(mA)} (tutti ${c.B.map(x => Math.round(x.mx))} contro ${c.A.map(x => Math.round(x.mx))})`], ['I', uguali && c.A[0].tracce > 1000 && !err.length, F.map(u => `${u.split('/').pop()}: ${R[u].B[0].nodi} nodi, ${R[u].B[0].clip} animazioni, ${R[u].B[0].tracce} tracce`).join(' · ') + (uguali ? ', identici' : ', DIVERSI') + (err.length ? ' errori ' + err : '')], ['A', tB <= tA * 1.6, `pronto in ${Math.round(tB)} ms, prima ${Math.round(tA)}`]];
for (const [n, ok, d] of E) console.log(`  ${ok ? '✓' : '✗'} ${n} · ${d}`); const V = E.every(e => e[1]); console.log(`${V ? '✅' : '❌'} modelli-3860 [${ROSSO ? 'rosso' : 'verde'}]`); process.exit(V ? 0 : 1);
