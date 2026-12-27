#!/usr/bin/env node
/* [giro 1748 · PO-1975 «migliora tutti i dettagli 3D»] GUARDIANO: LA FASCIA DA CAPITANO (telefono 384x758, scena gi30 in lettura, corpi accesi).
   uno    = in ogni squadra la porta uno solo, e il colore stacca dalla maglia e dal secondo colore (almeno 90 su 441)
   pixel  = primo piano del braccio sinistro di ognuno dei due: quota dello schermo che cambia disegnando il corpo con e senza la fascia (il materiale di un compagno). Verde >= 4%
   Rosso FL=__CPM_NO_G1748: nessuno la porta. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1748'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(() => { const T = window.THREE, rr = window.__RR, s = window.__SC, A = window.__CPM_AV1029().filter(a => a && a.root && a.proc && !a._isRef), cap = A.filter(a => a.proc._cap1748), vis = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; };
  const out = [], W = rr.domElement.width, H = rr.domElement.height, eroe = A.find(a => a._isHero || a.proc._isHero), foto = (p, fw) => { const c = new T.PerspectiveCamera(32, W / H, .03, 300); c.position.copy(p).addScaledVector(fw, .7); c.lookAt(p); c.updateMatrixWorld(); rr.render(s, c); const k = document.createElement('canvas'); k.width = 200; k.height = Math.round(200 * H / W); const x = k.getContext('2d'); x.drawImage(rr.domElement, 0, 0, k.width, k.height); return x.getImageData(0, 0, k.width, k.height).data; };
  for (const a of cap) { for (let y = a.root; y; y = y.parent) y.visible = true; const M = []; a.root.traverse(o => { if (o.isSkinnedMesh && o.material && o.material.name === 'HyperShirt') M.push(o); }); if (!M.some(vis)) for (let y = M[M.length - 1]; y && y !== a.root; y = y.parent) { y.visible = true; for (const q of y.parent.children) if (q.isSkinnedMesh) q.visible = true; }
    a.root.updateMatrixWorld(true); const m = M.find(vis), b = m && m.skeleton.bones.find(q => /^upperarm_l$/i.test(q.name)); if (!b) { out.push({ err: 1 }); continue; } const p = b.getWorldPosition(new T.Vector3()), fw = new T.Vector3(0, 0, 1).applyQuaternion(a.root.getWorldQuaternion(new T.Quaternion())); fw.y = 0; fw.normalize().applyAxisAngle(new T.Vector3(0, 1, 0), 80 * Math.PI / 180);
    let q = null; for (const o of A) if (!q && o !== a && !o.proc._isGk && (o._team || 'home') === (a._team || 'home') && !o.proc._cap1748) o.root.traverse(z => { if (!q && z.isSkinnedMesh && z.material && z.material.name === 'HyperShirt' && z.geometry === m.geometry) q = z.material; });
    const con = foto(p, fw), mio = m.material; let n = 0; if (q) { m.material = q; const sen = foto(p, fw); m.material = mio; for (let i = 0; i < con.length; i += 4) if (Math.abs(con[i] - sen[i]) + Math.abs(con[i + 1] - sen[i + 1]) + Math.abs(con[i + 2] - sen[i + 2]) > 60) n++; }
    out.push({ lato: a._team || (a.proc._isHero ? 'home' : '?'), nome: a.proc._nf, pix: +(400 * n / con.length).toFixed(1), senza: !!q }); }
  return { out, col: window.__CPM_FASCIA1748 || [], nostri: A.filter(a => (a._team || 'home') === 'home').length }; });
if (E.FOTO) await page.screenshot({ path: E.FOTO });
await b.close(); srv.close(); console.log(JSON.stringify(r));
if (ROSSO) { const ok = r.out.length === 0 && r.nostri >= 8; console.log(ok ? '✅ ROSSO come atteso: nessuno porta la fascia' : '❌ il rosso non riproduce'); process.exit(ok ? 0 : 1); }
const L = r.out, uno = L.length === 2 && new Set(L.map(x => x.lato)).size === 2, st = r.col.length ? Math.min(...r.col.map(x => x.stacco)) : 0, px = L.length ? Math.min(...L.map(x => x.pix || 0)) : 0;
console.log(`capitani ${L.map(x => x.lato + ' ' + x.nome).join(' · ')} · stacco minimo ${st} · pixel minimi ${px}%`);
const ok = uno && st >= 90 && px >= 4 && L.every(x => x.senza); console.log(ok ? '✅ PASS fascia-1748' : '❌ FAIL fascia-1748'); process.exit(ok ? 0 : 1);
