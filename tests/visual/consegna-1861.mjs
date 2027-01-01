#!/usr/bin/env node
/* [giri 1861-1862 · PO-2088/2089] GUARDIANO «la punizione per un compagno» — `npm run consegna-1861`.
   MISURATO: 13 azioni di punizione che servono un compagno, se fallivano, prendevano gli esiti di un TIRO («palo», «parata»): nel 3D il pallone
   svoltava da solo a meta' volo e finiva sul palo passando nel piede del portiere (gi51). «Intercettato» rimbalzava in aria a 2-3 u da chi calcia,
   «fuori» restava in campo. Sulla punizione centrale, tolta la barriera, nessun avversario stava fra il pallone e la porta.
   VERDE: (A) quattro consegne fallite col loro esito vero: lente cross/onetwo, mai «palo», «parata» o «fuori» da tiro;
          (B) gi51 e gi13 intercettate: il pallone avanza verso la porta di almeno 5,5 u (6,5 fino al giro 3211: ci stavano dentro 1,9 u di pallone trascinato indietro prima del calcio) e arriva a meno di 4 u da un avversario fuori dalla barriera;
          (C) gi51 «fuori»: il pallone passa la linea di fondo e ci resta; il portiere non si tuffa in B e C;
          (D) gi13 alla scelta: almeno 4 avversari di movimento fuori dalla barriera oltre il pallone, nessuno nel corridoio del tiro.
   ROSSO (__CPM_NO_G1861 + __CPM_NO_G1862): lente «shot» in A, pallone respinto prima di 5 u in B (conta l'avanzamento: la strada totale somma anche il rotolo dopo il rimbalzo), in campo in C, al massimo 1 avversario in D.
   «Non giudicato» = rosso.  Uso: CPM_CHROME=… node consegna-1861.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
const srv = await startServer(), port = srv.address().port;
const CASI = ['51:0:', '14:0:', '15:2:', '161:1:', '51:0:intercepted', '13:2:intercepted', '51:0:out'];
async function prova(c, rosso) {
  const [gi, az, kind] = c.split(':'), b = await launchBrowser(), o = { c };
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 0.4 }, prepara: async p => {
      await p.clock.install(); await p.addInitScript(r => { if (r) { window.__CPM_NO_G1861 = 1; window.__CPM_NO_G1862 = 1; }
        window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_CONT121 = []; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), +gi); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(400);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
    await page.clock.runFor(1000);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    const foto = () => page.evaluate(() => { const B = window.__CPM_BALL(), A = window.__CPM_AV1029().filter(q => q && q.proc && q.root);
      return { b: [B.x - 50, (B.y - 50) * 0.68], gk: (A.find(q => q.proc._isGk && q.root.position.x > 30) || {})._gName || '', n: window.__CPM_CONT121.length,
        corpi: A.map(q => [q.root.position.x, q.root.position.z, q.proc._mur1760 ? 1 : 0, q.proc._isGk ? 1 : 0, q.proc._squadra1861 || '']) }; });
    o.scelta = await foto();
    await page.evaluate(([k, a]) => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; if (k) window.__CPM_FORCE_KIND = k; window.__CPM_RESOLVE(a); }, [kind, +az]);
    if (!kind) { await page.clock.runFor(300); o.d = await page.evaluate(() => (window.__CPM_D1861 || []).slice(-1)[0]); if (!o.d) throw new Error('decisione non vista'); }
    else { o.v = []; for (let i = 0; i < 130 && (o.v.length < 26); i++) { await page.clock.runFor(100); const f = await foto(); if (f.n) o.v.push(f); } if (o.v.length < 26) throw new Error('contatto non visto'); o.g = await page.evaluate(() => (window.__CPM_G1861 || []).slice(-1)[0] || null); }
  } catch (e) { o.err = String(e.message).slice(0, 140); }
  await b.close(); return o;
}
let ok = true; const fin = [];
for (const br of ['verde', 'rosso']) {
  if (process.env.CPM_SOLO && process.env.CPM_SOLO !== br) continue;
  const Q = [...CASI], E = {}; const lav = async () => { while (Q.length) { const c = Q.shift(); E[c] = await prova(c, br === 'rosso'); } }; await Promise.all([lav(), lav(), lav()]);
  const R = []; const met = (n, giud, bene, male, testo) => { const v = giud && (br === 'verde' ? bene : male); ok = ok && v; R.push(v); console.log(`  ${br} ${n} ${v ? 'ok' : giud ? 'KO' : 'NON GIUDICATO'}: ${testo}`); };
  const A = CASI.slice(0, 4).map(c => E[c]);
  met('A lente', A.every(o => !o.err), A.every(o => /cross|onetwo/.test(o.d.lente) && !/post|saved|wide/.test(o.d.tipo)), A.every(o => o.d && o.d.lente === 'shot'), A.map(o => o.err || `${o.c} ${o.d.lente}/${o.d.tipo}`).join(' · '));
  for (const c of ['51:0:intercepted', '13:2:intercepted']) { const o = E[c]; if (o.err) { met('B ' + c, false, 0, 0, o.err); continue; }
    const b0 = o.v[0].b, s = Math.max(...o.v.map(f => f.b[0])) - b0[0];
    met('B ' + c, true, s >= 5.5 && o.g && o.g.d < 8 && o.g.r < 4 && !o.v.some(f => f.gk === 'dive'), s < 5, `avanzamento verso la porta ${s.toFixed(1)} u · avversario all'arrivo ${o.g ? o.g.r + ' u' : 'nessuno'}`); }
  { const o = E['51:0:out']; if (o.err) met('C fuori', false, 0, 0, o.err); else { const x = o.v[o.v.length - 1].b[0]; met('C fuori', true, x > 48.6 && !o.v.some(f => f.gk === 'dive'), x < 48, `pallone alla fine a x ${x.toFixed(1)} (linea 48,6)`); } }
  { const o = E['13:2:intercepted']; if (o.err || !o.scelta.corpi.some(c => c[4])) met('D difesa', false, 0, 0, o.err || 'squadre non lette'); else {
    const L = o.scelta.corpi.filter(c => c[4] === 'away' && !c[2] && !c[3] && c[0] > o.scelta.b[0] + 2), cor = L.filter(c => Math.abs(c[1]) < 6).length;
    met('D difesa', true, L.length >= 4 && !cor, L.length <= 1 || cor >= 1 /* [giro 3132] oggi altre regole portano avversari oltre il pallone anche senza la 1862: il difetto resta visibile dal corridoio del tiro occupato, che il verde vieta */, `avversari oltre il pallone, barriera esclusa: ${L.length} · nel corridoio del tiro: ${cor}`); } }
  fin.push(`${br.toUpperCase()} ${R.every(Boolean) ? 'ok' : 'KO'}: ${R.filter(Boolean).length} prove su ${R.length}`);
}
srv.close(); for (const f of fin) console.log(f);
console.log(ok ? '✅ consegna-1861 VERDE' : '❌ consegna-1861 ROSSO'); process.exit(ok ? 0 : 1);
