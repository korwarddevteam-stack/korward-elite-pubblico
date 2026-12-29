#!/usr/bin/env node
/* [giro 1689 PO-1916 · Antonio 23/12 «le parate dei portieri» irreali e sbilenche; seconda passata sulla 7.999.685]
   GUARDIANO «il portiere va al suo posto coi passi, non a gambe ferme». Corpi accesi, scena vera, passo fisso di 1/60 s, tiri che arrivano comodi.
   Misura sul corpo disegnato, durante la presa in piedi (clip catch-2): dei fotogrammi in cui il bacino si sposta (oltre 1,5 u/s), quanti hanno le
   gambe ferme (nessun piede si muove rispetto al bacino piu' del 35% della sua velocita'). Prima: meta' o piu'.
   Verde: <= 0,1 in ogni scena. Rosso (__CPM_NO_G1689): >= 0,3 nell'insieme e >= 0,15 in ogni scena (misurato: verde 0-0,08, rosso 0,18-0,50). Una scena in cui il portiere non deve spostarsi (meno di 15 fotogrammi) non si
   giudica; meno di 3 scene giudicate in entrambi i bracci = rosso.
   [giro 2031] In entrambi i bracci il portiere parte dalla posizione avanzata di prima (__CPM_NO_G2031): con quella nuova su gi97 si sposta quasi
   niente (6-15 fotogrammi invece di 45-63) e i passi non si potevano giudicare. Le soglie non cambiano.
   CPM_CASI="gi:azione:nome,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '0:0:Par00,0:0:Par01,97:0:Par970,97:0:Par971,97:0:Par972,97:0:Par973,7:0:Par70').split(',').map(s => { const [g, a, nome] = s.split(':'); return [+g, +(a || 0), nome || 'Par' + g]; });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(gi, az, nome, flag) {
  const prepara = p => p.addInitScript(f => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; window.__CPM_NO_G2188 = 1;/* [giro 2272] in entrambi i bracci: col 2188 la parata comoda parte gia' sul pallone, il portiere si sposta poco e la misura non ha piu' materia (gi97: 16 fotogrammi invece di 58). Soglie invariate */  window.__CPM_NO_G2031 = 1; if (f) window[f] = 1;
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M1689; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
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
      window.__M1689 = { n: 0, mosso: 0, fr: [], tick(S) {
        const M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B) return;
        M.b0 = M.b0 || { ...B }; if (!M.mosso && Math.hypot(B.x - M.b0.x, B.y - M.b0.y) > 1) M.mosso = 1; if (!M.mosso) return;
        window.__CPM_DT60 = 1; M.n++;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        S.updateMatrixWorld(true); let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const P = re => { const q = os.find(x => re.test(x.name)); if (!q) return null; const e = q.matrixWorld.elements; return [e[12], e[13], e[14]]; };
        const g = av._gAct && av._gName && av._gName !== 'gkReady' ? av._gAct.getClip().name : ''; if (g) M.gesto = M.gesto || g;
        M.fr.push({ g, pv: P(/^pelvis$|Hips$/), hd: P(/^head$|Head$/), fl: P(/^foot_l$|LeftFoot$/), fr: P(/^foot_r$|RightFoot$/) });
      } };
    });
    const t0 = Date.now(); let fine = 0;
    while (Date.now() - t0 < 60000) { await sleep(500); const s = await page.evaluate(k => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__R = 1; if (f !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); return { f, n: window.__M1689.n }; }, az); if (s.f === 'hl_result') fine = 1; if (fine && (s.f !== 'hl_result' || s.n > 330)) break; }
    const m = await page.evaluate(() => { const M = window.__M1689; return { gesto: M.gesto || null, fr: M.fr, err: M.err }; });
    const F = m.fr; delete m.fr; m.fotogrammi = F.length;
    m.moto = 0; m.ferme = 0;
    for (let i = 0; i + 3 < F.length; i++) { const A = F[i], B = F[i + 3]; if (!/catch-2/.test(B.g)) continue; const D = q => [B[q][0] - A[q][0], B[q][2] - A[q][2]], p = D('pv'), v = Math.hypot(p[0], p[1]) * 20; if (v < 1.5 || v > 12) continue;
      m.moto++; if (Math.max(...['fl', 'fr'].map(q => { const w = D(q); return Math.hypot(w[0] - p[0], w[1] - p[1]) * 20; })) < 0.35 * v) m.ferme++; }
    m.quota = m.moto >= 15 ? +(m.ferme / m.moto).toFixed(2) : null;
    out = { gi, az, nome, ...m };
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: ${JSON.stringify(out)}`);
  return out;
}
const braccio = async flag => { const r = [], coda = CASI.slice(); await Promise.all([0, 1].map(async () => { while (coda.length) { const [g, a, nm] = coda.shift(); let x = await scena(g, a, nm, flag); if (x.gesto == null) { console.log('  (scena non partita: la rifaccio una volta)'); x = await scena(g, a, nm, flag); } r.push(x); } })); return r; };
const V = await braccio(''), R = await braccio('__CPM_NO_G1689');
await b.close(); srv.close();
const coppie = V.map(v => [v, R.find(r => r.gi === v.gi && r.nome === v.nome)]).filter(c => c[1] && c[0].quota != null && c[1].quota != null);
/* [giro 2272] si giudica la MEDIA delle ripetizioni della stessa scena (fotogrammi fermi / fotogrammi in moto): misurato su 8 corse di gi97, la singola
   ripetizione va da 0,16 a 0,36 a parita' di codice. Soglie invariate. */
const scene = [...new Set(coppie.map(([v]) => v.gi))], media = (gi, k) => { const c = coppie.filter(([v]) => v.gi === gi).map(x => x[k]); return c.reduce((t, x) => t + x.ferme, 0) / c.reduce((t, x) => t + x.moto, 0); };
const insieme = k => coppie.reduce((t, c) => t + c[k].ferme, 0) / coppie.reduce((t, c) => t + c[k].moto, 0);
/* [giro 3651] verde piu' severo (0,2 invece di 0,3; misurato 0-0,05); nel rosso 0,4 si chiede sull'insieme delle scene (misurato 0,50) e 0,3 su ognuna: gi97 da sola fa 0,39 */
/* [giro 3699] il verde fa 0-0,08 qui e 0 sul runner lento: soglia da 0,2 a 0,1. Il rosso dipende da quanta strada resta al portiere (runner 0,37 e gi0 0,18; qui 0,40): deve solo stare lontano dal verde */
const okV = coppie.length >= 3 && scene.every(g => media(g, 0) <= 0.1), okR = coppie.length >= 3 && scene.every(g => media(g, 1) >= 0.15) && insieme(1) >= 0.3;
console.log(`quota dello spostamento a gambe ferme, verde e rosso: ${coppie.map(([v, r]) => `gi${v.gi} ${v.quota} / ${r.quota}`).join(' · ')}`);
console.log(okV && okR ? 'PASSI-PORTIERE-1689 VERDE' : `PASSI-PORTIERE-1689 ROSSO (${okV ? '' : 'il portiere si sposta a gambe ferme, o meno di 3 scene giudicate; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
