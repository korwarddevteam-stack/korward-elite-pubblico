#!/usr/bin/env node
/* [giro 2695 · PO-2922] GUARDIANO dei suoni del campo a tempo col 3D — `npm run campo-2695` (verde e rosso insieme; il rosso e' __CPM_NO_G2695).
   Corpi 3D accesi, audio vero sul banco (__CPM_AUDIO402). Si forza una scena, si risolve col tiro fallito e si guarda a OGNI fotogramma la scena:
   la partenza e' il contatto del piede (testimone __CPM_CONT121), l'arrivo la fine del volo (__CPM_ARCEND457). Contro quei due istanti si misura quando
   parte il suono del calcio e quando parte quello dell'esito.
   VERDE: il calcio mai oltre 2 fotogrammi (min 0,15 s) dalla partenza; l'esito entro la stessa tolleranza dall'arrivo;
   nessun suono rimasto in attesa. ROSSO: esito e calcio suonano alla scelta, prima del pallone. Una scena col pallone che non fa 4 u = NON
   GIUDICATA; ne servono almeno 6 su 8. */
import { startServer, launchBrowser, installCdnRoutes, openMatch, forceSituation, sleep } from './lib/harness.mjs';
const SCENE = [65, 67, 70, 93, 83, 100, 115, 143];/* tiri e colpi di testa, tutti falliti: la scelta del tipo resta al gioco */
async function braccio(rosso, scene) {
  const srv = await startServer(), b = await launchBrowser(), pg = await b.newPage({ viewport: { width: 412, height: 915 }, deviceScaleFactor: 0.5 }); const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await installCdnRoutes(pg); await pg.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_AUDIO402 = true; if (r) window.__CPM_NO_G2695 = true; }, rosso);
  await openMatch(pg, srv.address().port); await pg.mouse.click(4, 4); await pg.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 60000 }).catch(() => {});
  await pg.waitForFunction(() => { const s = window.__CPM_AUDIO172 && __CPM_AUDIO172(); return s && s.ready; }, null, { timeout: 20000 }).catch(() => {});
  const R = [];
  for (const gi of scene) {
    await pg.evaluate(() => { window.__CPM_FROZEN = false; }); await forceSituation(pg, gi, { settle: 2500, choose: true });
    const d = await pg.evaluate(async () => {
      window.__CPM_FORCE_OUTCOME = 'fail'; const n0 = __CPM_CAMPO2695().log.length, S = []; let con = 0, fin = 0; window.__CPM_CONT121 = []; window.__CPM_ARCEND457 = []; const t0 = performance.now(); window.__CPM_RESOLVE(0);
      await new Promise(f => { const L = () => { const b = window.__CPM_BALL && __CPM_BALL(); if (b) S.push([performance.now(), b.x, b.y * 0.68, b.worldY]); const c = __CPM_CAMPO2695(), q = __CPM_CONT121.find(x => x.act); if (q && !con) con = performance.now(); if (con && !fin && __CPM_ARCEND457.some(x => x.res)) fin = performance.now(); if (performance.now() - t0 > 40000 || (S.length > 20 && !c.attesa && fin && performance.now() - fin > 600)) f(); else requestAnimationFrame(L); }; requestAnimationFrame(L); });
      return { t0, S, con, fin, log: __CPM_CAMPO2695().log.slice(n0), attesa: __CPM_CAMPO2695().attesa, fase: __CPM_PHASE() };
    }); const kind = (d.log.find(l => /^esito/.test(l[0])) || [''])[0].slice(6);
    /* quanta strada fa il pallone fra calcio e arrivo: i due testimoni della scena devono raccontare un tiro vero */
    const dove = t => d.S.find(p => p[0] >= t) || d.S.at(-1), p0 = d.con && dove(d.con), p1 = d.fin && dove(d.fin), str = p0 && p1 ? Math.hypot(p1[1] - p0[1], p1[2] - p0[2], p1[3] - p0[3]) : 0;
    const fot = d.S.length > 1 ? (d.S.at(-1)[0] - d.S[0][0]) / (d.S.length - 1) : 0, q = re => { const x = d.log.find(l => re.test(l[0])); return x ? x[1] : null; };
    /* [giro 3510] il fotogramma piu' lungo attorno a un istante: sul runner uno solo da mezzo secondo mette mezzo secondo fra suono e testimone (gi70), e la media non lo vede */
    const buco = t => { let m = 0; for (let i = 1; i < d.S.length; i++) if (t && d.S[i][0] > t - 700 && d.S[i - 1][0] < t + 700) m = Math.max(m, d.S[i][0] - d.S[i - 1][0]); return m; };
    const col = q(/^colpo/), es = q(/^esito/); R.push({ gi, kind, bp: buco(d.con), ba: buco(d.fin), fot: Math.round(fot), part: str > 4 ? d.con - d.t0 : null, arr: d.fin ? d.fin - d.t0 : null, str: +str.toFixed(1), col: col == null ? null : col - d.t0, es: es == null ? null : es - d.t0, via: d.log.filter(l => /^campo|^strato/.test(l[0])).map(l => l[0]).join(' '), attesa: d.attesa });
  }
  const file = await pg.evaluate(() => __CPM_CAMPO2695().file); await b.close(); srv.close(); return { R, errs, file };
}
const meta = SCENE.length / 2, [v1, v2, r1] = await Promise.all([braccio(false, SCENE.slice(0, meta)), braccio(false, SCENE.slice(meta)), braccio(true, SCENE.slice(0, meta))]);
const s = v => v == null ? '—' : (v / 1000).toFixed(2), st = []; const ok = (n, c, i) => st.push([n, !!c, i]);
for (const [n, L] of [['verde', v1.R.concat(v2.R)], ['rosso', r1.R]]) for (const r of L) console.log(`[${n}] gi${r.gi}/${r.kind}: pallone parte ${s(r.part)} arriva ${s(r.arr)} (${r.str} u, ${r.fot} ms a fotogramma) · calcio ${s(r.col)} · esito ${s(r.es)} · ${r.via}`);
const V = v1.R.concat(v2.R), G = V.filter(r => r.part != null), RG = r1.R.filter(r => r.part != null), tol = (r, b) => Math.max(150, 2.2 * r.fot, 1.2 * b);
ok('file caricati, pagina pulita', v1.file === 10 && r1.file === 0 && !v1.errs.concat(v2.errs, r1.errs).length, `${v1.file} file ${v1.errs.concat(v2.errs, r1.errs).join()}`);
ok('scene giudicate', G.length >= 6 && RG.length >= 3, `${G.length}/8 verdi, ${RG.length}/4 rosse`);
ok('il calcio suona col pallone', G.every(r => r.col != null && Math.abs(r.col - r.part) <= tol(r, r.bp)), G.map(r => s(r.col - r.part)).join(' · ') + ' s');
ok("l'esito suona quando il pallone arriva", G.every(r => r.es != null && Math.abs(r.es - r.arr) <= tol(r, r.ba)), G.map(r => s(r.es - r.arr)).join(' · ') + " s dall'arrivo");
ok('nessun suono resta in attesa', V.every(r => !r.attesa), '');
ok('il rosso vede il difetto', RG.every(r => r.col != null && r.col < r.part - 200), RG.map(r => s(r.col - r.part)).join(' · ') + ' s dal pallone');
for (const [n, c, i] of st) console.log(`${c ? '✓' : '✗'} ${n} — ${i}`); const ko = st.filter(x => !x[1]); console.log(ko.length ? `ROSSO: ${ko.map(x => x[0]).join(' | ')}` : 'VERDE: tutto a posto'); process.exit(ko.length ? 1 : 0);
