#!/usr/bin/env node
/* [giro 2052] SONDA del caricamento di una scena fuori dal campo: secondi dal montaggio al primo disegno, all'ultimo corpo e al velo alzato, prima apertura e
   riapertura sulla stessa pagina, col profilo del processore (dove va il tempo). Orologio vero. node carico-2052.mjs parata · CPM_FLAG=__X,__Y · CPM_PROFILO=1 · CPM_VOLTE=2 */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import { SCENE as Z } from './zfight-scene-1241.mjs';
const E = process.env, nome = process.argv[2] || "parata", [comp, props] = Z[nome], fl = (E.CPM_FLAG || "").split(",").filter(Boolean);
export async function carico(b, porta, { comp, props, flag = [], volte = 2, profilo = false }) {
  const ctx = await b.newContext({ viewport: { width: 384, height: 758 } }), page = await ctx.newPage(); await installCdnRoutes(page); const pe = []; page.on('pageerror', e => pe.push(String(e.message).slice(0, 160)));
  await page.addInitScript(f => { window.__CPM_GLB = true; for (const k of f) window[k] = 1; }, flag);
  await page.goto(`http://localhost:${porta}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 120000 }); await page.waitForFunction(() => !!document.getElementById('root').children.length, null, { timeout: 90000, polling: 200 }); await sleep(1500);
  await page.evaluate(() => { const O = THREE.WebGLRenderer, N = function (o) { const r = new O(o), R = r.render.bind(r), Q = window.__Q = { r, n: 0, primo: 0, su: 0, disegni: [] }; r.render = (s, c) => { const a = performance.now(); R(s, c); const f = performance.now(); if (!r.getRenderTarget()) { Q.n++; window.__S = s; if (!Q.primo) Q.primo = f; let k = 0; s.traverseVisible(o => { if (o.isSkinnedMesh) k++; }); if (!Q.su) Q.disegni.push([Math.round(a - Q.t0), Math.round(f - a), k]); const cv = r.domElement, st = (cv.style.filter || '') + (cv.parentElement && cv.parentElement.style.filter || ''); if (!Q.su && k && !/brightness/.test(st)) { Q.su = f; } } }; Q.t0 = window.__T0; return r; }; N.prototype = O.prototype; try { THREE.WebGLRenderer = N; } catch (_e) {} if (THREE.WebGLRenderer !== N) Object.defineProperty(THREE, 'WebGLRenderer', { value: N, configurable: true }); });
  const out = [], cdp = await ctx.newCDPSession(page); if (profilo) { await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 1000 }); }
  for (let v = 0; v < volte; v++) {
    if (profilo) await cdp.send('Profiler.start');
    await page.evaluate(([comp, props]) => { const C = window[comp] || eval(comp); document.getElementById('root').style.display = 'none'; const el = document.createElement('div'); el.id = 'el2052'; el.style.cssText = 'position:fixed;inset:0'; document.body.appendChild(el); window.__Q = null; window.__CPM_VELO1029 = null; window.__T0 = performance.now(); window.__R = ReactDOM.createRoot(el); window.__R.render(React.createElement(C, { ...props, onFine: () => {} })); }, [comp, props]);
    await page.waitForFunction(() => window.__Q && window.__Q.su, null, { timeout: 60000, polling: 50 }).catch(() => {});
    const q = await page.evaluate(() => { const Q = window.__Q; return Q ? { primo: +((Q.primo - Q.t0) / 1000).toFixed(2), su: Q.su ? +((Q.su - Q.t0) / 1000).toFixed(2) : null, disegni: Q.disegni, neri: (window.__CPM_VELO1029 || {}).neri2052 | 0 } : null; });
    if (profilo) { const { profile: P } = await cdp.send('Profiler.stop'); fs.writeFileSync(`out/carico-${v}.cpuprofile`, JSON.stringify(P)); q.top = tabella(P); }
    await sleep(600); if (q) q.corpi = await page.evaluate(() => { const S = new Set(), s = window.__S; if (s) s.traverse(o => { if (o.isSkinnedMesh) S.add(o.uuid); }); return S.size; }); out.push(q); await page.evaluate(() => { window.__R.unmount(); document.getElementById('el2052').remove(); }); await sleep(2500);
  }
  await ctx.close(); return { out, pe };
}
/* tempo proprio e tempo totale per funzione (nome:riga:colonna), i primi 28 */
function tabella(P) { const M = new Map(P.nodes.map(n => [n.id, n])), pa = new Map(); for (const n of P.nodes) for (const c of n.children || []) pa.set(c, n.id); const self = {}, tot = {}; const k = n => `${n.callFrame.functionName || '?'}:${n.callFrame.lineNumber + 1}:${n.callFrame.columnNumber}`;
  P.samples.forEach((s, i) => { const d = P.timeDeltas[i] / 1000; let n = M.get(s); self[k(n)] = (self[k(n)] || 0) + d; const v = new Set(); while (n) { const q = k(n); if (!v.has(q)) { v.add(q); tot[q] = (tot[q] || 0) + d; } n = M.get(pa.get(n.id)); } });
  const f = o => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([a, b]) => `${Math.round(b)} ${a}`); return { self: f(self), tot: f(tot) }; }
/* GUARDIANO (npm run carico-2052, senza argomenti): mentre i corpi si preparano sotto il nero la scena si disegna al massimo una volta; col rosso
   (__CPM_NO_G2052) la parata si disegna almeno 3 volte; a velo alzato i corpi in scena sono gli stessi nei due bracci. I secondi si stampano e basta
   (dipendono dal carico della macchina). SONDA: node carico-2052.mjs <scena> */
if (process.argv[1] && process.argv[1].endsWith('carico-2052.mjs')) { const srv = await startServer(), b = await launchBrowser(), porta = srv.address().port;
  if (process.argv[2]) { const r = await carico(b, porta, { comp, props, flag: fl, volte: +(E.CPM_VOLTE || 2), profilo: !!E.CPM_PROFILO });
    r.out.forEach((q, i) => { console.log(`${nome} ${i ? 'riapertura' : 'prima volta'}: primo disegno ${q && q.primo} s · velo alzato ${q && q.su} s · disegni sotto il nero ${q && q.neri}`); if (q && E.CPM_PROFILO) { console.log('disegni', JSON.stringify(q.disegni)); console.log('PROPRIO\n ' + q.top.self.slice(0, 22).join('\n ') + '\nTOTALE\n ' + q.top.tot.join('\n ')); } }); if (r.pe.length) console.log(r.pe); }
  else { let ko = 0; const giudica = async n => { const [comp, props] = Z[n]; const V = (await carico(b, porta, { comp, props, volte: 1 })), R = (await carico(b, porta, { comp, props, volte: 1, flag: ['__CPM_NO_G2052'] })); const v = V.out[0] || {}, r = R.out[0] || {}, g = [];
      if (!v.su || !r.su) g.push('velo mai alzato'); if (!(v.neri <= 1)) g.push(`disegni sotto il nero ${v.neri}`); if (n === 'parata' && !(r.neri >= 3)) g.push(`il rosso non cade (${r.neri})`); if (!v.corpi || v.corpi !== r.corpi) g.push(`corpi ${v.corpi} contro ${r.corpi}`); if (V.pe.length) g.push(V.pe[0]);
      if (g.length) ko++; console.log(`${g.length ? '✗' : '✓'} ${n.padEnd(13)} disegni sotto il nero ${v.neri} (prima ${r.neri}) · corpi ${v.corpi} · velo ${v.su} s (prima ${r.su})${g.length ? ' · ' + g.join(' · ') : ''}`); };
    for (const n of (E.CPM_SOLO || 'parata,ritiro,autografi,presentazione').split(',')) await giudica(n);
    console.log(ko ? 'carico-2052: ROSSO' : 'carico-2052: VERDE'); process.exitCode = ko ? 1 : 0; }
  await b.close(); srv.close(); }
