#!/usr/bin/env node
/* [giro 2323 · PO-2550 · priorita' PO 25/12 «la fluidita' dei movimenti (braccia, gambe, ecc)»] GUARDIANO «le braccia del portiere non scattano in tuffi e prese».
   Corpi accesi, passo fisso di 1/60 s, ossa lette nel fotogramma disegnato. Scatto = omero, avambraccio o mano che in UN fotogramma gira oltre 20 gradi e oltre 10
   piu' del fotogramma prima e di quello dopo. Somma sulle quattro scene: verde <= 3, rosso (__CPM_NO_G2323) >= 8. E le mani devono arrivare sul pallone (la piu' lontana
   entro 0,35 u in almeno un fotogramma; sull'uscita di pugno del giro 2404 (gi50) il pallone tocca il pugno chiuso, non il palmo, e riparte: vale la soglia di pugni-2404, 0,60). Scena non giudicata = rosso (una ripetizione). CPM_BRACCIO=verde|rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = [{ g: 0, o: 'fail', k: 'saved', n: 'Id' }, { g: 55, o: 'fail', k: 'saved', n: 'Id' }, { g: 50, o: 'fail', k: 'saved', n: 'Id', pugni: 1 }, { g: 8, o: 'fail', k: 'saved', n: 'Id' }];
const ROSSI = ['__CPM_NO_G2323'];
const srv = await startServer(), b = await launchBrowser();

async function scena(c, rosso) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; for (const x of f) window[x] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2323; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M && S.isScene ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, rosso ? ROSSI : []);
  const { page } = await apriPartita780(b, srv.address().port, { name: c.n }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(c => {
      window.__CPM_FORCE_OUTCOME = c.o; window.__CPM_FORCE_KIND = c.k || undefined;
      window.__M2323 = { r: 0, ch: 0, fr: [], names: null, tick(S) {
        const M = this, ph = window.__CPM_PHASE(); if (!/^hl_/.test(ph)) return; window.__CPM_DT60 = 1; if (ph === 'hl_result') M.r++; if (ph === 'hl_choose') M.ch++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return; S.updateMatrixWorld(true);
        let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const bs = os.filter(o => /^(pelvis|(upperarm|lowerarm|hand|clavicle)_[lr])$/.test(o.name)); if (!M.names) M.names = bs.map(o => o.name);
        const e = bs.find(o => o.name === 'pelvis').matrixWorld.elements, q = new window.THREE.Quaternion();
        const V = new window.THREE.Vector3(), mn = ['hand_l', 'hand_r'].map(n => { os.find(z => z.name === n).getWorldPosition(V); return V.toArray(); }); let pb = null;
        S.traverse(o => { if (!pb && o.isMesh && o.visible && o.geometry && o.geometry.type === 'SphereGeometry') { const r = o.geometry.parameters.radius; if (r > 0.1 && r < 0.35) pb = o.getWorldPosition(new window.THREE.Vector3()).toArray(); } });
        M.fr.push({ ph, mn, pb, g: av._gName || '', ry: av.root.rotation.y, p: [e[12], e[13], e[14]], q: bs.map(o => { q.copy(o.quaternion).normalize(); return [q.x, q.y, q.z, q.w]; }) }); } };
      window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(c.g, true);
    }, c);
    const t0 = Date.now();
    while (Date.now() - t0 < 170000) { await sleep(350);
      const s = await page.evaluate(() => { const f = window.__CPM_PHASE(), M = window.__M2323; if (f === 'hl_result') window.__R2323 = 1; if (!window.__R2323 && f === 'hl_choose' && M.ch >= 60) window.__CPM_RESOLVE(0); return { f, r: M.r }; });
      if (s.f !== 'hl_choose' && s.f !== 'hl_result') await page.mouse.click(200, 470).catch(() => {}); if (s.r > 600 || (s.f === 'playing' && s.r > 30)) break; }
    const m = await page.evaluate(() => ({ N: __M2323.names, F: __M2323.fr, err: __M2323.err }));
    return misura(m.N, m.F, m.err, c.pugni);
  } catch (e) { return { err: String(e).slice(0, 160) }; } finally { await page.close().catch(() => {}); }
}
function misura(N, F, err, pugni) {
  if (!N || F.length < 150) return { err: err || 'pochi fotogrammi ' + (F && F.length) };
  const w = (i, k) => { const q = F[i].q[k], p = F[i - 1].q[k]; return 2 * Math.acos(Math.min(1, Math.abs(q[0] * p[0] + q[1] * p[1] + q[2] * p[2] + q[3] * p[3]))) * 57.2958; };
  const rs = F.findIndex(f => f.ph === 'hl_result'), BR = N.map((n, i) => /arm|hand/.test(n) ? i : -1).filter(i => i >= 0);
  if (rs < 40 || F.length < rs + 300 || !F.slice(rs).some(f => /dive|catch|block/.test(f.g))) return { err: `gesto non visto (esito ${rs}, fotogrammi ${F.length})` };
  let A = 0, B = 0; for (const k of BR) for (let i = rs + 1; i < F.length - 1; i++) { const a = w(i, k); if (a > B) B = a; if (a > 20 && a - Math.max(w(i - 1, k), w(i + 1, k)) > 10) A++; }
  const D = F.slice(rs).map(f => f.pb ? Math.max(...f.mn.map(h => Math.hypot(h[0] - f.pb[0], h[1] - f.pb[1], h[2] - f.pb[2]))) : 9);
  const C = Math.min(...D); return { A, B, C, fuori: C > (pugni ? 0.6 : 0.35) };
}
const braccio = async rosso => { const o = [], q = CASI.slice(); await Promise.all([0, 1].map(async () => { while (q.length) { const c = q.shift(); let x = await scena(c, rosso); if (x.err) x = await scena(c, rosso);/* una ripetizione */
  o.push(x); console.log(`  ${rosso ? 'rosso' : 'verde'} gi${c.g}: ${x.err ? 'NON GIUDICATA ' + x.err : 'scatti ' + x.A + ' · massimo ' + x.B.toFixed(1) + ' gradi · mani-pallone ' + x.C.toFixed(2)}`); } }));
  if (o.some(x => x.err)) return null; return { A: o.reduce((s, x) => s + x.A, 0), B: Math.max(...o.map(x => x.B)), C: Math.max(...o.map(x => x.C)), fuori: o.some(x => x.fuori) }; };
const solo = process.env.CPM_BRACCIO || '', motivi = [];
for (const r of [false, true]) { if (solo && solo !== (r ? 'rosso' : 'verde')) continue; const m = await braccio(r); const nome = r ? 'rosso' : 'verde';
  if (!m) { motivi.push(`braccio ${nome} non giudicato`); continue; }
  console.log(`${nome.toUpperCase()}: scatti ${m.A} · massimo ${m.B.toFixed(1)} · mani-pallone ${m.C.toFixed(2)}`);
  if (r ? m.A < 8 : m.A > 3) motivi.push(`${nome}: scatti ${m.A} (soglia ${r ? '>= 8' : '<= 3'})`);
  if (!r && m.fuori) motivi.push(`verde: mani a ${m.C.toFixed(2)} u dal pallone (soglia 0,35; di pugno 0,60)`); }
await b.close(); srv.close();
console.log(motivi.length ? '❌ braccia-portiere-2323: ' + motivi.join(' | ') : '✅ braccia-portiere-2323');
process.exit(motivi.length ? 1 : 0);
