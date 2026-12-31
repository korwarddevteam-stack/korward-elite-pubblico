#!/usr/bin/env node
/* [giro 2035 PO-2262 · test critico 24/12: «Tiro angolato, rasoterra» parato, frase «Il portiere vola alto centro»]
   GUARDIANO «sul piazzato dell'eroe pallone, portiere e frase vanno dalla stessa parte». Corpi accesi, scena vera, pulsanti veri dello stile
   (__CPM_SETPIECE), esito provocato (__CPM_FORCE_SP), passo fisso di 1/60 s. Al contatto col piano del portiere si legge:
   - frase: lato e altezza scritti contro z e quota del pallone (lato oltre 0,9 u, alto >= 1,3, basso <= 0,95);
   - gesto: parata di lato (pallone a piu' di 2 u dal centro) = tuffo, mano piu' vicina entro 0,75 u; centrale = in piedi.
   Verde: tutte le scene coerenti e coi gesti giusti. Rosso (__CPM_NO_G2035 + __CPM_NO_G2035B): almeno 3 frasi sbagliate e almeno un rigore di lato parato
   senza tuffo. Scena non giudicata = rosso. CPM_CASI="gi:stile:esito:nome,...". */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '5:pen_precise:saved:Aa,5:pen_top:saved:Bb,5:pen_power:saved:Cc,5:pen_precise:goal:Dd,13:fk_curl:saved:Ee,13:fk_power:saved:Ff').split(',').map(s => { const [g, id, o, n] = s.split(':'); return { g: +g, id, o, n }; });
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();

