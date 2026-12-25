#!/usr/bin/env node
/* [giro 1842 · PO-2069 «migliora tutti i dettagli 3D»] GUARDIANO: LO SCARPINO HA I LACCI (telefono 384x758, gi30, corpi accesi).
   Lo scarpino dell'eroe da solo, visto dall'alto, in ogni livello del corpo: lungo il piede si contano le strisce chiare fra una piega scura e l'altra (salto di luminanza >= 30).
   Il piano vicino della camera taglia via la gamba da 9,5 cm in su: resta solo la tomaia. Verde >= 6 (i giri sono 6, il primo puo' stare sotto il calzettone), rosso FL=__CPM_NO_G1842 <= 4 (misurati 7-13 contro 1-3: restano le pieghe della tomaia). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1842'), [VW, VH] = [384, 758];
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
await page.waitForFunction(() => { const A = window.__CPM_AV1029 && window.__CPM_AV1029(); return !!A && A.filter(a => a && a.root && a.root.visible).length >= 15 && !!window.__RR; }, null, { timeout: 150000 }).catch(() => console.log('corpi non pronti'));
await sleep(+(E.CPM_ATTESA || 9000));
const r = await page.evaluate(E0 => { const T = window.THREE, rr = window.__RR, s = window.__SC, W = rr.domElement.width, H = rr.domElement.height, out = []; window.__CPM_FROZEN = true; s.background = new T.Color(0xff00ff); s.fog = null;
  const er = window.__CPM_AV1029().find(a => a && a.root && a.proc && a._isHero), nome = o => (Array.isArray(o.material) ? o.material[0] : o.material || {}).name || ''; s.add(new T.AmbientLight(0xffffff, .5));
  er.root.updateMatrixWorld(true); const L = []; er.root.traverse(o => { if (o.isSkinnedMesh && nome(o) === 'HyperLegLeft') L.push(o); });
  for (const m of L) { const sp = [], au = [], vs = []; s.traverse(o => { if (o.isLOD) { au.push([o, o.autoUpdate]); o.autoUpdate = false; } if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && o !== m) { sp.push([o, o.layers.mask]); o.layers.disableAll(); } }); for (let y = m; y; y = y.parent) { vs.push([y, y.visible]); y.visible = true; }
    m.frustumCulled = false; m.skeleton.update(); /* il piede vero: i punti della suola nella posa (il nome dell'osso non dice quale piede porta il pezzo) */ const X = m.geometry.attributes.position, q = new T.Vector3(), P = []; for (let i = 0; i < X.count; i++) if (X.getY(i) < .012) { q.set(0, 0, 0); m.boneTransform(i, q); P.push([q.clone().applyMatrix4(m.matrixWorld), X.getZ(i)]); }
    const c0 = P.reduce((a, p) => a.add(p[0]), new T.Vector3()).divideScalar(P.length), pu = P.reduce((a, p) => p[1] > a[1] ? p : a), ta = P.reduce((a, p) => p[1] < a[1] ? p : a), av = pu[0].clone().sub(ta[0]).normalize(), lt = P.reduce((a, p) => { const d = p[0].clone().sub(c0), k = d.clone().addScaledVector(av, -d.dot(av)); return k.lengthSq() > a.lengthSq() ? k : a; }, new T.Vector3()).normalize(), n = av.clone().cross(lt).normalize(); if (n.y < 0) n.negate();
    const mid = pu[0].clone().add(ta[0]).multiplyScalar(.5), c = new T.PerspectiveCamera(30, W / H, .655, 50); c.position.copy(mid).addScaledVector(n, .75); c.up.copy(av); c.lookAt(mid); c.updateMatrixWorld(); rr.render(s, c);
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); x.drawImage(rr.domElement, 0, 0); const D = x.getImageData(0, 0, W, H).data, lu = (X0, Y0) => { let t = 0; for (let d = -2; d <= 2; d++) { const k = 4 * (Y0 * W + X0 + d); t += D[k + 1]; } return t / 5; }, fondo = (X0, Y0) => { const k = 4 * (Y0 * W + X0); return D[k] > 200 && D[k + 1] < 60 && D[k + 2] > 200; };
    let strisce = 0, piede = 0; for (let i = 0; i < W * H; i++) if (!fondo(i % W, i / W | 0)) piede++; for (let X0 = (W * .42) | 0; X0 < W * .56; X0 += 4) { let lo = 999, hi = -1, su = false, q = 0; for (let Y0 = 0; Y0 < H * .54; Y0++) { if (fondo(X0, Y0)) { lo = 999; hi = -1; su = false; continue; } const v = lu(X0, Y0); if (su) { hi = Math.max(hi, v); if (hi - v >= 30) { q++; su = false; lo = v; } } else { lo = Math.min(lo, v); if (v - lo >= 30) { su = true; hi = v; } } } strisce = Math.max(strisce, q); }
    out.push({ punti: X.count, piede, strisce, img: E0 ? cv.toDataURL('image/jpeg') : 0 }); for (const [o, v] of sp) o.layers.mask = v; for (const [o, v] of vs) o.visible = v; for (const [o, v] of au) o.autoUpdate = v; }
  return out; }, !!E.FOTO);
if (E.FOTO) r.forEach((x, i) => fs.writeFileSync(`${E.FOTO}-${i}.jpg`, Buffer.from(x.img.split(',')[1], 'base64'))); r.forEach(x => { delete x.img; console.log(JSON.stringify(x)); });
await b.close(); srv.close(); const n = r.map(x => x.strisce); console.log(`livelli ${r.length} · strisce ${n.join(' ')}`);
if (r.length < 2 || r.some(x => x.piede < 20000)) { console.log('❌ NON GIUDICATO'); process.exit(1); }
if (ROSSO) { const ok = Math.max(...n) <= 4; console.log(ok ? '✅ ROSSO come atteso: scarpino senza lacci' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = Math.min(...n) >= 6; console.log(ok ? '✅ PASS lacci-1842' : '❌ FAIL lacci-1842'); process.exit(ok ? 0 : 1);
