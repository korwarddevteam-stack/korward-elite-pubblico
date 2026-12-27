#!/usr/bin/env node
/* [giro 1843 · PO-2070 «migliora tutti i dettagli 3D»] GUARDIANO: LA CUCITURA DELLA MANICA NON FA SPIGOLI (telefono 384x758, gi30, corpi accesi).
   La linea fra busto e manica si legge dallo shader vero della maglia e si segue triangolo per triangolo sulla stoffa nella posa, accanto al vecchio taglio dritto (ax = 0,213),
   sugli stessi corpi in sei momenti. Si contano gli spigoli per manica: oltre 35 gradi sul corpo medio (2009 punti), oltre 50 su quello leggero (988).
   Misurati: 0,47 contro 1,13 e 2,25 contro 3,56. Verde: rapporto <= 0,70 e <= 0,80. Rosso FL=__CPM_NO_G1843: le due linee coincidono, rapporto >= 0,95. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1843'), [VW, VH] = [384, 758];
const srv = await startServer(), b = await launchBrowser();
const prepara = p => p.addInitScript(([f, tod, kit]) => { if (kit) window.__CPM_KITPAT061 = { home: kit[0], away: kit[1] }; window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = tod; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; }, [FLAG, 'day', E.KIT ? E.KIT.split(',') : null]);
const { page } = await apriPartita780(b, srv.address().port, { skipLoadAll: true, name: 'Vicino Prova' }, { pagina: { viewport: { width: VW, height: VH }, deviceScaleFactor: 2 }, prepara });
page.on('pageerror', e => console.log('errore', String(e).slice(0, 200)));
await page.waitForFunction(() => window.__CPM_PHASE && ['matchday', 'formations', 'walkout', 'playing'].includes(window.__CPM_PHASE()), null, { timeout: 90000 });
await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 1, policy: 'seeded', tickMs: 300 }));
await page.waitForFunction(() => window.__CPM_PHASE() === 'playing', null, { timeout: 180000 });
await page.evaluate(() => window.__CPM_AUTOPLAY(false)); await sleep(600);
if (SC === 'coppa') await page.evaluate(() => window.__CPM_FORCE_CEREMONY({ kind: 'cup', name: 'COPPA NAZIONALE' }));
else { const n = +SC.replace(/\D/g, ''); await page.evaluate(n => window.__CPM_FORCE_SIT(n, true), n); if (SC.startsWith('esito')) { await sleep(5000); await page.evaluate(() => { window.__CPM_FORCE_OUTCOME = 'success'; window.__CPM_RESOLVE(0); }); } }
await page.waitForFunction(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); const n = A ? A.filter(a => a && a.root && a.root.visible).length : 0, z = window.__z3229 = window.__z3229 || { n: -1, t: 0 }, ora = performance.now(); if (n !== z.n) { z.n = n; z.t = ora; } return !!window.__RR && (n >= 15 || (n >= 4 && ora - z.t > 6000))/* [giro 3229] oggi in questa scena se ne vedono 7-8: basta che il numero sia fermo da 6 s, prima si aspettava il tetto di 150 s */; }, null, { timeout: 150000 }).catch(() => console.log('corpi non pronti'));
await sleep(+(E.CPM_ATTESA || 9000));
const giro = () => page.evaluate(() => { const T = window.THREE; const out = {}, vis = new Set();
  for (const a of window.__CPM_AV1029()) { if (!a || !a.root || !a.proc || !a.root.visible || a._gk) continue; a.root.updateMatrixWorld(true);
    a.root.traverse(o => { const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!o.isSkinnedMesh || !m || m.name !== 'HyperShirt' || !m.onBeforeCompile || vis.has(o)) return; vis.add(o);
      const sh = { uniforms: {}, vertexShader: '#include <begin_vertex>', fragmentShader: '#include <common>\n#include <normal_fragment_maps>\n#include <map_fragment>\n#include <color_fragment>' }; try { m.onBeforeCompile(sh, window.__RR); } catch (e) { return; }
      const q = /pat1742==6\)k=mix\(A,B,COP\((.*?)\)\);\n/.exec(sh.fragmentShader); if (!q) return; const FV = new Function('ax', 'c', 'smoothstep', 'return ' + q[1]), ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
      for (const [nome, F] of [['vera', FV], ['dritta', (ax) => ax - 0.213]]) { const P = o.geometry.attributes.position, I = o.geometry.index, n = I ? I.count : P.count, id = i => I ? I.getX(i) : i; o.skeleton.update(); const V = [], D = [], K = []; const v = new T.Vector3();
      for (let i = 0; i < P.count; i++) { const c = { x: P.getX(i), y: P.getY(i), z: P.getZ(i) }; D.push(F(Math.abs(c.x), c, ss)); v.set(c.x, c.y, c.z); o.boneTransform(i, v); V.push(v.clone().applyMatrix4(o.matrixWorld)); K.push([c.x, c.y, c.z].map(x => Math.round(x * 5e3)).join()); }
      const E = new Map(), pt = (i, j) => { const k = K[i] < K[j] ? K[i] + '|' + K[j] : K[j] + '|' + K[i], t = D[i] / (D[i] - D[j]); return [k, V[i].clone().lerp(V[j], t)]; }; let lung = 0;
      for (let t = 0; t < n; t += 3) { const w = [0, 1, 2].map(k => id(t + k)); if (P.getY(w[0]) < 1.25) continue; const s2 = []; for (let k = 0; k < 3; k++) { const i = w[k], j = w[(k + 1) % 3]; if ((D[i] > 0) !== (D[j] > 0)) s2.push(pt(i, j)); } if (s2.length !== 2) continue; const L = s2[0][1].distanceTo(s2[1][1]); if (L < 1e-4) continue; lung += L; for (const [a, b] of [[0, 1], [1, 0]]) { const e = E.get(s2[a][0]) || []; e.push(s2[b][1].clone().sub(s2[a][1]).normalize()); E.set(s2[a][0], e); } }
      let g = 0, sp = 0, s5 = 0; for (const e of E.values()) if (e.length === 2) { const x = 180 - e[0].angleTo(e[1]) * 180 / Math.PI; g += x * x / 1000; if (x > 35) sp++; if (x > 50) s5++; } const k = P.count + nome; (out[k] = out[k] || { corpi: 0, g: 0, sp: 0, s5: 0, lung: 0 }); out[k].corpi++; out[k].g += g; out[k].sp += sp; out[k].s5 += s5; out[k].lung += lung; } }); }
  return out; });