async function scena(c, rosso) {
  const prepara = p => p.addInitScript(r => {
    window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; if (r) { window.__CPM_NO_G2035 = 1; window.__CPM_NO_G2035B = 1; }
    const iv = setInterval(() => { const T = window.THREE; if (!T || !T.WebGLRenderer) return; clearInterval(iv);
      const R = T.WebGLRenderer; const W = function (o) { const r = new R(o), orig = r.render.bind(r);
        r.render = (S, C) => { const M = window.__M2035; if (M && !r.getRenderTarget() && S.isScene) { try { M.tick(S); } catch (e) { M.err = String(e); } } return M ? undefined : orig(S, C); }; return r; };
      W.prototype = R.prototype; Object.assign(W, R); T.WebGLRenderer = W; }, 2);
  }, rosso);
  const { page } = await apriPartita780(b, port, { name: c.n }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara });
  let out = { caso: `gi${c.g} ${c.id} ${c.o}`, ok: null };
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, c.g);
    for (let i = 0; i < 250 /* [giro 4038] a macchina carica 24 s non bastavano: la scena restava ferma all'apertura, senza piu' tocchi, e risultava non giudicata */ && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; i++) { await page.mouse.click(200, 470).catch(() => {}); await sleep(400); }
    await sleep(1200);
    await page.evaluate(c => {
      window.__CPM_FORCE_SP = c.o;
      window.__M2035 = { n: 0, max: -99, fine: 0, tick(S) {
        const M = this, B = window.__CPM_BALL && window.__CPM_BALL(); if (!B || window.__CPM_PHASE() !== 'hl_result') return;
        window.__CPM_DT60 = 1; M.n++; if (M.c) return;
        const av = window.__CPM_AV1029().filter(a => a && a._isGk && a.proc).sort((x, y) => y.root.position.x - x.root.position.x)[0]; if (!av) return;
        S.updateMatrixWorld(true); let os = null; (av.visualRoot || av.root).traverseVisible(o => { if (!os && o.isSkinnedMesh) os = o.skeleton.bones; }); if (!os) return;
        const P = re => { const e = os.find(x => re.test(x.name)).matrixWorld.elements; return [e[12], e[13], e[14]]; };
        const p = [B.x - 50, B.worldY || 0, (B.y - 50) * 0.68], pv = P(/^pelvis$|Hips$/), d = q => Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
        if (pv[0] < 30) return; const gira = M.u && M.u.palla[0] > pv[0] - 1.6 && p[0] < M.u.palla[0] - 0.01; if (gira) { M.c = M.u; return; } /* respinto un po' prima del piano: vale il fotogramma del contatto */
        const dato = { palla: p.map(v => +v.toFixed(2)), bacino: pv.map(v => +v.toFixed(2)), mano: +Math.min(d(P(/^hand_l$|LeftHand$/)), d(P(/^hand_r$|RightHand$/))).toFixed(2), g: av._gName || '', clip: av._gAct ? av._gAct.getClip().name : '' }; M.u = dato; if (p[0] >= pv[0] - 0.7) M.c = dato;
      } };
    }, c);
    const t0 = Date.now(); let m = null;
    while (Date.now() - t0 < 150000 /* [giro 3301] a macchina carica 60 s non bastavano a far partire la scena */) { await sleep(400); m = await page.evaluate(id => { const f = window.__CPM_PHASE(); if (f === 'hl_result') window.__F2035 = 1; if (!window.__F2035) window.__R2035 = window.__CPM_SETPIECE(id); /* un tocco dato mentre la scena si apre non vale: si ripete finche' parte */ return { c: window.__M2035.c || null, n: window.__M2035.n, r: window.__R2035, err: window.__M2035.err, tx: (window.__CPM_OUTCOME || {}).text }; }, c.id); if (m.c || m.n > 500) break; }
    out = { ...out, ...m };
    if (m.c && m.tx) {
      const [, y, z] = m.c.palla, L = z > 0.9 ? 'destra' : z < -0.9 ? 'sinistra' : 'centro', H = y >= 1.3 ? 'alto' : y <= 0.95 ? 'basso' : '';
      const l = (m.tx.match(/destra|sinistra/) || [])[0] || 'centro', h = (m.tx.match(/\balto\b|\bbasso\b/) || [])[0];
      out.frase = `${h || '-'} ${l}`; out.vero = `${H || '-'} ${L}`; out.coerente = l === L && (!h || !H || h === H);
      out.lato = c.o === 'saved' && Math.abs(z) > 2; out.tuffo = m.c.g === 'dive';
      out.ok = out.coerente && (c.o !== 'saved' || (out.lato ? out.tuffo : !out.tuffo) && m.c.mano <= 0.75);
    }
  } catch (e) { out.err = String(e).slice(0, 160); }
  await page.close().catch(() => {});
  console.log(`  ${rosso ? 'rosso' : 'verde'} ${out.caso}: ${out.ok === null ? 'NON GIUDICATA ' + JSON.stringify(out) : `${out.ok ? 'ok' : 'NO'} · frase «${out.frase}» · pallone «${out.vero}» ${JSON.stringify(out.c.palla)} · ${out.c.g}/${out.c.clip} · mano ${out.c.mano}`}`);
  return out;
}
const braccio = async r => { const o = [], q = CASI.slice(); await Promise.all([0, 1].map(async () => { while (q.length) { const c = q.shift(); let x = await scena(c, r); if (x.ok === null) x = await scena(c, r); /* una scena che non parte si rifa' una volta */ o.push(x); } })); return o; };
const V = await braccio(false), R = await braccio(true);
await b.close(); srv.close();
const okV = V.every(x => x.ok === true), sb = R.filter(x => x.coerente === false).length, st = R.filter(x => x.lato && !x.tuffo && /pen_/.test(x.caso)).length;
const okR = R.every(x => x.ok !== null) && sb >= Math.min(3, CASI.length) && st >= 1;
console.log(`verde ${V.filter(x => x.ok).length}/${V.length} · rosso: frasi sbagliate ${sb}/${R.length}, rigori di lato parati senza tuffo ${st}`);
console.log(okV && okR ? 'RIGORE-VERSO-2035 VERDE' : `RIGORE-VERSO-2035 ROSSO (${okV ? '' : 'il verde non regge; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
