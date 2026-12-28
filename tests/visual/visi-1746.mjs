#!/usr/bin/env node
/* [giro 1746 · PO-1973 «migliora tutti i dettagli 3D»] GUARDIANO: VISI E BRACCIA DEI COMPAGNI SENZA TAGLI (telefono 384x758, scena gi30 in lettura, corpi accesi).
   Nei corpi alleggeriti che stanno in scena, posa di partenza:
   taglio = metri di bordo aperto su testa e collo (sopra 1,50 m: piu' giu' il collo e' tagliato apposta sotto la maglia, giro 1740) e sulle braccia (fra gomito e polso, |x| 0,40-0,51, poi c'e' la giunta con la mano del giro 1747; sopra il taglio e' voluto, sotto la manica). Verde <= 0,06 testa, 0,06 braccia
   luce   = coppie di vertici nello stesso punto con la normale girata di oltre 14 gradi (la riga a meta' fronte). Verde <= 1 (dal giro 1749: ce n'e' una anche nel corpo dell'eroe, da cui i leggeri nascono)
   Rosso CPM_STRAPPA=1 (dal giro 1749). */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const E = process.env, SC = 'gi30', FLAG = (E.FL || '').split(',').filter(Boolean), ROSSO = E.CPM_STRAPPA === '1', [VW, VH] = [384, 758];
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
await sleep(+(E.CPM_ATTESA || 9000)); if (ROSSO) await (await import('./lib/strappa-1749.mjs')).strappa(page);
const r = await page.evaluate(rosso => { const viva = o => { for (let q = o; q; q = q.parent) if (!q.visible) return false; return true; }, F = {}, nomi = {};
  for (const a of window.__CPM_AV1029().filter(a => a && a.root && viva(a.root))) a.root.traverse(m => { if (!m.isSkinnedMesh || !viva(m) || F[m.geometry.uuid]) return; const n = (m.material.userData && m.material.userData.base225) || (/^KorwardNativeHair_/.test(m.material.name) ? 'Material.002' : m.material.name); nomi[m.material.name] = 1; if (n !== 'Material.001' && n !== 'Material.002') return;
    const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, I = g.index, id = new Map(), W = [], E = new Map(), viso = n === 'Material.002'; if (P.count > (rosso ? 1e6 : viso ? 4000 : 1400)) return;
    for (let i = 0; i < P.count; i++) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map(v => Math.round(v * 1e4)).join(); if (!id.has(k)) id.set(k, []); W[i] = id.get(k); W[i].push(i); }
    for (let t = 0; t < I.count; t++) { const i = I.getX(t), j = I.getX(t % 3 === 2 ? t - 2 : t + 1); if (W[i] !== W[j]) { const k = [W[i][0], W[j][0]].sort((a, b) => a - b).join('_'); E.set(k, E.has(k) ? 0 : [i, j]); } }
    const z = i => viso ? P.getY(i) > 1.50 : Math.abs(P.getX(i)) > .40 && Math.abs(P.getX(i)) < .51; let l = 0, luce = 0;
    for (const e of E.values()) { if (!e) continue; const [i, j] = e; if (!z(i) || !z(j)) continue; l += Math.hypot(P.getX(i) - P.getX(j), P.getY(i) - P.getY(j), P.getZ(i) - P.getZ(j)); }
    for (const L of id.values()) if (L.length > 1 && z(L[0])) { let d = 1; for (const j of L) d = Math.min(d, N.getX(L[0]) * N.getX(j) + N.getY(L[0]) * N.getY(j) + N.getZ(L[0]) * N.getZ(j)); if (d < .97) luce++; }
    F[g.uuid] = { viso, v: P.count, l: +l.toFixed(3), luce }; });
  return { F: Object.values(F), nomi: Object.keys(nomi) }; });
if (E.FOTO) await page.screenshot({ path: E.FOTO });
await b.close(); srv.close();
const T = r.F.filter(x => x.viso), B = r.F.filter(x => !x.viso);
if (T.length < 2 || B.length < 4) { console.log('❌ NON GIUDICATO', JSON.stringify(r)); process.exit(1); }
const mt = Math.max(...T.map(x => x.l)), mb = Math.max(...B.map(x => x.l)), lu = r.F.reduce((a, x) => a + x.luce, 0);
console.log(`taglio testa ${mt} m · braccia ${mb} m · punti con luce spezzata ${lu} · ${r.F.map(x => (x.viso ? 'testa ' : 'braccio ') + x.v + ':' + x.l + '/' + x.luce).join(' · ')}`);
const ok = ROSSO ? mt > .5 && mb > .2 /* zona accorciata dal giro 1747: 0,246 m contro 0 del verde */ && lu > 5 : mt <= .06 && mb <= .06 && lu <= 1;
console.log(ROSSO ? (ok ? '✅ ROSSO come atteso' : '❌ il rosso non riproduce') : (ok ? '✅ PASS visi-1746' : '❌ FAIL visi-1746')); process.exit(ok ? 0 : 1);
