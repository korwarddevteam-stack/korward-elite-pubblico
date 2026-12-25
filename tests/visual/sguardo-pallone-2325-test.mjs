// [giro 2325] La testa segue il pallone. Corpi accesi, scene vere, passo fisso 1/60: per ogni corpo nel quadro a meno di 30 u, senza gesto, non portiere,
// col pallone a piu' di 3,5 u e davanti (entro 60 gradi dal busto), fino a 200 fotogrammi dopo l'esito, si misura sui fotogrammi DISEGNATI l'angolo di
// lato fra sguardo e pallone. Mediana: verde <= 10, rosso (__CPM_NO_G2325) >= 15 (misurati 1,9 e 20,3). Limite umano: testa mai oltre 75 gradi dal busto nel verde, e mai oltre
// 14 gradi in un fotogramma. Meno di 60 letture = non giudicato = rosso (una ripetizione).
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = [[72, 'fail', 'If'], [97, 'fail', 'Id'], [31, 'fail', 'Id']].map(([g, o, n]) => ({ g, o, n })), ROSSI = ['__CPM_NO_G2325'];
const srv = await startServer(), b = await launchBrowser();

async function scena(c, rosso) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; for (const x of f) window[x] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv); const R = T.WebGLRenderer;
      const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2325; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S, C); } catch (e) { M.err = String(e); } } return M && S.isScene ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, rosso ? ROSSI : []);
  const { page } = await apriPartita780(b, srv.address().port, { name: c.n }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(c => {
      window.__CPM_FORCE_OUTCOME = c.o; window.__CPM_FORCE_KIND = c.k || undefined;
      window.__M2325 = { r: 0, ch: 0, fr: [], names: null, tick(S, C) {
        const M = this, ph = window.__CPM_PHASE(); if (!/^hl_/.test(ph)) return; window.__CPM_DT60 = 1; if (ph === 'hl_result') M.r++; if (ph === 'hl_choose') M.ch++;
        S.updateMatrixWorld(true);C.updateMatrixWorld(true);const A=window.__CPM_AV1029().filter(a=>a&&a.proc&&a.root&&a.root.visible);
        const T=window.THREE;let bp=null;S.traverse(o=>{if(!bp&&o.isMesh&&o.visible&&o.geometry&&o.geometry.type==='SphereGeometry'){const r=o.geometry.parameters.radius;if(r>0.1&&r<0.35)bp=o.getWorldPosition(new T.Vector3());}});
        M.n=(M.n|0)+1;if(!bp)return;const nq=q=>q.normalize();for(const av of A){const R=av.visualRoot||av.root;let sm=null;R.traverseVisible(o=>{if(!sm&&o.isSkinnedMesh&&o.skeleton&&o.skeleton.bones.some(b=>b.name==='head'))sm=o;});if(!sm)continue;const bi=sm.skeleton.bones.findIndex(b=>b.name==='head'),h=sm.skeleton.bones[bi];
          const hp=h.getWorldPosition(new T.Vector3()),v=hp.clone().project(C),d=C.position.distanceTo(hp);if(!(Math.abs(v.x)<1&&Math.abs(v.y)<1&&v.z<1&&d<30))continue;
          const P=new T.Vector3(),qb=new T.Quaternion(),X=new T.Vector3(),r=new T.Quaternion(),m=new T.Quaternion(),a=new T.Quaternion();sm.skeleton.boneInverses[bi].clone().invert().premultiply(sm.bindMatrix).decompose(P,qb,X);av.root.matrixWorld.decompose(P,r,X);sm.matrixWorld.decompose(P,m,X);h.matrixWorld.decompose(P,a,X);
          const f=new T.Vector3(0,0,1).applyQuaternion(r).applyQuaternion(nq(m).invert()).applyQuaternion(nq(qb).invert()).applyQuaternion(nq(a)).normalize(),c=new T.Vector3(0,0,1).applyQuaternion(r),t=bp.clone().sub(hp);
          const g = (p, q) => { const e = Math.atan2(p.x, p.z) - Math.atan2(q.x, q.z); return Math.abs(Math.atan2(Math.sin(e), Math.cos(e))) * 57.2958; };
          if (av._isGk) continue; const u = M.U = M.U || new Map(), k = u.get(av), gesto = av._gName || (av._gw || 0) > 0.01, piatto = Math.hypot(f.x, f.z) > 0.7; /* salto = quanto gira la testa RISPETTO al busto in un fotogramma */
          const rel = (() => { const e = Math.atan2(f.x, f.z) - Math.atan2(c.x, c.z); return Math.atan2(Math.sin(e), Math.cos(e)) * 57.2958; })();
          if (!gesto && piatto) { if (k && k.n === M.n - 1 && k.p.distanceTo(hp) < 0.6) { const x = Math.abs(rel - k.rel); if (x < 300 && x > (M.salto || 0)) { M.salto = x; M.dove = [ph, M.r, M.n, A.indexOf(av), Math.round(k.rel), Math.round(rel), +k.p.distanceTo(hp).toFixed(2)]; } } if (Math.abs(rel) > (M.lim || 0)) M.lim = Math.abs(rel); u.set(av, { n: M.n, rel, p: hp }); }
          if (!gesto && piatto && M.r < 200 && Math.hypot(t.x, t.z) > 3.5 && g(c, t) < 60) (M.L = M.L || []).push(g(f, t)); }
      } };
      window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(c.g, true);
    }, c);
    const t0 = Date.now();
    while (Date.now() - t0 < 170000) { await sleep(350);
      const s = await page.evaluate(() => { const f = window.__CPM_PHASE(), M = window.__M2325; if (f === 'hl_result') window.__R2325 = 1; if (!window.__R2325 && f === 'hl_choose' && M.ch >= 60) window.__CPM_RESOLVE(0); return { f, r: M.r }; });
      if (s.f !== 'hl_choose' && s.f !== 'hl_result') await page.mouse.click(200, 470).catch(() => {}); if (s.r > 260 || (s.f === 'playing' && s.r > 30)) break; }
    return await page.evaluate(() => ({ L: __M2325.L || [], lim: __M2325.lim || 0, salto: __M2325.salto || 0, dove: __M2325.dove, err: __M2325.err || window.__CPM_E2325 || ((__M2325.L || []).length < 60 ? 'letture ' + (__M2325.L || []).length : null) }));
  } catch (e) { return { err: String(e).slice(0, 160) }; } finally { await page.close().catch(() => {}); }
}

