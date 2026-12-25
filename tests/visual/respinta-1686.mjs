#!/usr/bin/env node
/* [giro 1686 PO-1913 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche; seconda parte: cosa succede subito dopo la parata]
   GUARDIANO «sulla respinta del portiere il difensore va subito sul pallone». Corpi accesi, scena vera, passo fisso di 1/60 s, parata in tuffo.
   Misura: secondi di scena fra la respinta (il pallone smette di andare verso la porta) e il primo tocco del difensore che lo raccoglie
   (testimone __CPM_R1263, il pallone passa al suo piede). Prima aspettava che il portiere si fosse rialzato: 2,2-3,2 s col pallone fermo a terra.
   Verde: ogni respinta <= 2,1. Rosso (__CPM_NO_G1686): la stessa scena aspetta almeno 0,8 s in piu'. Meno di 3 scene giudicate in entrambi i
   bracci = non giudicato = rosso.
   I 330 fotogrammi si contano dal gesto del portiere: a banco carico il tiro parte anche 290 fotogrammi dopo e la scena finiva prima della respinta.
   CPM_CASI="gi:azione:nome,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '3:0:Par30,53:0:Par530,90:0:Par900,53:0:Par531').split(',').map(s => { const [g, a, nome] = s.split(':'); return [+g, +(a || 0), nome || 'Par' + g]; });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(gi, az, nome, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day';  window.__CPM_NO_G2660 = 1; /* [giro 2660] nei due bracci: il pallone lo va a prendere il portiere se arriva primo, qui si giudica la partenza del difensore */ if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1686; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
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
      window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved';window.__CPM_R1263 = null;
      window.__M1686 = { n: 0, mosso: 0, tick(S) {
        const T = THREE, M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        if (/dive|block|catch/.test(av._gName || '')) M.gesto = M.gesto || av._gName; if (!M.gesto) return; M.g0 = M.g0 || M.n;
        { if (B.x > (M.xMax || 0) && !M.preso) { M.xMax = B.x; M.respinta = M.n; window.__CPM_R1263 = null; }
          const q = window.__CPM_R1263; if (q && !M.preso) { M.preso = M.n; M.attesa = +((M.n - M.respinta) / 60).toFixed(2); } }
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M1686.n, g: window.__M1686.g0 ? window.__M1686.n - window.__M1686.g0 : 0 }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.g > 330 || s.n > 900)) break; }
    const m = await page.evaluate(() => { const M = window.__M1686; return { gesto: M.gesto || null, attesa: M.attesa == null ? null : M.attesa, fotogrammi: M.n, err: M.err }; });
    out = { gi, az, nome, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const [g, a, nm] = coda.shift(); let x = await scena(g, a, nm, flag); if (x.gesto == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, nm, flag); } r.push(x); } })); return r.filter(x => x.gesto === 'dive' && x.fotogrammi > 200); };
const V = await braccio(''), R = await braccio('__CPM_NO_G1686');
await b.close(); srv.close();
const T = x => x.attesa == null ? 9 : x.attesa;
const coppie = V.map(v => [v, R.find(r => r.gi === v.gi && r.nome === v.nome)]).filter(c => c[1]);
const okV = coppie.length >= 3 && coppie.every(([v]) => T(v) <= 2.1), okR = coppie.length >= 3 && coppie.every(([v, r]) => T(r) - T(v) >= 0.8);
console.log(`secondi dalla respinta al difensore sul pallone (9 = mai), verde e rosso: ${coppie.map(([v, r]) => `gi${v.gi} ${T(v)} / ${T(r)}`).join(' · ')}`);
console.log(okV && okR ? 'RESPINTA-1686 VERDE' : `RESPINTA-1686 ROSSO (${okV ? '' : 'il pallone respinto resta solo, o meno di 3 respinte giudicate; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
