#!/usr/bin/env node
/* [giro 1685 PO-1912 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche]
   GUARDIANO «nella serie dei rigori si para con le mani». Scena vera della serie (gancio __CPM_VIS204_FORCE, parata: basso a lato, alto a lato,
   centrale), corpi accesi, scheletro VISIBILE, orologio della pagina a passo fisso di 1/60 s (la scena corre su performance.now).
   Misura al contatto (il fotogramma in cui il pallone e' piu' avanti verso la porta): mano piu' LONTANA e testa dal pallone; e il bacino del
   portiere mezzo secondo prima del calcio (la guardia). Prima: testa vicina quanto le mani (scarto testa-mano -0,21..0,01), bacino 1,03.
   Ora: mano 0,26-0,31, scarto 0,20-0,47, bacino 0,82.
   Verde: 3 scene su 3 con mano <= 0,42, scarto >= 0,12, bacino <= 0,92. Rosso (__CPM_NO_G1685): 3 su 3 con scarto <= 0,08 e bacino >= 0,97.
   Scena non giudicata = rosso. [giro 3031] tetto 300 s per scena (era 90): sul banco carico 135 fotogrammi non ci stavano e «calcio non visto» non diceva niente del gioco.  [giro 3593] 205 fotogrammi, erano 135: il calcio arriva 1,13 s dopo. CPM_CASI="lato:alto,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '1:0,-1:1,0:0').split(',').map(s => s.split(':').map(Number));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(lato, alto, flag, n) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; if (f) for (const q of f.split('+')) window[q] = 1; window.__CPM_NO_G2323 = 1; window.__CPM_NO_G2327 = 1; /* [giro 2660] anche il ritmo delle braccia (2327): altri 2 cm (0,44 contro 0,42, due corse uguali) */ /* [giro 2659] nei due bracci: il raccordo morbido delle braccia (2323) lascia la mano 1 cm indietro sul bersaglio del 1685 (0,43 contro 0,42), qui si misura il bersaglio */
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1685; if (!M || r.getRenderTarget() || !S.isScene) return orig(S, C);
          window.__CPM_DT60 = 1; window.__VT += 1000 / 60; try { M.tick(S); } catch (e) { M.err = String(e); } }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, flag);
  const { page } = await apriPartita780(b, port, { name: 'Serie' + n }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  let out = {};
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(() => window.__CPM_AUTOPLAY && window.__CPM_AUTOPLAY(true, { seed: 8080, policy: 'seeded', tickMs: 300 }));
    await page.evaluate(([d, h]) => {
      const M = { fr: [], tick(S) {
        const T = THREE, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        const sk = []; S.updateMatrixWorld(true); (av.visualRoot || av.root).traverseVisible(o => { if (o.isSkinnedMesh) sk.push(o); }); const bs = sk[0] ? sk[0].skeleton.bones : [];
        const P = re => { const q = bs.find(x => re.test(x.name)); return q ? new T.Vector3().setFromMatrixPosition(q.matrixWorld) : null; };
        const bp = new T.Vector3(B.x - 50, B.worldY != null ? B.worldY : B.h, (B.y - 50) * 0.68);
        const l = P(/^hand_l$|LeftHand$/i), r = P(/^hand_r$|RightHand$/i), t = P(/^head$|Head$/i), pv = P(/^pelvis$|Hips$/i); if (!l || !r || !t || !pv) return;
        M.fr.push({ x: bp.x, y: bp.y, mano: Math.max(l.distanceTo(bp), r.distanceTo(bp)), testa: t.distanceTo(bp), bacino: pv.y, g: av._gName || '' });
      } };
      /* la scena esiste solo nel gioco fluido; i suoi timer DOM corrono sull'orologio di parete: rallentati come l'orologio finto */
      const iv = setInterval(() => { if (window.__CPM_PHASE() !== 'playing') return; clearInterval(iv); window.__CPM_AUTOPLAY(false);
        const sI = window.setInterval, sT = window.setTimeout; window.setInterval = (f, ms, ...x) => sI(f, (ms || 0) * 60, ...x); window.setTimeout = (f, ms, ...x) => sT(f, (ms || 0) > 30 ? ms * 60 : ms, ...x);
        window.__CPM_VIS204_FORCE('saved', d, h); window.__VT = performance.now(); performance.now = () => window.__VT; window.__M1685 = M; }, 30);
    }, [lato, alto]);
    const t0 = Date.now(); while (Date.now() - t0 < 300000) { await sleep(500); if (await page.evaluate(() => !!window.__M1685 && window.__M1685.fr.length > 205)) break; }
    out = await page.evaluate(() => { const M = window.__M1685; if (!M) return { err: 'mai in gioco' }; const R = M.fr, c = R.findIndex((f, i) => i > 5 && f.x > 39); if (c < 35) return { err: M.err || 'calcio non visto', n: R.length };
      let k = c; for (let i = c; i < Math.min(R.length, c + 45); i++) if (R[i].x > R[k].x) k = i;
      const f = R[k], z = v => +v.toFixed(2); return { gesto: f.g, quota: z(f.y), mano: z(f.mano), testa: z(f.testa), scarto: z(f.testa - f.mano), bacino: z(R[c - 33].bacino) }; });
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} lato ${lato} ${alto ? 'alto' : 'basso'}: ${JSON.stringify(out)}`);
  return out;
}
const V = [], R = [], coda = CASI.flatMap(([l, a], i) => [[l, a, '', i, V], [l, a, process.env.CPM_FLAG || '__CPM_NO_G1685', i, R]]);
await Promise.all([0, 1].map(async () => { while (coda.length) { const [l, a, fl, i, dove] = coda.shift(); let x = await scena(l, a, fl, i); if (x.mano == null) { console.log('  (scena non giudicata: la rifaccio una volta)'); x = await scena(l, a, fl, i); } dove.push(x); } }));
await b.close(); srv.close();
const okV = V.every(x => x.mano <= 0.42 && x.scarto >= 0.12 && x.bacino <= 0.92), okR = R.every(x => (x.gesto === 'catch' || x.scarto <= 0.08) && x.bacino >= 0.97);/* [giro 3593] sul tiro centrale la presa e' oggi la stessa nei due bracci (misurato anche con la rincorsa di prima: 0,13 e 0,13): li' il rosso si vede dalla guardia */
console.log(okV && okR ? 'RIGORI-PARATA-1685 VERDE' : `RIGORI-PARATA-1685 ROSSO (${okV ? '' : 'le mani mancano il pallone, o portiere non in guardia, o scena non giudicata; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
