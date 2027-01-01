#!/usr/bin/env node
/* [giro 3855 · PO-4082] GUARDIANO «chi sceglie Scatta e tira scatta davvero» — `npm run scatto-tira-3855`.
   MISURATO: «Sprint e tiro», «Scatta e tira», «Accelera e batti il portiere» (14 azioni) usavano la regia del tiro dal limite: l'eroe
   faceva 0,2-1,4 u e calciava quasi da fermo da circa 30 m. Ora corre col pallone (7-18 u) e poi calcia.
   VERDE: dal via dell'esito al calcio l'eroe corre almeno 6 u, calcia da meno di 29,5 u dalla porta e il pallone arriva oltre x 36 (anche quando
   il tiro e' parato: gi38 e gi141, senza la parola «tiro» nell'etichetta, prima finivano in un contrasto).
   ROSSO (__CPM_NO_G3855): l'eroe corre meno di 2,5 u.
   «Non giudicato» = rosso.  Uso: CPM_CHROME=… node scatto-tira-3855.mjs · CPM_SOLO=verde|rosso */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
const srv = await startServer(), port = srv.address().port;
async function prova(c, rosso) {
  const [gi, az, es] = c.split(':'), b = await launchBrowser(), o = { c };
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 0.4 }, prepara: async p => {
      await p.clock.install(); await p.addInitScript(r => { if (r) window.__CPM_NO_G3855 = 1; window.__CPM_NO_ESIT2112 = 1;
        window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 }).catch(() => {});
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), +gi); await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(400);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
    await page.clock.runFor(1000);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(([a, e]) => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = e === 'parato' ? 'fail' : 'success'; if (e === 'parato') window.__CPM_FORCE_KIND = 'saved'; window.__CPM_RESOLVE(a); }, [+az, es]);
    let via = null, dopo = 0; o.xm = -50;
    for (let i = 0; i < 220 && dopo < 60; i++) { await page.clock.runFor(34); const f = await page.evaluate(() => { const B = window.__CPM_BALL(), h = window.__CPM_AV1029().find(q => q && q.proc && q.proc._isHero).proc.position; return { p: window.__CPM_PHASE(), x: h.x, z: h.z, bx: B.x - 50, bz: (B.y - 50) * 0.68 }; });
      if (f.p !== 'hl_result') { if (via) break; continue; }
      if (!via) via = f;
      if (!dopo && Math.hypot(f.bx - f.x, f.bz - f.z) > 2.2 && f.bx > f.x) { o.corsa = +Math.hypot(f.x - via.x, f.z - via.z).toFixed(1); o.dist = +Math.hypot(48.6 - f.x, f.z).toFixed(1); dopo = 1; }
      if (dopo) { dopo++; o.xm = Math.max(o.xm, f.bx); } }
    if (o.corsa == null) { if (!via) throw new Error('esito non visto'); o.corsa = -1; o.dist = 99; }
    o.xm = +o.xm.toFixed(1);
  } catch (e) { o.err = String(e.message).slice(0, 140); }
  await b.close(); return o;
}
let ok = true; const fin = [];
for (const br of ['verde', 'rosso']) {
  if (process.env.CPM_SOLO && process.env.CPM_SOLO !== br) continue;
  const casi = br === 'verde' ? ['22:0:gol', '47:1:gol', '38:1:parato', '141:1:parato'] : ['22:0:gol', '47:1:gol'], R = [];
  for (let i = 0; i < casi.length; i += 2) R.push(...await Promise.all(casi.slice(i, i + 2).map(async c => { let o = await prova(c, br === 'rosso'); if (o.err) o = await prova(c, br === 'rosso'); return o; })));/* una ripetizione dichiarata se la pagina non arriva in fondo */
  const G = R.map(o => { const v = !o.err && (br === 'rosso' ? o.corsa >= 0 && o.corsa < 2.5 : o.corsa >= 6 && o.dist < 29.5 && o.xm > 36);
    console.log(`  ${br} gi${o.c} ${v ? 'ok' : o.err ? 'NON GIUDICATO: ' + o.err : o.corsa < 0 ? 'KO: il pallone non parte mai verso la porta' : 'KO'}${o.err ? '' : `: corsa ${o.corsa} u · calcia a ${o.dist} u dalla porta · il pallone arriva a x ${o.xm}`}`); return v; });
  const v = G.every(Boolean); ok = ok && v; fin.push(`${br.toUpperCase()} ${v ? 'ok' : 'KO'}: ${G.filter(Boolean).length} scene su ${G.length}`);
}
srv.close(); for (const f of fin) console.log(f);
console.log(ok ? '✅ scatto-tira-3855 VERDE' : '❌ scatto-tira-3855 ROSSO'); process.exit(ok ? 0 : 1);
