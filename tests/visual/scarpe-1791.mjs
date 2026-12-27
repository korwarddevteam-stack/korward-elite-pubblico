#!/usr/bin/env node
/* [giro 1791 · PO-2018 «migliora tutti i dettagli 3D»] GUARDIANO: SCARPINI DI COLORI DIVERSI, SENZA IL BAFFO DEL MODELLO (telefono 384x758, gi30, corpi accesi).
   Si disegna un corpo alla volta (fino a 10 di movimento), lo scarpino sinistro da fuori:
   colori = tinte diverse viste sulla punta del piede: verde >= 4, rosso 1 (tutti bianchi)
   baffo  = punti dorati sul fianco di uno scarpino bianco (quota dei punti di scarpa): verde <= 0,2%, rosso >= 1,5%
   Rosso FL=__CPM_NO_G1791. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1791'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(E0 => { const T = window.THREE, rr = window.__RR, s = window.__SC, A = window.__CPM_AV1029().filter(a => a && a.root && a.proc && !a._isRef && !a.proc._isGk && a.proc._num > 0).slice(0, 10), W = rr.domElement.width, H = rr.domElement.height;
  const vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, out = [], bg = s.background; s.background = new T.Color(0x00ffff);
  for (const a of A) { const L = []; for (let y = a.root; y; y = y.parent) y.visible = true; a.root.traverse(o => { if (o.isSkinnedMesh) L.push(o); }); if (!L.some(vis)) for (let y = L[L.length - 1]; y && y !== a.root; y = y.parent) { y.visible = true; for (const q of y.parent.children) if (q.isSkinnedMesh) q.visible = true; }
    a.root.updateMatrixWorld(true); const mio = new Set(), spenti = []; a.root.traverse(o => mio.add(o)); s.traverse(o => { if ((o.isMesh || o.isSprite || o.isPoints || o.isLine) && !mio.has(o)) { spenti.push([o, o.layers.mask]); o.layers.disableAll(); } });
    /* resta solo la gamba sinistra */ a.root.traverse(o => { if (o.isMesh && !(o.isSkinnedMesh && o.material && o.material.name === 'HyperLegLeft')) { spenti.push([o, o.layers.mask]); o.layers.disableAll(); } });
    const g = L.find(o => vis(o) && o.material && o.material.name === 'HyperLegLeft'); if (!g) continue; g.skeleton.update(); const P = g.geometry.attributes.position, mondo = i => g.boneTransform(i, new T.Vector3()).applyMatrix4(g.matrixWorld);
    /* punti della scarpa nella posa di partenza: punta, calcagno, fianco esterno davanti */ let ip = 0, ic = 0; const S = []; for (let i = 0; i < P.count; i++) if (P.getY(i) < .06) S.push(i); for (const i of S) { if (P.getZ(i) > P.getZ(ip) || P.getY(ip) >= .06) ip = i; if (P.getZ(i) < P.getZ(ic) || P.getY(ic) >= .06) ic = i; }
    const punta = mondo(ip), cav = mondo(ic), fw = punta.clone().sub(cav).normalize(), seg = Math.sign(P.getX(ip)), es = S.filter(i => P.getY(i) > .03 && P.getZ(i) > -.03 && P.getZ(i) < .05).sort((x, y) => seg * (P.getX(y) - P.getX(x)))[0], fianco = mondo(es), fuori = fianco.clone().sub(punta.clone().lerp(cav, .5)); fuori.addScaledVector(fw, -fuori.dot(fw)); fuori.y = 0; fuori.normalize();
    const c = new T.PerspectiveCamera(24, W / H, .03, 300), m = cav.clone().lerp(punta, .5); c.position.copy(m).addScaledVector(fuori, .9); c.position.y += .12; c.lookAt(m); c.updateMatrixWorld(); rr.render(s, c); const k = document.createElement('canvas'); k.width = W; k.height = H; const x = k.getContext('2d'); x.drawImage(rr.domElement, 0, 0); const D = x.getImageData(0, 0, W, H).data;
    const px = p => { const v = p.clone().project(c); return [Math.round((v.x + 1) / 2 * W), Math.round((1 - v.y) / 2 * H)]; }, q = px(fianco), n = [0, 0, 0]; let t = 0; for (let dy = -6; dy <= 6; dy++) for (let dx = -6; dx <= 6; dx++) { const o = 4 * ((q[1] + dy) * W + q[0] + dx); if (D[o + 1] > 200 && D[o + 2] > 200 && D[o] < 60) continue; n[0] += D[o]; n[1] += D[o + 1]; n[2] += D[o + 2]; t++; }
    const yb = px(cav.clone().add(new T.Vector3(0, .075, 0)))[1]; let oro = 0, tot = 0; for (let y = yb; y < H; y++) for (let X = 0; X < W; X++) { const o = 4 * (y * W + X), R = D[o], G = D[o + 1], B = D[o + 2]; if (R < 60 && G > 200 && B > 200) continue; tot++; if (R > 90 && R - B > 45 && R - G > 12 && R - G < 0.62 * (R - B)) oro++; }
    out.push({ num: a.proc._num, rgb: t ? n.map(v => Math.round(v / t)) : null, img: E0 ? k.toDataURL('image/jpeg') : 0, oro: +(100 * oro / Math.max(1, tot)).toFixed(2), tot }); for (const [o, g] of spenti) o.layers.mask = g; }
  s.background = bg; return out; }, !!E.FOTO);
if (E.FOTO) r.forEach((x, i) => fs.writeFileSync(`${E.FOTO}-${i}.jpg`, Buffer.from(x.img.split(',')[1], 'base64'))); r.forEach(x => delete x.img);
await b.close(); srv.close(); for (const x of r) console.log(JSON.stringify(x));
const V = r.filter(x => x.rgb && x.tot > 3000), tinte = []; for (const x of V) { const M = Math.max(...x.rgb), k = x.rgb.map(v => v / Math.max(1, M)), t = M < 75 ? [-1, 0, 0] : k; if (!tinte.some(q => Math.hypot(q[0] - t[0], q[1] - t[1], q[2] - t[2]) < .22)) tinte.push(t); }
const bianchi = V.filter(x => { const M = Math.max(...x.rgb); return M > 110 && (M - Math.min(...x.rgb)) / M < .18; }), oro = bianchi.length ? Math.max(...bianchi.map(x => x.oro)) : null;
console.log(`corpi ${V.length} · tinte ${tinte.length} · scarpini bianchi ${bianchi.length} · baffo massimo ${oro}%`);
if (V.length < 8 || oro == null) { console.log('❌ NON GIUDICATO'); process.exit(1); }
if (ROSSO) { const ok = tinte.length === 1 && oro >= 1.5; console.log(ok ? '✅ ROSSO come atteso: tutti bianchi col baffo' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const ok = tinte.length >= 4 && oro <= 0.2; console.log(ok ? '✅ PASS scarpe-1791' : '❌ FAIL scarpe-1791'); process.exit(ok ? 0 : 1);
