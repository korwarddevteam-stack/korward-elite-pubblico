#!/usr/bin/env node
/* [giro 1768, PO-1995 — rosso __CPM_NO_G1768] GUARDIANO «I RIGORI DELLA SERIE NON SONO TUTTI UGUALI», corpi accesi, telefono 384x758, orologio della pagina.
   VERDE, scene: sei gol dallo stesso lato = almeno 4 punti d'arrivo diversi (0,1 u) e almeno 3 tuffi diversi (bacino a terra, 0,1 u), pallone dentro i pali
   (|z| <= 3,3), mai a meno di 0,6 u dalle mani; tre parate di lato = mani entro 0,75 u dal pallone; tiro centrale parato = portiere in piedi (bacino >= 0,7 u) e
   pallone entro 0,45 u dalle mani fino a 1 s dopo; tiro fuori alto = sopra la traversa (>= 2,9 u sulla linea).
   VERDE, serie: mai tre rigori di fila dallo stesso lato, esiti identici a quelli del braccio rosso.
   ROSSO: un solo punto d'arrivo e un solo tuffo, portiere a terra sul tiro centrale, tiro alto sotto i 2,9 u, tre di fila dallo stesso lato. CPM_SOLO=verde|rosso */
import fs from 'node:fs';
import { startServer, launchBrowser, installCdnRoutes, openMatch, matchPhase, sleep } from './lib/harness.mjs';
const SOLO = process.env.CPM_SOLO || '';
const CASI = [...Array(6).fill(['goal', 1, 0]), ...Array(3).fill(['saved', -1, 0]), ['saved', 0, 0], ['wide', 1, 1]];
const src = fs.readFileSync(new URL('./lotteria-191.mjs', import.meta.url), 'utf8'); const mkSave = eval('(' + src.match(/const mkSave = (\(\) => \([\s\S]*?\}\))\;\n/)[1] + ')');
const srv = await startServer(); const port = srv.address().port;
async function scene(rosso) {
  const b = await launchBrowser(); const pg = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(pg);
  const errs = []; pg.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await pg.clock.install(); await pg.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1768 = 1; }, rosso);
  await openMatch(pg, port, { name: 'Mira1768' });
  const t0 = Date.now(); while (Date.now() - t0 < 60000 && (await matchPhase(pg)) !== 'playing') await sleep(400);
  await pg.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {}); await sleep(2500);
  const out = [];
  for (const c of CASI) {
    for (let k = 0; k < 8; k++) { try { await pg.clock.pauseAt(new Date(await pg.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    await pg.evaluate(q => { window.__CPM_G1628 = []; window.__CPM_VIS204_FORCE(q[0], q[1], !!q[2]); }, c);
    const S = [];
    /* [giro 3366] sul runner la prima scena a volte non fa in tempo a partire (0 campioni): si aspetta il testimone */
    for (let i = 0; i < 60 && !(await pg.evaluate(() => window.__CPM_G1628.length)); i++) { await pg.clock.runFor(50); await sleep(100); }
    for (let i = 0; i < 90; i++) {
      await pg.clock.runFor(50);
      const s = await pg.evaluate(() => { const W = window.__CPM_G1628, w = W[W.length - 1]; if (!w) return null; const B = window.__CPM_BALL(), o = { u: w.u, b: [B.x - 50, B.worldY, (B.y - 50) * 0.68], h: [] };
        for (const a of window.__CPM_AV1029()) if (a && a._isGk && a.proc && a.proc.position.x > 40) (a.visualRoot || a.root).traverse(n => { if (n.isBone && /^(hand_l|hand_r|pelvis)$/.test(n.name)) { const e = n.matrixWorld.elements, p = [e[12], e[13], e[14]]; if (n.name === 'pelvis') o.p = p; else if (o.h.length < 2) o.h.push(p); } }); return o; });
      if (s && s.p && s.h.length) S.push(s); if (s && s.u > 2.35) break;
    }
    out.push({ c, S }); await pg.clock.runFor(4000); await pg.clock.resume(); await sleep(1200);
  }
  await b.close(); return { errs, out };
}
async function serie(rosso) {
  const b = await launchBrowser(); const pg = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(pg);
  await pg.addInitScript(([sv, r]) => { window.__CPM_GLB = false; if (r) window.__CPM_NO_G1768 = 1; localStorage.setItem('cpm-v3', JSON.stringify(sv)); }, [mkSave(), rosso]);
  await pg.goto(`http://localhost:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil: 'load', timeout: 90000 });
  await pg.waitForFunction(() => document.getElementById('root')?.children.length > 0, null, { timeout: 90000 }); await sleep(1500);
  try { await pg.getByText('Continua', { exact: false }).first().click({ timeout: 6000 }); } catch (e) {}
  await pg.waitForFunction(() => !!window.__CPM_CAREER, null, { timeout: 30000 });
  for (let a = 0; a < 16; a++) { if (await pg.evaluate(() => typeof window.__CPM_SO_FORCE === 'function')) break; await pg.evaluate(() => { const C = window.__CPM_CAREER; C.dismiss(); if (C.playMatch() === true) return; C.step(); }); await sleep(1500); }
  await pg.evaluate(() => window.__CPM_SO_FORCE()); await pg.waitForFunction(() => Array.isArray(window.__CPM_SO1562), null, { timeout: 15000 }).catch(() => {});
  const S = await pg.evaluate(() => window.__CPM_SO1562 || null); await b.close(); return S;
}
const D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]), mani = s => Math.min(...s.h.map(h => D(h, s.b))), diversi = v => { const u = []; for (const x of v) if (!u.some(y => Math.abs(y - x) < 0.1)) u.push(x); return u.length; };
function giudica(r, rosso) {
  const nome = rosso ? 'rosso' : 'verde'; let ok = !r.errs.length; if (!ok) console.log('❌ errori in pagina: ' + r.errs.join(' | '));
  const dice = (v, t) => { const p = rosso ? !v : v; ok = ok && p; console.log(`${p ? '✅' : '❌'} ${nome} · ${t}`); };
  if (r.out.some(x => x.S.length < 15)) { console.log(`❌ ${nome}: NON GIUDICATO (${r.out.map(x => x.S.length)})`); return false; }
  const vicino = (S, u) => S.reduce((a, s) => Math.abs(s.u - u) < Math.abs(a.u - u) ? s : a);
  const g = r.out.filter(x => x.c[0] === 'goal').map(x => x.S), arr = g.map(S => vicino(S, 1.5).b[2]), tu = g.map(S => vicino(S, 1.7).p[2]), lon = Math.min(...g.map(S => Math.min(...S.filter(s => s.u < 1.45).map(mani))));
  dice(diversi(arr) >= 4 && diversi(tu) >= 3, `sei gol: arrivi ${arr.map(x => x.toFixed(2))} · tuffi ${tu.map(x => x.toFixed(2))}`);
  if (!rosso) { dice(Math.max(...arr.map(Math.abs)) <= 3.3 && lon >= 0.6, `sei gol: dentro i pali, mani mai a meno di ${lon.toFixed(2)} dal pallone`);
    const pa = r.out.filter(x => x.c[0] === 'saved' && x.c[1]).map(x => Math.min(...x.S.map(mani))); dice(Math.max(...pa) <= 0.75, `tre parate di lato: mani a ${pa.map(x => x.toFixed(2))}`); }
  const c = r.out.find(x => x.c[0] === 'saved' && !x.c[1]).S.filter(s => s.u >= 1.4), bac = Math.min(...c.map(s => s.p[1])), tie = Math.max(...c.map(mani)); dice(bac >= 0.7 && tie <= 0.45, `tiro centrale parato: bacino ${bac.toFixed(2)} · pallone a ${tie.toFixed(2)} dalle mani`);
  const w = vicino(r.out.find(x => x.c[0] === 'wide').S, 1.4).b; dice(w[1] >= 2.9, `tiro fuori alto: quota ${w[1].toFixed(2)} sulla linea`); return ok;
}
const v = SOLO !== 'rosso', q = SOLO !== 'verde';
const [a, b, sa, sb] = await Promise.all([v ? scene(false) : null, q ? scene(true) : null, serie(false), serie(true)]); srv.close();
let ok = true; if (a) ok = giudica(a, false) && ok; if (b) ok = giudica(b, true) && ok;
if (!sa || !sb) { console.log('❌ serie: NON GIUDICATA'); ok = false; } else {
  const tre = S => S.some((k, i) => i > 1 && k.d === S[i - 1].d && k.d === S[i - 2].d), es = S => S.map(k => k.s + k.e).join(), g = !tre(sa) && es(sa) === es(sb), r = tre(sb); ok = ok && g && r;
  console.log(`${g ? '✅' : '❌'} verde · serie: lati ${sa.map(k => k.d)} · esiti uguali ${es(sa) === es(sb)}\n${r ? '✅' : '❌'} rosso · serie: lati ${sb.map(k => k.d)}`); }
console.log(ok ? '✅ mira-rigori-1768: VERDE' : '❌ mira-rigori-1768: ROSSO'); process.exit(ok ? 0 : 1);
