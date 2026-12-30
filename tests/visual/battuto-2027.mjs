#!/usr/bin/env node
/* [giri 2027-2028 PO-2254/2255 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche; terza passata]
   GUARDIANO «il portiere battuto va dalla parte del pallone, in ritardo, e poi ci resta male». Corpi accesi, scena vera, passo fisso di 1/60 s.
   Tiri e colpi di testa in rete, col portiere messo a 1,2 u di lato dal punto in cui passa il pallone (__CPM_LAT2027). Misura sul corpo disegnato:
   lato   = da che parte sta la testa rispetto al bacino durante la caduta (lo scarto piu' grande), col segno del lato del pallone (prima: dalla parte opposta);
   aria   = distanza minima fra pallone e bacino, testa o mani mentre il pallone passa (non lo attraversa);
   mani   = fotogrammi con tutt'e due le mani alte almeno quanto la testa dopo essersi rialzato (la delusione: prima 0).
   Verde: lato >= 0,2 u, aria >= 0,6 u, mani >= 20 in tutte le scene. Rossi: __CPM_NO_G2027 = lato <= -0,2 in ogni scena; __CPM_NO_G2028 = mani 0.
   CPM_CASI="gi:azione:nome:lato,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '53:0:Bat530:1.2,90:0:Bat900:-1.2,3:0:Bat30:1.2,53:0:Bat532:1.2').split(',').map(s => { const [g, a, nome, lato] = s.split(':'); return [+g, +(a || 0), nome || 'Bat' + g, +(lato || 1.2)]; });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(gi, az, nome, lato, flag) {
  const prepara = p => p.addInitScript(([f, lato]) => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day';  window.__CPM_LAT2027 = lato; if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2027; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, [flag, lato]);
  const { page } = await apriPartita780(b, port, { name: nome }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  let out = { gi, az, gesto: null };
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, gi);
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && /hl_intro|hl_move/.test(window.__CPM_PHASE()); } catch (e) { return false; } }, gi, { timeout: 20000 }).catch(() => {});
    for (let i = 0; i < 60 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; i++) { await page.mouse.click(206, 560).catch(() => {}); await sleep(500); }
    await sleep(1500);
    await page.evaluate(() => {
      window.__CPM_FORCE_OUTCOME = 'success';
      window.__M2027 = { n: 0, mosso: 0, fr: [], tick(S) {
        window.__CPM_DT60 = 1; /* [giro 3701] passo fisso dalla scelta, non da quando il pallone si muove: a pochi fotogrammi al secondo la partenza cambiava da macchina a macchina (rosso gi90 da -0,4 a +0,33) */
        const M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        S.updateMatrixWorld(true); let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const P = re => { const q = os.find(x => re.test(x.name)); if (!q) return null; const e = q.matrixWorld.elements; return [e[12], e[13], e[14]]; };
        const g = av._gAct && av._gName && av._gName !== 'gkReady' ? av._gAct.getClip().name : ''; if (g) { M.gesto = M.gesto || g; if (/div/.test(g) && M.d0 == null) M.d0 = M.n; }
        M.fr.push({ g, by: B.worldY, pv: P(/^pelvis$|Hips$/), hd: P(/^head$|Head$/), hl: P(/^hand_l$|LeftHand$/), hr: P(/^hand_r$|RightHand$/), b: [B.x - 50, (B.y - 50) * 0.6] });
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 240000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); const M = window.__M2027; return { f, n: M.n - (M.d0 == null ? (M.n < 900 ? M.n : 0) : M.d0) }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.n > 480 /* [giro 3701] contati dal via del tuffo: se il pallone parte piano la finestra finiva prima delle mani alla testa (tuffo al fotogramma 279) */)) break; }
    const m = await page.evaluate(() => { const M = window.__M2027; return { gesto: M.gesto || null, fr: M.fr, err: M.err }; });
    const F = m.fr; delete m.fr; m.fotogrammi = F.length;
    const sg = Math.sign(lato), i0 = F.findIndex(f => f.b[0] >= f.pv[0]); m.lato = m.aria = null; m.scia = +Math.min(...F.slice(0, Math.max(1, i0)).map(f => Math.hypot(f.b[0] - f.pv[0], f.b[1] - f.pv[2]))).toFixed(2); m.mani = 0; m.terra = 0;
    if (i0 >= 0) { m.aria = +Math.min(...F.slice(0, i0 + 30).flatMap(f => [f.pv, f.hd, f.hl, f.hr].filter(Boolean).map(o => Math.hypot(f.b[0] - o[0], f.by - o[1], f.b[1] - o[2])))).toFixed(2); /* [giro 3701] nello spazio, da bacino, testa e mani: in pianta un pallone a 2,3 u di quota sopra di lui contava come 0,49 (vero 1,02) */ const giu = F.slice(i0).filter(f => f.pv[1] < 0.35); m.terra = giu.length;
      if (giu.length) { const g0 = F.indexOf(giu[0]); /* [giro 2786] la caduta comincia dallo stacco (il punto piu' alto del bacino prima di toccare terra), non dal passaggio del pallone:
         su gi90 il pallone passa quando il corpo e' gia' quasi a terra e la parte del tuffo dal lato sbagliato restava fuori dalla misura (-0,09) */
        let st = g0; for (let j = Math.max(0, g0 - 45); j < g0; j++) if (st === g0 || F[j].pv[1] > F[st].pv[1]) st = j;
        m.lato = F.slice(Math.min(i0, st), g0 + 10).map(f => +(sg * (f.hd[2] - f.pv[2])).toFixed(2)).reduce((a, x) => Math.abs(x) > Math.abs(a) ? x : a, 0); } m.mani = F.slice(i0 + 40).filter(f => f.pv[1] > 0.8 && Math.min(f.hl[1], f.hr[1]) >= f.hd[1]).length; }
    out = { gi, az, nome, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso ' + flag.slice(-4) : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const [g, a, nm, l] = coda.shift(); let x = await scena(g, a, nm, l, flag); if (x.lato == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, nm, l, flag); }
  /* [giro 3701] la stessa scena puo' partire in modi diversi (portiere 1,2 u di qua o di la'): il difetto vecchio che non si mostra si rigioca una volta sola, dichiarato */
  if (flag === '__CPM_NO_G2027' && x.lato > -0.2) { console.log('  (il difetto vecchio non si e\' visto: scena rigiocata una volta)'); x = await scena(g, a, nm, l, flag); } r.push(x); } })); return r; };
