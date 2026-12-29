#!/usr/bin/env node
/* [giro 1767, PO-1994 — rosso __CPM_NO_G1767] GUARDIANO «IL RIGORISTA CALCIA DAVVERO», rigori (stesso ramo della serie finale) e punizioni dei compagni.
   Corpi accesi, telefono 384x758, orologio della pagina a passi di 25 ms: tempi di scena, non di parete.
   VERDE: prima del calcio il pallone sta a terra (centro <= 0,24 u) sul dischetto con l'ombra sotto (<= 0,1 u); la rincorsa e' di almeno 2,5 u (rigore);
   una clip di calcio suona una volta sola; il piede passa sul pallone (caviglia entro 0,45 u in pianta) a meno di 0,10 s dalla partenza, in velocita' (>= 5 u/s).
   ROSSO: il rigore perde almeno tre di queste misure. Uso: node calcio-serie-1767.mjs · CPM_SOLO=verde|rosso · CPM_TRACCIA=1 */
import { startServer, launchBrowser, installCdnRoutes, openMatch, matchPhase, sleep } from './lib/harness.mjs';
const SOLO = process.env.CPM_SOLO || '';
const CASI = [['rigore', 'goal'], ['rigore', 'saved'], ['rigore', 'goal', 'eroe'], ['rigore', 'wide', 'eroe'], ['punizione', 'goal', 78, 44, 52]];
const srv = await startServer(); const port = srv.address().port;
async function braccio(rosso) {
  const b = await launchBrowser(); const pg = await b.newPage({ viewport: { width: 384, height: 758 } }); await installCdnRoutes(pg);
  const errs = []; pg.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await pg.clock.install();
  await pg.addInitScript(r => { window.__CPM_GLB = true; if (r) window.__CPM_NO_G1767 = 1; }, rosso);
  await openMatch(pg, port, { name: 'Calcio1767' });
  const t0 = Date.now(); while (Date.now() - t0 < 60000 && (await matchPhase(pg)) !== 'playing') await sleep(400);
  await pg.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {}); await sleep(2500);
  const out = [];
  for (const c of CASI) for (let giro = 0; giro < 2; giro++) { // sul runner lento la prima scena puo' trovare i corpi non ancora pronti: si rifa' una volta sola
    for (let k = 0; k < 8; k++) { try { await pg.clock.pauseAt(new Date(await pg.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) { if (k === 7) throw e; } }
    await pg.evaluate(q => { window.__CPM_CALCIO1767 = []; return q[0] === 'rigore' ? window.__CPM_VIS204_FORCE(q[1], null, false, q[2] === 'eroe') : window.__CPM_VIS926_FORCE(q[1], q[2], q[3], q[4]); }, c);
    for (let i = 0; i < 150; i++) { await pg.clock.runFor(25); if (await pg.evaluate(t => { const W = window.__CPM_CALCIO1767; return W.length && W[W.length - 1].u > t + 0.7; }, c[0] === 'rigore' ? 0.85 : 1.1)) break; }
    const S = await pg.evaluate(() => window.__CPM_CALCIO1767); await pg.clock.runFor(4000); await pg.clock.resume(); await sleep(1500);
    if (S.length < 25 && !giro) { console.log(`  ${rosso ? 'rosso' : 'verde'} · ${c[0]} ${c[1]}: ${S.length} campioni, la scena si rifa'`); continue; }
    out.push({ c, S }); break;
  }
  await b.close(); return { errs, out };
}
function giudica(r, rosso) {
  let ok = !r.errs.length; if (!ok) console.log('❌ errori in pagina: ' + r.errs.join(' | '));
  for (const { c, S } of r.out) {
    const nome = `${rosso ? 'rosso' : 'verde'} · ${c[0]} ${c[1]}${c[2] === 'eroe' ? ' (eroe)' : ''}`, T = c[0] === 'rigore' ? 0.85 : 1.1, pr = S.filter(s => s.u >= 0 && s.u < T);
    if (process.env.CPM_TRACCIA) S.forEach(s => console.log(JSON.stringify(s)));
    if (pr.length < 10 || S.length < 25) { console.log(`❌ ${nome}: NON GIUDICATO (${S.length} campioni)`); ok = false; continue; }
    const p0 = pr[0].b, y = Math.max(...pr.map(s => s.b[1])), om = Math.max(...pr.filter(s => s.o).map(s => Math.hypot(s.o[0] - s.b[0], s.o[1] - s.b[2]))), p1 = c[0] === 'rigore' ? S.find(s => s.u >= -0.85) : pr[0], rin = Math.hypot(p1.k[0] - pr.at(-1).k[0], p1.k[1] - pr.at(-1).k[1])/* [giro 3593] la rincorsa vera parte 1,70 s prima del tocco: si conta tutta */;
    let best = null; for (const s of S) { if (Math.abs(s.u - T) > 0.45 || !s.g) continue; for (const l of ['fl', 'fr']) { const f = s[l], q = S[S.indexOf(s) - 2]; if (!f || !q || !q[l]) continue; const d = Math.hypot(f[0] - p0[0], f[2] - p0[2]), v = Math.hypot(f[0] - q[l][0], f[2] - q[l][2]) / Math.max(0.01, s.u - q.u); if (v >= 5 && (!best || d < best.d)) best = { v, d, u: s.u, l }; } }
    const calci = S.filter((s, i) => i && s.g && s.c && (S[i - 1].c !== s.c || S[i - 1].t > s.t + 0.1)).length;
    const ko = []; if (y > 0.24) ko.push(`pallone a quota ${y.toFixed(2)}`); if (!(om <= 0.1)) ko.push(`ombra a ${om.toFixed(2)} dal pallone`); if (c[0] === 'rigore' && rin < 2.5) ko.push(`rincorsa di ${rin.toFixed(1)}`);
    if (!best) ko.push('nessun gesto di calcio'); else if (Math.abs(best.u - T) > 0.10 || best.d > 0.45) ko.push(`piede sul pallone a ${(best.u - T).toFixed(2)} s dalla partenza, a ${best.d.toFixed(2)} u`); if (calci > 1) ko.push(`${calci} calci`);
    const pass = rosso ? (c[0] !== 'rigore' || ko.length >= 3) : !ko.length; ok = ok && pass;
    console.log(`${pass ? '✅' : '❌'} ${nome}: pallone ${y.toFixed(2)} · ombra ${om.toFixed(2)} · rincorsa ${rin.toFixed(1)} · piede ${best ? `${best.l} ${(best.u - T).toFixed(2)} s a ${best.v.toFixed(1)} u/s, ${best.d.toFixed(2)} dal pallone` : 'nessun calcio'}${ko.length ? ' · ' + ko.join('; ') : ''}`);
  }
  return ok;
}
const [v, r] = await Promise.all([SOLO === 'rosso' ? null : braccio(false), SOLO === 'verde' ? null : braccio(true)]);
srv.close(); const a = v ? giudica(v, false) : true, q = r ? giudica(r, true) : true;
console.log(a && q ? '✅ calcio-serie-1767: VERDE' : `❌ calcio-serie-1767: ROSSO (verde ${a}, prova del rosso ${q})`); process.exit(a && q ? 0 : 1);
