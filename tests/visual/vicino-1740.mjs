#!/usr/bin/env node
/* [giro 1740 · PO-1967 «migliora tutti i dettagli 3D»] SONDA (non guardiano): I CORPI DA VICINO, sotto le luci vere della scena.
   Telefono di Antonio (384x758). Scena = gi<n> (highlight forzato, fermo in lettura), esito<n> (dopo l'esito riuscito) o coppa (premiazione).
   Per ogni inquadratura: chi (eroe, comp, avv, gk, arb, pal, cap = chi porta la fascia: 0 nostro, 1 loro), angolo rispetto al viso, distanza, quota dell'occhio e del bersaglio.
   Uso: node vicino-1740.mjs <scena> [cartella]   CPM_TOD=day   FLAG=__CPM_X,__CPM_Y   SHOTS='[["eroe",0,1.0,1.6,1.6]]'   VIEW=412x915   KIT=stripes,hoops (motivi casa,ospiti) */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = process.argv[2] || 'gi0', OUT = process.argv[3] || 'out/vicino-1740/' + SC; fs.mkdirSync(OUT, { recursive: true });
const FLAG = (E.FLAG || '').split(',').filter(Boolean), [VW, VH] = (E.VIEW || '384x758').split('x').map(Number);
const SHOTS = E.SHOTS ? JSON.parse(E.SHOTS) : [['eroe', 0, .75, 1.68, 1.66], ['eroe', 80, .75, 1.68, 1.66], ['eroe', 25, 1.7, 1.4, 1.2], ['eroe', 180, 1.7, 1.4, 1.2], ['eroe', 30, 1.5, .6, .4], ['comp', 0, .75, 1.68, 1.66], ['comp', 25, 1.7, 1.4, 1.2], ['avv', 20, 1.7, 1.4, 1.2], ['gk', 15, 1.9, 1.3, 1.1], ['arb', 15, 1.9, 1.3, 1.1], ['pal', 0, .9, .5, .15]];
const srv = await startServer(), b = await launchBrowser();
const prepara = p => p.addInitScript(([f, tod, kit]) => { if (kit) window.__CPM_KITPAT061 = { home: kit[0], away: kit[1] }; window.__CPM_GLB = true; window.__CPM_CER_HOLD = 1; window.__CPM_TOD = tod; const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const O = T.WebGLRenderer; const N = function (o) { const rr = new O(o); const r0 = rr.render.bind(rr); rr.render = (s, c) => { if (s && s.isScene && c && c.isPerspectiveCamera) { window.__RR = rr; window.__SC = s; window.__CAM = c; } return r0(s, c); }; return rr; }; N.prototype = O.prototype; T.WebGLRenderer = N; }, 5); for (const k of f) window[k] = 1; }, [FLAG, E.CPM_TOD || 'day', E.KIT ? E.KIT.split(',') : null]);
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
await page.screenshot({ path: OUT + '/vera.jpg', type: 'jpeg', quality: 90 });
const r = await page.evaluate(SHOTS => { const T = THREE, A = window.__CPM_AV1029(), rr = window.__RR, s = window.__SC, W = rr.domElement.width, H = rr.domElement.height; window.__CPM_FROZEN = true;
  const vis = x => { for (let y = x; y; y = y.parent) if (!y.visible) return false; return true; }, out = [];
  const U = A.filter(a => a && a.root && a.proc && vis(a.root)); const info = U.map(a => ({ n: a.proc._num, h: !!a.proc._isHero, k: Object.keys(a.proc).filter(k => /gk|team|home|side|ref/i.test(k)).map(k => k + ':' + String(a.proc[k]).slice(0, 12)).join(' '), pr: Object.keys(a).slice(0, 60).join(',') }));
  const er = U.find(a => a._isHero), M = U.filter(a => !a._isHero && !a._isGk && !a._isRef);
  const by = { eroe: [er], comp: M.filter(a => er && a._team === er._team), avv: M.filter(a => er && a._team !== er._team), gk: U.filter(a => a._isGk), arb: U.filter(a => a._isRef), cap: A.filter(a => a && a.root && a.proc && a.proc._cap1748) };
  for (const [chi, ang, d, hy, ty, k = 0, osso] of SHOTS) { let p, fw = new T.Vector3(0, 0, 1);
    if (chi === 'pal') { let bl = null; s.traverse(o => { if (!bl && o.isMesh && o.geometry && o.geometry.type === 'SphereGeometry' && (o.name === 'pallone' || (o.material && o.material.map && o.geometry.parameters.radius < .4)) && vis(o)) bl = o; }); if (!bl) { out.push(null); continue; } p = bl.getWorldPosition(new T.Vector3()); p.y -= .15; }
    else { const a = by[chi][k]; if (!a) { out.push(null); continue; } let hd = null; a.root.traverse(o => { if (!hd && o.isBone && /^pelvis$/i.test(o.name)) hd = o; }); p = (hd || a.root).getWorldPosition(new T.Vector3()); p.y = a.root.getWorldPosition(new T.Vector3()).y; fw.applyQuaternion(a.root.getWorldQuaternion(new T.Quaternion())); fw.y = 0; fw.normalize();
      if (chi === 'cap') { for (let y = a.root; y; y = y.parent) y.visible = true; let viv = 0; a.root.traverse(o => { if (o.isSkinnedMesh && vis(o)) viv++; }); if (!viv) { const L = []; a.root.traverse(o => { if (o.isSkinnedMesh && o.geometry.index) L.push(o); }); const cima = L.length && L[L.length - 1]; for (let y = cima; y && y !== a.root; y = y.parent) { y.visible = true; if (y !== cima) for (const q of y.children) if (q.isSkinnedMesh) q.visible = true; } } a.root.updateMatrixWorld(true); }/* chi porta la fascia puo' essere fuori quadro, quindi spento */
      if (osso) { let b = null; a.root.traverse(o => { if (!b && o.isSkinnedMesh && vis(o)) b = o.skeleton.bones.find(q => new RegExp(osso, 'i').test(q.name)) || null; }); if (b) p = b.getWorldPosition(new T.Vector3()); } }
    fw.applyAxisAngle(new T.Vector3(0, 1, 0), ang * Math.PI / 180); const c = new T.PerspectiveCamera(32, W / H, .03, 300); c.position.copy(p).addScaledVector(fw, d); c.position.y = p.y + hy; c.lookAt(p.x, p.y + ty, p.z); c.updateMatrixWorld(); rr.render(s, c); out.push(rr.domElement.toDataURL('image/jpeg', .93)); }
  return { out, info, gr: Object.entries(by).map(([c, l]) => c + ':' + l.length), W, H }; }, SHOTS);
r.out.forEach((u, i) => { if (u) fs.writeFileSync(`${OUT}/${String(i).padStart(2, '0')}-${SHOTS[i][0]}.jpg`, Buffer.from(u.split(',')[1], 'base64')); });
console.log(SC, r.W + 'x' + r.H, 'gruppi', r.gr.join(' | ')); if (E.VAR) console.log(JSON.stringify(await page.evaluate(k => window[k] || null, E.VAR))); if (E.INFO) console.log(JSON.stringify(r.info.slice(0, 3)));
await b.close(); srv.close();
