#!/usr/bin/env node
/* [giro 1769, PO-1996 — rosso __CPM_NO_G1769] GUARDIANO «PUNIZIONE DEL COMPAGNO: RINCORSA, BARRIERA, AREA».
   Corpi accesi, telefono 384x758, orologio della pagina a passi di 40 ms: tempi di scena, non di parete.
   VERDE: chi batte corre (peso della corsa >= 0,8 e almeno 3 u di strada prima del calcio); nessuno a meno di 1,2 u dai quattro della barriera e
   nessuna coppia in area sotto 0,75 u; almeno sette di quelli in area fanno 1,5 u o piu' verso la porta; nessuno di loro sta sulla strada del
   pallone (a meno di 0,45 u in pianta quando il pallone e' sotto 1,9 u, portiere escluso).
   Punizione dell'eroe (scene 13 e 78): dal tiro in poi l'arbitro resta a piu' di 2 u dai quattro della barriera (rosso: sotto 1,2 in almeno una delle due scene; giro 3650: sul runner lento la 13 cambia di volta in volta, 1,40 e 2,58).
   ROSSO: rincorsa senza corsa, area ferma e (caso centrale) un corpo a meno di 0,6 u dalla barriera.
   Uso: node barriera-area-1769.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser, installCdnRoutes, openMatch, matchPhase, apriPartita780, sleep } from './lib/harness.mjs';
const SOLO = process.env.CPM_SOLO || '';
const CASI = [['saved', 82, 50, 52], ['goal', 78, 44, 52], ['wide', 81, 52, 46]];
const srv = await startServer(); const port = srv.address().port;
async function braccio(rosso) {
  const b = await launchBrowser(); const pg = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(pg);
  const errs = []; pg.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await pg.clock.install();
  await pg.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1769 = 1; }, rosso);
  await openMatch(pg, port, { name: 'Barriera1769' });
  const t0 = Date.now(); while (Date.now() - t0 < 60000 && (await matchPhase(pg)) !== 'playing') await sleep(400);
  await pg.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {}); await sleep(2500);
  const out = [];
  for (const c of CASI) {
    for (let k = 0; k < 8; k++) { try { await pg.clock.pauseAt(new Date(await pg.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    await pg.evaluate(q => { window.__CPM_G1769 = []; return window.__CPM_VIS926_FORCE(q[0], q[1], q[2], q[3]); }, c);
    for (let i = 0; i < 125; i++) { await pg.clock.runFor(40); if (await pg.evaluate(() => { const W = window.__CPM_G1769; return W.length && W[W.length - 1].u > 2.6; })) break; }
    out.push({ c, S: await pg.evaluate(() => window.__CPM_G1769) }); await pg.clock.runFor(4000); await pg.clock.resume(); await sleep(1500);
  }
  await b.close(); return { errs, out };
}
async function arbitro(gi, kind, esito, rosso) {
  const b = await launchBrowser(); try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara: async p => { await p.clock.install(); await p.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; if (r) window.__CPM_NO_G1769 = 1; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    await page.clock.runFor(1200);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(([k, o]) => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = o; window.__CPM_FORCE_KIND = k; window.__CPM_RESOLVE(0); }, [kind, esito]);
    let min = 99, n = 0;
    for (let i = 0; i < 56; i++) { await page.clock.runFor(60); // giro 3615: la rincorsa dell'eroe dura quasi un secondo di piu'

      const d = await page.evaluate(() => { const A = window.__CPM_AV1029(), r = A.find(q => q && q._isRef), w = A.filter(q => q && q.proc && q.proc._muro1760); if (!r || w.length < 3 || window.__CPM_PHASE() !== 'hl_result') return null; return Math.min(...w.map(q => Math.hypot(q.root.position.x - r.root.position.x, q.root.position.z - r.root.position.z))); });
      if (d != null) { n++; min = Math.min(min, d); } }
    return { min, n };
  } finally { await b.close().catch(() => {}); }
}
const di = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
function giudica(r, rosso) {
  let ok = !r.errs.length; if (!ok) console.log('❌ errori in pagina: ' + r.errs.join(' | '));
  for (const { c, S } of r.out) {
    const nome = `${rosso ? 'rosso' : 'verde'} · ${c.join(' ')}`, pr = S.filter(s => s.u >= -0.95 && s.u < 1.1);
    if (pr.length < 12 || S.length < 40 || S[0].m.length !== 4 || S[0].a.length < 9) { console.log(`❌ ${nome}: NON GIUDICATO (${S.length} campioni, barriera ${S[0]?.m.length}, area ${S[0]?.a.length})`); ok = false; continue; }
    const peso = Math.max(...pr.map(s => s.k[2])), rin = di(pr[0].k, pr.at(-1).k);
    let mu = 9, co = 9, str = 9; for (const s of S) { for (const a of s.a) for (const w of s.m) mu = Math.min(mu, di(a, w)); s.a.forEach((a, i) => s.a.forEach((o, j) => { if (j > i) co = Math.min(co, di(a, o)); })); if (s.u > 1.1 && s.b[1] < 1.9 && s.u < 2.3) for (const a of s.a) str = Math.min(str, di(a, [s.b[0], s.b[2]])); }
    const corsa = S[0].a.filter((a, i) => S.at(-1).a[i][0] - a[0] >= 1.5).length;
    const ko = []; /* giro 3614: la rincorsa vera e' di 2,9-3,0 u in 1,64 s, dettata dal piede d'appoggio della clip (prima 3,4 u in 0,88 s, troppo veloce): velocita' e durata le giudica rincorsa-3593, qui basta la strada fatta correndo */ if (peso < 0.8 || rin < 2.8) ko.push(`rincorsa senza corsa (peso ${peso.toFixed(2)}, ${rin.toFixed(1)} u)`); if (mu < (rosso ? 0.6 : 1.2)) ko.push(`corpo a ${mu.toFixed(2)} dalla barriera`); if (co < 0.75) ko.push(`due corpi in area a ${co.toFixed(2)}`); if (corsa < 7) ko.push(`in area corrono in ${corsa}`); if (str < 0.45) ko.push(`pallone attraverso un corpo (${str.toFixed(2)})`);
    const pass = rosso ? ko.some(k => /rincorsa/.test(k)) && ko.some(k => /corrono in 0/.test(k)) && (c[1] < 82 || ko.some(k => /barriera/.test(k))) : !ko.length; ok = ok && pass;
    console.log(`${pass ? '✅' : '❌'} ${nome}: rincorsa ${rin.toFixed(1)} u, peso corsa ${peso.toFixed(2)} · barriera-corpi ${mu.toFixed(2)} · corpi in area ${co.toFixed(2)} · corrono ${corsa}/${S[0].a.length} · pallone-corpi ${str.toFixed(2)}${ko.length ? ' · ' + ko.join('; ') : ''}`);
  }
  return ok;
}
const [v, r] = await Promise.all([SOLO === 'rosso' ? null : braccio(false), SOLO === 'verde' ? null : braccio(true)]);
let a = v ? giudica(v, false) : true, q = r ? giudica(r, true) : true;
let rossoVisto = false; const coda = [[13, 'blocked', 'fail'], [78, 'goal', 'success']].flatMap(c => [false, true].filter(x => !SOLO || (SOLO === 'rosso') === x).map(x => [...c, x]));
await Promise.all([0, 1].map(async () => { while (coda.length) { const [gi, k, e, rosso] = coda.shift(); let x; try { x = await arbitro(gi, k, e, rosso); } catch (err) { x = { min: null, n: 0, err: String(err).slice(0, 120) }; }
  const pass = x.n >= 15 && (rosso ? true : x.min > 2); if (!pass) { if (rosso) q = false; else a = false; } if (rosso && x.n >= 15 && x.min < 1.2) rossoVisto = true;
  console.log(`${pass ? '✅' : '❌'} ${rosso ? 'rosso' : 'verde'} · arbitro gi${gi} ${k}: ${x.n >= 15 ? `minimo ${x.min.toFixed(2)} u dalla barriera` : `NON GIUDICATO (${x.n} campioni) ${x.err || ''}`}`); } }));
if (SOLO !== 'verde' && !rossoVisto) { q = false; console.log('❌ rosso · arbitro: in nessuna delle due scene passa a meno di 1,2 u dalla barriera'); }
srv.close();
console.log(a && q ? '✅ barriera-area-1769: VERDE' : `❌ barriera-area-1769: ROSSO (verde ${a}, prova del rosso ${q})`); process.exit(a && q ? 0 : 1);