const V = await braccio(''), R7 = await braccio('__CPM_NO_G2027'), R8 = await braccio('__CPM_NO_G2028');
await b.close(); srv.close();
const giu = A => A.length === CASI.length && A.every(x => x.lato != null);
const okV = giu(V) && V.every(x => x.lato >= 0.2 && x.aria >= 0.6 && x.mani >= 20), ok7 = giu(R7) && R7.every(x => x.lato <= -0.2), ok8 = giu(R8) && R8.every(x => x.mani === 0);
const riga = (n, A) => `${n}: ${A.map(x => `gi${x.gi} lato ${x.lato} aria ${x.aria} mani ${x.mani} a terra ${x.terra}`).join(' · ')}`;
console.log([riga('verde', V), riga('rosso 2027', R7), riga('rosso 2028', R8)].join('\n'));
console.log(okV && ok7 && ok8 ? 'BATTUTO-2027 VERDE' : `BATTUTO-2027 ROSSO (${okV ? '' : 'il portiere battuto va dalla parte sbagliata, tocca il pallone o non reagisce, o scene non giudicate; '}${ok7 ? '' : 'il braccio rosso 2027 non separa; '}${ok8 ? '' : 'il braccio rosso 2028 non separa'})`);
process.exit(okV && ok7 && ok8 ? 0 : 1);
