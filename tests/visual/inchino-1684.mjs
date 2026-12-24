#!/usr/bin/env node
/* [giro 1684 PO-1911 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche]
   GUARDIANO «sul pallone alla vita il portiere non si inchina». Corpi accesi, scena vera, passo fisso di 1/60 s, scheletro VISIBILE; parata in
   piedi (gk_block) col pallone fra 0,78 e 1,05 di quota al contatto.
   Misura: l'altezza minima della testa nei 24 fotogrammi (0,4 s) prima del contatto delle mani. Prima 0,97 u (busto giu', testa verso il prato,
   pallone ancora in aria); ora 1,64. Verde: ogni scena >= 1,40. Rosso (__CPM_NO_G1684): ogni scena <= 1,20. Le mani restano sul pallone: mano
   piu' lontana <= 0,55 u nel braccio verde. Meno di 2 parate giudicate = non giudicato = rosso. CPM_CASI="gi:azione:nome,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '90:0:Par900,7:0:Par71,90:0:Par901').split(',').map(s => { const [g, a, nome] = s.split(':'); return [+g, +(a || 0), nome || 'Par' + g]; })/* il nome del giocatore decide lo staging: con questi la parata e' in piedi */;
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const MANI = 0.55, ALTA = 1.40, BASSA = 1.20;

async function scena(gi, az, nome, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day';  if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1684; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, flag);
  const { page } = await apriPartita780(b, port, { name: nome }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  let out = { gi, az, gesto: null };
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, gi);
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && /hl_intro|hl_move/.test(window.__CPM_PHASE()); } catch (e) { return false; } }, gi, { timeout: 20000 }).catch(() => {});
    for (let i = 0; i < 60 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; i++) { await page.mouse.click(206, 560).catch(() => {}); await sleep(500); }
    await sleep(1500);
    await page.evaluate(() => {
      window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; window.__CPM_SVZ410 = 1.2;/* la parata a 1,2 u di lato: un riflesso, non un tuffo */
      window.__M1684 = { n: 0, mosso: 0, min: 99, tick(S) {
        const T = THREE, M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        if (/dive|block|catch/.test(av._gName || '')) M.gesto = M.gesto || av._gName; if (!M.gesto) return;
        const sk = []; S.updateMatrixWorld(true); (av.visualRoot || av.root).traverseVisible(o => { if (o.isSkinnedMesh) sk.push(o); }); const bs = sk[0] ? sk[0].skeleton.bones : [];
        const P = re => { const q = bs.find(x => re.test(x.name)); return q ? new T.Vector3().setFromMatrixPosition(q.matrixWorld) : null; };
        const bp = new T.Vector3(B.x - 50, B.worldY != null ? B.worldY : B.h, (B.y - 50) * 0.68);
        const h = [/^hand_l$|LeftHand$/i, /^hand_r$|RightHand$/i].map(P), tst = P(/^head$|Head$/i); if (!tst || !h[0] || !h[1]) return; M.letti = 1;
        const d = Math.max(h[0].distanceTo(bp), h[1].distanceTo(bp)); (M.th = M.th || []).push(tst.y); if (d < M.min) { M.min = d; M.quota = +bp.y.toFixed(2); M.testa = +Math.min(...M.th.slice(-24)).toFixed(2); }
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M1684.n }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.n > 330)) break; }
    const m = await page.evaluate(() => { const M = window.__M1684; return { gesto: M.gesto || null, letti: M.letti || 0, min: +M.min.toFixed(2), quota: M.quota, testa: M.testa, fotogrammi: M.n, err: M.err }; });
    out = { gi, az, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const [g, a, nm] = coda.shift(); let x = await scena(g, a, nm, flag); if (x.gesto == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, nm, flag); } r.push(x); } })); return r.filter(x => x.gesto === 'block' && x.letti && x.quota >= 0.78 && x.quota < 1.05); };
const V = await braccio(''), R = await braccio('__CPM_NO_G1684');
await b.close(); srv.close();
const okV = V.length >= 2 && V.every(x => x.testa >= ALTA && x.min <= MANI), okR = R.length >= 2 && R.every(x => x.testa <= BASSA);
console.log(`verde: ${V.length} parate, testa ${V.map(x => x.testa).join(' ')}, mani ${V.map(x => x.min).join(' ')} · rosso: ${R.length} parate, testa ${R.map(x => x.testa).join(' ')}`);
console.log(okV && okR ? 'INCHINO-1684 VERDE' : `INCHINO-1684 ROSSO (${okV ? '' : 'il portiere si inchina, le mani mancano il pallone o meno di 2 parate; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
