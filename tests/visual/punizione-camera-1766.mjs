#!/usr/bin/env node
/* [giro 1766 PO-1993 — rosso __CPM_NO_G1766] GUARDIANO «LA CAMERA SEGUE LA PUNIZIONE DEL COMPAGNO».
   Corpi accesi, telefono 384x758, orologio della pagina a passi di 80 ms. Parata, gol, fuori, barriera.
   VERDE: all'arrivo la porta e' larga almeno 1,25 volte quella di prima del calcio, senza scatti; pallone e testa di chi calcia restano
   nel quadro. Sulla barriera, dal calcio in poi, la camera resta ferma. ROSSO: dal calcio in poi la porta resta larga uguale ([giro 3888] prima del calcio la camera accompagna la rincorsa).
   Uso: node punizione-camera-1766.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser, installCdnRoutes, openMatch, matchPhase, sleep } from './lib/harness.mjs';

const SOLO = process.env.CPM_SOLO || '';
const CASI = [['saved', 78, 44, 53], ['goal', 79, 56, 47], ['wide', 76, 50, 40], ['blocked', 79, 52, 50]];
const srv = await startServer(); const port = srv.address().port;

async function braccio(rosso, casi) {
  const b = await launchBrowser(); const pg = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(pg);
  const errs = []; pg.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await pg.clock.install(); await pg.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1766 = 1; }, rosso);
  await openMatch(pg, port, { name: 'Pun1766' });
  const t0 = Date.now(); while (Date.now() - t0 < 60000 && (await matchPhase(pg)) !== 'playing') await sleep(400);
  await pg.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {}); await sleep(2500);
  let ok = true;
  for (const c of casi) {
    for (let k = 0; k < 8; k++) { try { await pg.clock.pauseAt(new Date(await pg.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    await pg.evaluate(q => { window.__CPM_PUN926 = []; window.__CPM_VIS926_FORCE(q[0], q[1], q[2], q[3]); }, c);
    let visto = false; for (let i = 0; i < 70; i++) { await pg.clock.runFor(80); const v = await pg.evaluate(() => !!document.querySelector('[data-cpm="visione204"]')); if (v) visto = true; if (visto && !v) break; }
    const W = (await pg.evaluate(() => window.__CPM_PUN926 || [])).filter(w => w.inq && w.inq.po); await pg.clock.resume(); await sleep(1500);
    const nome = `${rosso ? 'rosso' : 'verde'} · ${c[0]}`, larg = w => Math.abs(w.inq.po[1][0] - w.inq.po[0][0]) / 2;
    const pre = W.filter(w => w.u > 0.2 && w.u < 1.1), dopo = W.filter(w => w.u >= 1.1 + w.fd && w.u < 1.1 + w.fd + 1.5);
    if (pre.length < 3 || dopo.length < 5) { console.log(`❌ ${nome}: NON GIUDICATO (prima ${pre.length}, dopo ${dopo.length})`); ok = false; continue; }
    const fermo = rosso || c[0] === 'blocked', l0 = larg(fermo ? pre.at(-1) : pre[0]), l1 = larg(dopo[4]), k = l1 / l0, fuori = dopo.filter(w => !w.inq.b).length, testa = dopo.every(w => w.inq.kn && Math.abs(w.inq.kn[1][0]) < 0.98 && Math.abs(w.inq.kn[1][1]) < 0.98);
    const salto = Math.max(...W.slice(1).map((w, i) => Math.abs(larg(w) - larg(W[i])) / Math.max(1, (w.u - W[i].u) / 0.08)));
    const pass = fermo ? Math.abs(k - 1) < 0.03 : (k >= 1.25 && !fuori && testa && salto < 0.1); ok = ok && pass;
    console.log(`${pass ? '✅' : '❌'} ${nome}: porta larga ${(l0 * 100).toFixed(0)}% dello schermo prima, ${(l1 * 100).toFixed(0)}% all'arrivo (x${k.toFixed(2)}) · pallone fuori quadro in ${fuori}/${dopo.length} · testa di chi calcia in quadro ${testa ? 'si' : 'no'} · passo massimo ${(salto * 100).toFixed(1)} punti`);
  }
  if (errs.length) { ok = false; console.log('❌ errori in pagina: ' + errs.join(' | ')); }
  await b.close(); return ok;
}
const L = []; if (SOLO !== 'rosso') L.push(braccio(false, CASI)); if (SOLO !== 'verde') L.push(braccio(true, CASI.slice(0, 2)));
const ok = (await Promise.all(L)).every(Boolean); srv.close(); console.log(ok ? '✅ punizione-camera-1766: VERDE' : '❌ punizione-camera-1766: ROSSO'); process.exit(ok ? 0 : 1);
