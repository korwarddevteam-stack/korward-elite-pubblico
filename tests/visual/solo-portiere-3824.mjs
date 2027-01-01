#!/usr/bin/env node
/* [giro 3824 · PO-4051] GUARDIANO «davanti al solo portiere nessun difensore mura il tiro» — `npm run solo-portiere-3824`.
   MISURATO: in «Solo davanti al portiere!» il difensore piu' vicino sta a 8,5 u; quando il motore decideva «murato» il pallone tornava indietro senza
   che nessuno lo toccasse e il riquadro diceva «Murato dalla difesa». __CPM_MURA3824 (solo banco) scrive l'esito come lo scriverebbe il motore.
   VERDE: gi0 e gi10 (uno contro uno) raccontano una parata e il pallone arriva a meno di 0,8 u da un osso del portiere (misurato 0,1; col rosso 1,7); gi141 (tiro da fuori) resta murata.
   ROSSO (__CPM_NO_G3824): gi0 racconta un muro e il pallone non arriva al portiere.
   «Non giudicato» = rosso.  Uso: CPM_CHROME=… node solo-portiere-3824.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
const srv = await startServer(), port = srv.address().port;
async function prova(c, rosso) {
  const [gi, az] = c.split(':'), b = await launchBrowser(), o = { c };
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 0.4 }, prepara: async p => {
      await p.clock.install(); await p.addInitScript(r => { if (r) window.__CPM_NO_G3824 = 1; window.__CPM_NO_ESIT2112 = 1;
        window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_CONT121 = []; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), +gi); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(400);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
    await page.clock.runFor(1000);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(a => { window.__CPM_O2112 = []; window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_MURA3824 = 1; window.__CPM_RESOLVE(a); }, +az);
    let gk = 99, n = 0;
    for (let i = 0; i < 160 && n < 45; i++) { await page.clock.runFor(34); const f = await page.evaluate(() => { const B = window.__CPM_BALL(), x = B.x - 50, z = (B.y - 50) * 0.68;
        const K = window.__CPM_AV1029().find(q => q && q.proc && q.root && q.proc._isGk && q.root.position.x > 30); let d = null;
        if (K) { d = 99; K.root.traverse(w => { if (!w.isBone) return; w.updateWorldMatrix(true, false); const e = w.matrixWorld.elements; d = Math.min(d, Math.hypot(e[12] - x, e[14] - z)); }); }
        return { d, n: window.__CPM_CONT121.length }; });
      if (f.n) { n++; if (f.d != null) gk = Math.min(gk, f.d); } }
    if (n < 45) throw new Error('calcio non visto');
    const t = await page.evaluate(() => (window.__CPM_O2112 || []).slice(-1)[0] || null); if (!t) throw new Error('riquadro non visto');
    o.gk = +gk.toFixed(2); o.ovl = t.ovl; o.txt = t.txt; o.muro = /mura|difens|oppone|respint[ao] dalla/i.test(t.ovl + ' ' + t.txt);
  } catch (e) { o.err = String(e.message).slice(0, 140); }
  await b.close(); return o;
}
let ok = true; const fin = [];
for (const br of ['verde', 'rosso']) {
  if (process.env.CPM_SOLO && process.env.CPM_SOLO !== br) continue;
  const casi = br === 'verde' ? ['0:0', '10:1', '141:0'] : ['0:0'];
  const R = (await Promise.all(casi.map(async c => { let o = await prova(c, br === 'rosso'); if (o.err) o = await prova(c, br === 'rosso'); return o; }))).map(o => {/* una ripetizione dichiarata se la pagina non arriva in fondo */
    const deveMuro = br === 'rosso' || o.c === '141:0', v = !o.err && o.muro === deveMuro && (o.c === '141:0' || (br === 'rosso' ? o.gk > 1.2 : o.gk < 0.8));
    console.log(`  ${br} gi${o.c} ${v ? 'ok' : o.err ? 'NON GIUDICATO: ' + o.err : 'KO'}${o.err ? '' : `: «${o.ovl}» · «${o.txt}» · pallone-portiere ${o.gk} u`}`); return v; });
  const v = R.every(Boolean); ok = ok && v; fin.push(`${br.toUpperCase()} ${v ? 'ok' : 'KO'}: ${R.filter(Boolean).length} scene su ${R.length}`);
}
srv.close(); for (const f of fin) console.log(f);
console.log(ok ? '✅ solo-portiere-3824 VERDE' : '❌ solo-portiere-3824 ROSSO'); process.exit(ok ? 0 : 1);