const tot = {}; for (let k = 0; k < 6; k++) { for (const [n, x] of Object.entries(await giro())) { const t = tot[n] = tot[n] || { corpi: 0, g: 0, sp: 0, s5: 0, lung: 0 }; for (const c in t) t[c] += x[c]; } await sleep(500); }
for (const [n, x] of Object.entries(tot)) console.log(n, x.corpi, ...['g', 'sp', 's5', 'lung'].map(c => c + ' ' + (x[c] / x.corpi / 2).toFixed(2))); await b.close(); srv.close();
const rap = (k, c) => tot[k + 'vera'] && tot[k + 'dritta'] && tot[k + 'dritta'][c] >= 10 ? tot[k + 'vera'][c] / tot[k + 'dritta'][c] : NaN, a = rap(2009, 'sp'), l = rap(988, 's5');
console.log(`rapporto spigoli: medio ${a.toFixed(2)} · leggero ${l.toFixed(2)}`);
if (!(a >= 0 && l >= 0)) { console.log('❌ NON GIUDICATO'); process.exit(1); }
const ok = ROSSO ? a >= 0.95 && l >= 0.95 : a <= 0.70 && l <= 0.80;
console.log(ok ? (ROSSO ? '✅ ROSSO come atteso: taglio dritto' : '✅ PASS manica-1843') : (ROSSO ? '❌ il rosso non riproduce' : '❌ FAIL manica-1843')); process.exit(ok ? 0 : 1);