const SOLO = process.env.CPM_BRACCIO || '';
const motivi = [], med = L => L.slice().sort((x, y) => x - y)[L.length >> 1];
for (const rosso of [false, true]) { if (SOLO && SOLO !== (rosso ? 'rosso' : 'verde')) continue; const nome = rosso ? 'rosso' : 'verde', q = CASI.slice(), T = []; let lim = 0, salto = 0;
  await Promise.all([0, 1].map(async () => { while (q.length) { const c = q.shift(); let x = await scena(c, rosso); if (x.err) x = await scena(c, rosso);/* una ripetizione */
    console.log(`  ${nome} gi${c.g}: ${x.err ? 'NON GIUDICATA ' + x.err : `letture ${x.L.length} · sguardo-pallone ${med(x.L).toFixed(1)} gradi · testa-busto max ${x.lim.toFixed(0)} · salto max ${x.salto.toFixed(1)} ${x.salto > 14 ? JSON.stringify(x.dove) : ''}`}`);
    if (x.err) motivi.push(`${nome} gi${c.g} non giudicato`); else { T.push(...x.L); lim = Math.max(lim, x.lim); salto = Math.max(salto, x.salto); } } }));
  const m = T.length ? med(T) : -1; console.log(`${nome.toUpperCase()}: sguardo-pallone ${m.toFixed(1)} · testa-busto ${lim.toFixed(0)} · salto ${salto.toFixed(1)}`);
  if (rosso ? m < 15 : m > 10) motivi.push(`${nome}: sguardo-pallone ${m.toFixed(1)} (soglia ${rosso ? '>= 15' : '<= 10'})`);
  if (!rosso && lim > 75) motivi.push(`testa a ${lim.toFixed(0)} gradi dal busto (limite 75)`); if (!rosso && salto > 14) motivi.push(`testa che scatta di ${salto.toFixed(1)} gradi (limite 14)`); }
await b.close(); srv.close();
console.log(motivi.length ? '❌ sguardo-pallone-2325: ' + motivi.join(' | ') : '✅ sguardo-pallone-2325');
process.exit(motivi.length ? 1 : 0);
