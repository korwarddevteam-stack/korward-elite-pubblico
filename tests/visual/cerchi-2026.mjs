#!/usr/bin/env node
/* [giro 2026 · PO-2253 «migliora tutti i dettagli 3D»] GUARDIANO: I CERCHI DELLA MANICA SONO PARALLELI ALL'ORLO (telefono 384x758, gi30, corpi accesi).
   La regola dei cerchi si legge dallo shader vero della maglia e si calcola sui punti dell'orlo della manica (gli ultimi 8 mm lungo il braccio; l'orlo e' un piano, giro 1836), sui tre livelli del corpo.
   sbieco = quanto la quota dei cerchi cambia lungo l'orlo (cm: zero = un cerchio che lo segue); cucitura = i cerchi della manica cominciano alla linea del giro manica (si', no).
   Verde: sbieco <= 1 cm e cucitura si'. Rosso FL=__CPM_NO_G2026: sbieco >= 3 cm e cucitura no. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G2026'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(() => { const out = {}; for (const a of window.__CPM_AV1029()) { if (!a || !a.root || !a.proc || a._gk) continue; a.root.traverse(o => { const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!o.isSkinnedMesh || !m || m.name !== 'HyperShirt' || !m.onBeforeCompile || out[o.geometry.attributes.position.count]) return;
  const sh = { uniforms: {}, vertexShader: '#include <begin_vertex>', fragmentShader: '#include <common>\n#include <normal_fragment_maps>\n#include <map_fragment>\n#include <color_fragment>' }; try { m.onBeforeCompile(sh, window.__RR); } catch (e) { return; }
  const q = /v=pat1742==3\?(.*?)\/\(0\.62\*R\):th/.exec(sh.fragmentShader), gm = /pat1742==6\)k=mix\(A,B,COP\((.*?)\)\);\n/.exec(sh.fragmentShader); if (!q || !gm) return;
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, F = new Function('ax', 'c', 'smoothstep', 'R', 'g1742', 'hy', 'return ' + q[1]), P = o.geometry.attributes.position;
  const piano = c => .9406 * Math.abs(c.x) - .3741 * c.y + .121 * c.z, V = Array.from({ length: P.count }, (_, i) => ({ x: P.getX(i), y: P.getY(i), z: P.getZ(i) })).filter(c => Math.abs(c.x) > .26), O = [-1, 1].flatMap(s => { const L = V.filter(c => Math.sign(c.x) === s), mx = Math.max(...L.map(piano)); return L.filter(c => piano(c) > mx - .008); });
  const f = [-1, 1].map(s => O.filter(c => Math.sign(c.x) === s).map(c => 100 * F(Math.abs(c.x), c, ss, .15, { w: 0 }, Math.abs(c.x)))); out[P.count] = { orlo: f.map(x => x.length), sbieco: Math.max(...f.map(x => Math.max(...x) - Math.min(...x))), cucitura: q[1].includes(gm[1] + '>0.0?') }; }); } return out; });
await b.close(); srv.close(); const X = Object.entries(r); for (const [n, x] of X) console.log(`corpo da ${n} punti: orlo ${x.orlo.join('+')} punti · sbieco ${x.sbieco.toFixed(2)} cm · cucitura ${x.cucitura ? "si'" : 'no'}`);
if (X.length < 2 || X.some(([, x]) => Math.min(...x.orlo) < 6 || !(x.sbieco >= 0))) { console.log('❌ NON GIUDICATO'); process.exit(1); }
const ok = X.every(([, x]) => ROSSO ? x.sbieco >= 3 && !x.cucitura : x.sbieco <= 1 && x.cucitura);
console.log(ok ? (ROSSO ? '✅ ROSSO come atteso: cerchi di sbieco' : '✅ PASS cerchi-2026') : (ROSSO ? '❌ il rosso non riproduce' : '❌ ROSSO cerchi-2026')); process.exit(ok ? 0 : 1);
