#!/usr/bin/env node
/* [giro 1687 PO-1914 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche; seconda parte: cosa succede subito dopo la parata]
   GUARDIANO «il pallone respinto che gli muore ai piedi il portiere se lo prende». Corpi accesi, scena vera, passo fisso di 1/60 s, riflesso in piedi
   da vicino (gi10). Misura sullo scheletro VISIBILE: secondi dalla respinta al pallone in mano (mano piu' lontana <= 0,40 u e pallone oltre 0,9 u da
   terra), mani al prato (quota minima della mano piu' bassa), passo piu' lungo del pallone in un fotogramma fuori dal volo (mai un salto).
   Verde: pallone in mano entro 2,6 s, mani scese sotto 0,45 u, passo <= 0,35 u. Rosso (__CPM_NO_G1687): il portiere non lo prende mai.
   Si giudicano le scene col pallone fermo fra 0,6 e 6 u dal portiere ([giro 3761] dal giro 2660 ci va anche oltre 2,3 u, purche' nessun attaccante ci
   arrivi prima: oggi in gi10 il pallone muore a 2,6-3,1 u e con la vecchia fascia non si giudicava niente; dove l'attaccante e' piu' vicino la scena non conta); meno di 2 in un braccio = non giudicato = rosso. CPM_CASI="gi:azione:nome,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '10:0:Par100,10:0:Par101,10:0:Par102,10:0:Par103').split(',').map(s => { const [g, a, nome] = s.split(':'); return [+g, +(a || 0), nome || 'Par' + g]; });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(gi, az, nome, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; window.__CPM_NO_G4142 = 1; /* [giro 4142] il pallone respinto ora puo' giocarlo prima un difensore (respinta-4142): qui si giudica il portiere quando tocca a lui */ if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1687; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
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
      window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved';
      window.__M1687 = { n: 0, mosso: 0, tick(S) {
        const T = THREE, M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        if (/dive|block|catch/.test(av._gName || '')) M.gesto = M.gesto || av._gName; if (!M.gesto) return;
        const sk = []; S.updateMatrixWorld(true); (av.visualRoot || av.root).traverseVisible(o => { if (o.isSkinnedMesh) sk.push(o); }); const bs = sk[0] ? sk[0].skeleton.bones : [];
        const h = [/^hand_l$|LeftHand$/i, /^hand_r$|RightHand$/i].map(re => { const q = bs.find(x => re.test(x.name)); return q ? new T.Vector3().setFromMatrixPosition(q.matrixWorld) : null; }); if (!h[0] || !h[1]) return;
        const bp = new T.Vector3(B.x - 50, B.worldY != null ? B.worldY : B.h, (B.y - 50) * 0.68), d = Math.max(h[0].distanceTo(bp), h[1].distanceTo(bp));
        if (!M.terra) { if (d < 0.6) M.respinta = M.n; /* l'ultimo istante col pallone fra le mani della parata */ else if (M.respinta && M.n - M.respinta > 6 && bp.y < 0.3) { M.terra = M.n; M.dist = +Math.hypot(av.proc.position.x - bp.x, av.proc.position.z - bp.z).toFixed(2); } }
        else if (!M.inMano) { M.mani = Math.min(M.mani == null ? 9 : M.mani, h[0].y, h[1].y); if (M.bp) M.passo = Math.max(M.passo || 0, bp.distanceTo(M.bp)); if (d <= 0.40 && bp.y > 0.9) { M.inMano = M.n; M.attesa = +((M.n - M.respinta) / 60).toFixed(2); } }
        M.bp = bp;
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M1687.n }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.n > 330)) break; }
    const m = await page.evaluate(() => { const M = window.__M1687; const q = window.__CPM_G2660; return { va: q ? q.si : null, gesto: M.gesto || null, dist: M.dist == null ? null : M.dist, attesa: M.attesa == null ? null : M.attesa, mani: M.mani == null ? null : +M.mani.toFixed(2), passo: +(M.passo || 0).toFixed(2), fotogrammi: M.n, err: M.err }; });
    out = { gi, az, nome, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const [g, a, nm] = coda.shift(); let x = await scena(g, a, nm, flag); if (x.gesto == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, nm, flag); } r.push(x); } })); return r.filter(x => x.gesto === 'block' && x.dist > 0.6 && x.dist < 6 && (flag || x.dist < 2.3 || x.va === 1)); };
const V = await braccio(''), R = await braccio('__CPM_NO_G1687');
await b.close(); srv.close();
const okV = V.length >= 2 && V.every(x => x.attesa != null && x.attesa <= 2.6 && x.mani <= 0.45 && x.passo <= 0.35), okR = R.length >= 2 && R.every(x => x.attesa == null);
console.log(`verde: ${V.length} palloni ai piedi, in mano dopo ${V.map(x => x.attesa).join(' ')} s, mani scese a ${V.map(x => x.mani).join(' ')} · rosso: ${R.length}, in mano dopo ${R.map(x => x.attesa == null ? 'mai' : x.attesa).join(' ')}`);
console.log(okV && okR ? 'RACCOLTA-1687 VERDE' : `RACCOLTA-1687 ROSSO (${okV ? '' : 'il portiere non raccoglie il pallone, lo fa saltare, o meno di 2 scene giudicate; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
