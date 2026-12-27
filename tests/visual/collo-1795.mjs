#!/usr/bin/env node
/* [giro 1795 · PO-2022 «migliora tutti i dettagli 3D»] GUARDIANO: IL COLLO SCENDE DENTRO IL COLLETTO (telefono 384x758, gi30, corpi accesi).
   Si leggono le teste coi ritratti (i due dettagli vicini) come le monta il gioco, nella posa di costruzione, contro il profilo del colletto:
   fondo    = quanto il collo scende sotto il bordo del colletto, mediana dei 24 spicchi (mm; uno spicchio senza vertici non conta): se e' poco, col collo inclinato si vede il taglio;
   chiazze  = triangoli visibili (fino a 1 cm sotto il bordo) che prendono la trama del petto, piu' chiara;
   gradino  = salto piu' brusco del bordo basso della fascia del colletto (mm, differenza seconda del profilo dato allo shader).
   Misurato: fondo 20 -> 55, chiazze 183 e 71 -> 3 e 3, gradino 8,5 -> 1,1. Verde >= 45, <= 10, <= 3; rosso <= 30, >= 40, >= 6. Rosso FL=__CPM_NO_G1795. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1795'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(async () => { const cz = -.03, NB = 24, out = {}, sc = _COL1740.sc; if (!sc) return { out };
  for (const lod of ['lod0', 'lod1']) { const g = await new Promise(ok => { setTimeout(() => ok(null), 20000); _geo470(lod, ok); }); if (!g) continue; _collo1740(g);
    const Q = g.attributes.position, U = g.attributes.uv, I = g.index, giu = new Float32Array(NB).fill(-1), bi = (x, z) => Math.min(NB - 1, Math.floor((Math.atan2(x, z - cz) + Math.PI) / (2 * Math.PI) * NB)); let ch = 0, nt = 0;
    for (let t = 0; t < I.count; t += 3) { let vis = false, petto = false; for (let j = 0; j < 3; j++) { const i = I.getX(t + j), x = Q.getX(i), y = Q.getY(i), z = Q.getZ(i), r = Math.hypot(x, z - cz); if (r > .13 || r < .02 || y > 1.6) continue; const d = sc(x, y, z), b = bi(x, z); if (d > giu[b]) giu[b] = d; if (d < .01) vis = true; if (U.getY(i) > .75) petto = true; } if (vis) { nt++; if (petto) ch++; } }
    out[lod] = { fondo: +([...giu].sort((a, b) => a - b)[NB >> 1] * 1000).toFixed(1), chiazze: ch, tri: nt }; }
  let gr = 0, n = 0; const visti = new Set(); for (const a of window.__CPM_AV1029().filter(a => a && a.root)) a.root.traverse(S => { const m = Array.isArray(S.material) ? S.material[0] : S.material; if (!S.isSkinnedMesh || !m || m.name !== 'HyperShirt' || visti.has(S.geometry)) return; visti.add(S.geometry); const p = _profilo1742(S.geometry, { cx: 0, cz, arm: .2 }).filter((v, i) => i % 3 === 1)/* giro 1835: il profilo porta x, quota, z */; n++; for (let i = 0; i < 48; i++) gr = Math.max(gr, Math.abs(p[i] * 2 - p[(i + 1) % 48] - p[(i + 47) % 48])); });
  return { out, gradino: +(gr * 1000).toFixed(1), maglie: n }; });
await b.close(); srv.close(); const A = r.out && r.out.lod0, B = r.out && r.out.lod1;
if (!A || !B || !r.maglie) { console.log('❌ NON GIUDICATO', JSON.stringify(r)); process.exit(1); }
for (const [n, x] of [['vicino', A], ['medio', B]]) console.log(`${n}: il collo scende ${x.fondo} mm · chiazze del petto ${x.chiazze} su ${x.tri}`); console.log(`gradino della fascia ${r.gradino} mm`);
const V = [A, B], ok = ROSSO ? V.every(x => x.fondo <= 30 && x.chiazze >= 40) && r.gradino >= 6 : V.every(x => x.fondo >= 45 && x.chiazze <= 10) && r.gradino <= 3;
console.log(ROSSO ? (ok ? '✅ ROSSO come atteso: collo corto, chiazze e gradino' : '❌ il rosso non riproduce') : (ok ? '✅ PASS collo-1795' : '❌ FAIL collo-1795')); process.exit(ok ? 0 : 1);
