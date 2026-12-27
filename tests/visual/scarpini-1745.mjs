#!/usr/bin/env node
/* [giro 1745 · PO-1972 «migliora tutti i dettagli 3D»] GUARDIANO: SCARPINI E CALZETTONI DA VICINO (telefono 384x758, scena gi30 in lettura, corpi accesi).
   Si leggono le gambe vere in scena, corpo per corpo (pieno e alleggeriti), nella posa di partenza:
   scarpa = punti piu' bassi del collo dello scarpino che hanno il colore del calzettone (schegge). Verde <= 0,3%
   calza  = punti del calzettone, fra scarpino e righine, che NON hanno il suo colore (bianco, pelle, fondo scuro). Verde <= 0,6%
   fessura = metri di bordo aperto dietro al polpaccio dei corpi alleggeriti (fra 10 e 45 cm). Verde <= 0,02
   Rosso FL=__CPM_NO_G1745. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1745'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(() => { const viva = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const COL = [.092,.091,.087,.081,.077,.074,.072,.071,.071,.072,.074,.077,.081,.085,.089,.093,.100,.107,.109,.107,.101,.094,.091,.090,.088,.085,.081,.077,.075,.074,.075,.078,.083,.088,.091,.092];
  const calze = [...new Set((window.__CPM_SOCKS061 || []).map(e => e.socks))].map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
  const tinta = c => { const m = Math.max(...c), n = Math.min(...c); return m - n < 60 ? null : c.map(v => (v - n) / (m - n)); };
  const F = new Map(), T = new Map(), out = { scarpa: [0, 0], calza: [0, 0], fessura: {}, corpi: 0 };
  const A = window.__CPM_AV1029().filter(a => a && a.root && viva(a.root));
  for (const a of A) a.root.traverse(m => { if (!m.isSkinnedMesh || !/^HyperLeg(Left|Right)$/.test(m.material.name)) return; const g = m.geometry, P = g.attributes.position, U = g.attributes.uv, I = g.index;
    if (!F.has(g.uuid)) { const id = new Map(), W = [], E = new Map(); for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map(v => Math.round(v * 1e4)).join(); if (!id.has(k)) id.set(k, id.size); W[i] = id.get(k); }
      for (let t = 0; t < I.count; t++) { const i = I.getX(t), j = I.getX(t % 3 === 2 ? t - 2 : t + 1); if (W[i] !== W[j]) E.set(W[i] + '_' + W[j], [i, j]); } let l = 0; for (const [k, [i, j]] of E) { const [x, y] = k.split('_'); if (E.has(y + '_' + x)) continue; const y0 = P.getY(i), y1 = P.getY(j); if (Math.min(y0, y1) < .10 || Math.max(y0, y1) > .45) continue; l += Math.hypot(P.getX(i) - P.getX(j), y0 - y1, P.getZ(i) - P.getZ(j)); }
      F.set(g.uuid, 1); out.fessura[P.count + ':' + g.uuid.slice(0, 4)] = +l.toFixed(3); }
    const im = m.material.map && m.material.map.image, kk = g.uuid + '|' + (im && m.material.map.uuid); if (!im || T.has(kk) || !viva(m)) return; T.set(kk, 1);
    const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 512, 512); const D = x.getImageData(0, 0, 512, 512).data;
    /* il colore del calzettone di questo corpo: la tinta piu' presente a meta' gamba fra quelle dipinte */
    const pt = []; for (let t = 0; t < I.count; t += 3) { const q = [0, 1, 2].map(k => I.getX(t + k)), e1 = q.map(i => [P.getX(i), P.getY(i), P.getZ(i)]); if (Math.min(...e1.map(p => p[1])) > .45) continue; const u = e1[1].map((v, j) => v - e1[0][j]), w = e1[2].map((v, j) => v - e1[0][j]), ar = Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) / 2; if (ar < 2e-6) continue;
      const N = Math.min(10, Math.max(3, Math.ceil(Math.sqrt(ar) / .003))); for (let i = 0; i < N; i++) for (let j = 0; i + j < N; j++) { const s = [(i + 1 / 3) / N, (j + 1 / 3) / N]; s.push(1 - s[0] - s[1]); const at = k => s[0] * e1[0][k] + s[1] * e1[1][k] + s[2] * e1[2][k], uu = s[0] * U.getX(q[0]) + s[1] * U.getX(q[1]) + s[2] * U.getX(q[2]), vv = s[0] * U.getY(q[0]) + s[1] * U.getY(q[1]) + s[2] * U.getY(q[2]);
        const o = 4 * (Math.min(511, Math.max(0, Math.floor(vv * 512))) * 512 + Math.min(511, Math.max(0, Math.floor(uu * 512)))); pt.push([Math.abs(at(0)), at(1), at(2), [D[o], D[o + 1], D[o + 2]], ar / N / N]); } }
    const diff = (c, k) => { const a = tinta(c), b = tinta(k); return !a || !b ? 9 : Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]); };
    let K = null, best = 0; for (const k of calze) { if (!tinta(k)) continue; const n = pt.filter(p => p[1] > .2 && p[1] < .35 && diff(p[3], k) < .3).length; if (n > best) { best = n; K = k; } } if (!K) return; out.corpi++;
    for (const [X, y, z, c, w] of pt) { const th = Math.atan2(X - .13, z + .087 - (y - .12) * .125), co = COL[Math.floor((th + Math.PI) / (2 * Math.PI) * 36) % 36], L = .42806 - .02179 * Math.cos(th) + .01094 * Math.sin(th), si = diff(c, K) < .35;
      if (y < co - .012) { out.scarpa[1] += w; if (si) out.scarpa[0] += w; } else if (y > co + .012 && y < L - .012) { out.calza[1] += w; if (!si) out.calza[0] += w; } } });
  return out; });
if (E.FOTO) await page.screenshot({ path: E.FOTO });
const vivo = await page.evaluate(() => (window.__CPM_BUCHI1745 || []).length).catch(() => 0); await b.close(); srv.close();
const F = Object.entries(r.fessura), leggeri = F.filter(x => parseInt(x[0]) < 2500).map(x => x[1]);
if (r.corpi < 6 || !(r.scarpa[1] > 0) || !(r.calza[1] > 0) || leggeri.length < 3) { console.log('❌ NON GIUDICATO', JSON.stringify(r)); process.exit(1); }
const S = 100 * r.scarpa[0] / r.scarpa[1], C = 100 * r.calza[0] / r.calza[1], M = Math.max(...leggeri);
console.log(`schegge sullo scarpino ${S.toFixed(2)}% · fuori colore sul calzettone ${C.toFixed(2)}% · fessura al polpaccio ${M.toFixed(3)} m · gambe guardate ${r.corpi} · ${JSON.stringify(r.fessura)}`);
const ok = ROSSO ? S > 1.5 && C > 1.5 /* la fessura dal giro 1749 non torna: i corpi leggeri nascono chiusi */ : S <= .3 && C <= .6 && M <= .02 && vivo > 0 /* la riparazione del 1745 gira: al giro 1749 un errore la spegneva in silenzio */;
console.log(ROSSO ? (ok ? '✅ ROSSO come atteso' : '❌ il rosso non riproduce') : (ok ? '✅ PASS scarpini-1745' : '❌ FAIL scarpini-1745')); process.exit(ok ? 0 : 1);
