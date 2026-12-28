#!/usr/bin/env node
/* [giro 1796 · PO-2023 «migliora tutti i dettagli 3D»] GUARDIANO: GLI OCCHI SONO OCCHI (telefono 384x758, gi30, corpi accesi).
   Il materiale della testa che il gioco usa in partita si stende su un foglio (la sua trama, luce uguale ovunque) e si leggono le due iridi e la fronte, per ogni colore di capelli in campo.
   velo   = luminosita' dell'iride contro la fronte (percento): slavata se alta;
   tinta  = saturazione dell'iride nella trama (percento): gialla nei biondi e rossa nei rossi se la ricolorazione dei capelli ha preso anche l'occhio.
   Misurato: velo 30-56 -> 5-24; tinta biondi 69 -> 49, rossi 87 -> 49.
   La tinta dipende dai file del repo degli asset (tools/occhi-1796/rifai.py). Rosso FL=__CPM_NO_G1796 (solo il velo).
   [giro 3229] si giudica la testa di base del pacchetto (teste delle figurine spente: hanno un'altra trama, e chi aspettava a lungo leggeva quella, velo 128%); in questa scena
   i corpi in vista oggi sono 8, l'attesa di 15 finiva sempre al tetto di 150 s. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1796'), [VW, VH] = [384, 758];
const srv = await startServer(), b = await launchBrowser();
const prepara = p => p.addInitScript(([f, tod, kit]) => { if (kit) window.__CPM_KITPAT061 = { home: kit[0], away: kit[1] }; window.__CPM_GLB = true; window.__CPM_NO_TESTE496 = 1; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = tod; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; }, [FLAG, 'day', E.KIT ? E.KIT.split(',') : null]);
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
const r = await page.evaluate(() => { const T = window.THREE, rr = window.__RR, W = rr.domElement.width, H = rr.domElement.height, out = {}; window.__CPM_FROZEN = true;
  const visti = {}; for (const a of window.__CPM_AV1029().filter(a => a && a.root)) a.root.traverse(o => { if (!o.isSkinnedMesh) return; for (const m of Array.isArray(o.material) ? o.material : [o.material]) { const k = (/^KorwardNativeHair_(\w+)/.exec(m && m.name || '') || [])[1]; if (k && !visti[k] && m.userData.pelle225 && m.userData.masc240 && m.map && m.map.image && (m.map.image.width | 0) > 0) visti[k] = m; } });
  const B = [.55, .55, .82, .79]/* pezzo della trama con i due occhi e la fronte */, P = { alto: [1583, 1255], basso: [1253, 1517] }, F = { alto: [1640, 1340], basso: [1310, 1590] };
  for (const [k, m] of Object.entries(visti)) { const c = m.clone(); c.onBeforeCompile = m.onBeforeCompile; c.skinning = false; c.side = T.DoubleSide; c.normalMap = null; c.customProgramCacheKey = () => 'foglio1796' + (window.__CPM_NO_G1796 ? 'R' : 'V') + m.customProgramCacheKey();
    const g = new T.PlaneGeometry(2, 2), U = g.attributes.uv; for (let i = 0; i < U.count; i++) U.setXY(i, B[0] + (B[2] - B[0]) * U.getX(i), B[3] + (B[1] - B[3]) * U.getY(i));
    const s = new T.Scene(), q = new T.Mesh(g, c), cam = new T.OrthographicCamera(-1, 1, 1, -1, .1, 5); cam.position.z = 2; s.add(q, new T.AmbientLight(0xffffff, 1)); rr.render(s, cam);
    const t = document.createElement('canvas'); t.width = W; t.height = H; const x = t.getContext('2d'); x.drawImage(rr.domElement, 0, 0); const D = x.getImageData(0, 0, W, H).data, im = m.map.image, N = im.width, u = document.createElement('canvas'); u.width = u.height = N; const y = u.getContext('2d'); y.drawImage(im, 0, 0, N, N); const G = y.getImageData(0, 0, N, N).data;
    const media = (Z, w, h, X, Y, R) => { let n = 0, S = [0, 0, 0]; for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) { const o = 4 * ((Math.round(Y) + j) * w + Math.round(X) + i); if (Z[o + 3] < 200) continue; n++; for (let e = 0; e < 3; e++) S[e] += Z[o + e]; } return n ? S.map(v => v / n) : null; };
    const lum = v => .3 * v[0] + .59 * v[1] + .11 * v[2], sch = ([px, py]) => [((px / 2048) - B[0]) / (B[2] - B[0]) * W, ((py / 2048) - B[1]) / (B[3] - B[1]) * H]; let velo = 0, tinta = 0;
    for (const l of ['alto', 'basso']) { const a = media(D, W, H, ...sch(P[l]), 6), f = media(D, W, H, ...sch(F[l]), 6), z = media(G, N, N, P[l][0] * N / 2048, P[l][1] * N / 2048, 3); if (!a || !f || !z) return { out: {} }; velo = Math.max(velo, 100 * lum(a) / lum(f)); tinta = Math.max(tinta, 100 * (Math.max(...z) - Math.min(...z)) / Math.max(...z)); }
    out[k] = { velo: Math.round(velo), tinta: Math.round(tinta) }; }
  return { out }; });
await b.close(); srv.close(); const K = Object.entries(r.out || {}); for (const [k, x] of K) console.log(`${k}: velo ${x.velo}% · tinta ${x.tinta}%`);
if (!['blond', 'auburn'].every(k => r.out && r.out[k]) || K.length < 3) { console.log('❌ NON GIUDICATO'); process.exit(1); }
const ch = k => k === 'blond' || k === 'auburn';
if (ROSSO) { const ok = K.every(([k, x]) => x.velo >= (ch(k) ? 45 : 25)); console.log(ok ? '✅ ROSSO come atteso: occhi velati' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const tr = K.every(([k, x]) => !ch(k) || x.tinta <= 60), ve = K.every(([k, x]) => x.velo <= (ch(k) ? 35 : 15)); if (!tr) console.log('❌ le trame della testa sono quelle vecchie: manca il commit del giro 1796 nel repo degli asset');
console.log(tr && ve ? '✅ PASS occhi-1796' : '❌ FAIL occhi-1796'); process.exit(tr && ve ? 0 : 1);
