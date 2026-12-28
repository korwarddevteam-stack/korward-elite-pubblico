#!/usr/bin/env node
/* [giro 1747 · PO-1974 «migliora tutti i dettagli 3D»] GUARDIANO: LE DITA DEI COMPAGNI (telefono 384x758, scena gi30 in lettura, corpi accesi).
   Per ogni braccio dei corpi in scena: scheggia = lato piu' lungo medio (pesato per area) dei triangoli dalle nocche in giu' (|x| > 0,60): un dito fatto di pochi triangoli lunghi non si piega. Misurato 40 (corpo medio) contro 66 (leggero di prima): verde <= 45 mm su tutti
   giunta = distanza massima fra il bordo del polso vecchio e la mano nuova. Verde <= 1 punto dello schermo (e mai oltre 6 mm).  peso = triangoli del braccio leggero. Verde <= 1250
   [giro 3161] Dal giro 2113 le braccia dei modelli sono rifatte da quella dell'eroe (scelta di quel giro, +114 triangoli il leggero): 1188 triangoli e giunta 4,7 mm contro i vecchi
   720 e 4. Il tetto segue i modelli nuovi; la giunta si giudica per quanto si vede, perche' il corpo leggero sta lontano dalla camera
   Rosso FL=__CPM_NO_G1747. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = FLAG.includes('__CPM_NO_G1747'), [VW, VH] = [384, 758];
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
const r = await page.evaluate(() => { const T = window.THREE, viva = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, F = {}, C = window.__CAM, pxm = a => { const p = a.root.getWorldPosition(new T.Vector3()), s = a.root.getWorldScale(new T.Vector3()).y; return s * window.__RR.domElement.height / 2 / Math.tan(C.getEffectiveFOV() * Math.PI / 360) / Math.max(.1, C.position.distanceTo(p)); };/* punti dello schermo per un metro di quel corpo */
  for (const a of window.__CPM_AV1029().filter(a => a && a.root && viva(a.root))) for (const R of [a.root, ...Object.values(a._cgLodVariants || {}).map(v => v.visualRoot)])/* [giro 3284] anche le forme non in uso: con pochi corpi nel quadro nessuno montava la leggera e il controllo restava non giudicato */ R.traverse(m => { if (!m.isSkinnedMesh || (R === a.root && !viva(m)) || (F[m.geometry.uuid] && !(F[m.geometry.uuid].pxm = Math.max(F[m.geometry.uuid].pxm, pxm(a))))) return; if (F[m.geometry.uuid]) return; const n = (m.material.userData && m.material.userData.base225) || m.material.name; if (n !== 'Material.001') return;
    const g = m.geometry, P = g.attributes.position, I = g.index, V = i => new T.Vector3(P.getX(i), P.getY(i), P.getZ(i)), M = g.userData.mani1747; let area = 0, lung = 0; const nuova = [], bordo = new Set();
    for (let t = 0; t < I.count; t += 3) { const q = [I.getX(t), I.getX(t + 1), I.getX(t + 2)]; if (q.reduce((s, i) => s + Math.abs(P.getX(i)), 0) / 3 > .60) { const v = q.map(V), ar = new T.Triangle(...v).getArea(), l = Math.max(v[0].distanceTo(v[1]), v[1].distanceTo(v[2]), v[2].distanceTo(v[0])); area += ar; lung += ar * l; } if (M) { if (q[0] >= M.mano) nuova.push(new T.Triangle(...q.map(V))); else for (const i of q) if (Math.abs(Math.abs(P.getX(i)) - .525) < 1e-4) bordo.add(i); } }
    let giunta = 0; const c = new T.Vector3(); for (const i of bordo) { const p = V(i); let d = 9; for (const t of nuova) { t.closestPointToPoint(p, c); d = Math.min(d, c.distanceTo(p)); } giunta = Math.max(giunta, d); }
    F[g.uuid] = { tri: I.count / 3, scheggia: +(1000 * lung / area).toFixed(1), bordo: bordo.size, giunta: +(giunta * 1000).toFixed(1), leggero: !!M, pxm: pxm(a) }; });
  return Object.values(F); });
if (E.FOTO) await page.screenshot({ path: E.FOTO });
await b.close(); srv.close();
console.log(JSON.stringify(r)); const L = r.filter(x => x.leggero);
if ((!ROSSO && L.length < 2) || r.length < 4 || (!ROSSO && L.some(x => x.bordo < 8))) { console.log('❌ NON GIUDICATO: nessun corpo leggero in scena'); process.exit(1); }
const md = Math.max(...r.map(x => x.scheggia)), mg = Math.max(0, ...L.map(x => x.giunta)), px = Math.max(0, ...L.map(x => x.giunta * x.pxm / 1000));
console.log(`dita, lato medio ${md} mm · giunta ${mg} mm = ${px.toFixed(2)} punti dello schermo · braccio leggero ${Math.max(...L.map(x => x.tri))} triangoli`);
const ok = ROSSO ? md > 50 /* misurato 57 sul corpo rifatto al giro 1749 */ : md <= 45 && mg <= 6 && px <= 1 && Math.max(...L.map(x => x.tri)) <= 1250;
console.log(ROSSO ? (ok ? '✅ ROSSO come atteso' : '❌ il rosso non riproduce') : (ok ? '✅ PASS mani-1747' : '❌ FAIL mani-1747')); process.exit(ok ? 0 : 1);
