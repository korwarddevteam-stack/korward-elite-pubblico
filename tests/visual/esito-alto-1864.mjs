#!/usr/bin/env node
/* [giro 1864 · PO-2091] GUARDIANO «col riquadro dell'esito chi ha tirato non finisce sotto il tabellone» — `npm run esito-alto-1864`.
   MISURATO (gi19 tiro murato dalla fascia, telefono 384x758, camera del fotogramma DISEGNATO, testimone __CPM_G241W + rettangolo della tela):
   quando si apre il riquadro la tela sale di 18vh e il petto dell'eroe arrivava a 0,10 della finestra, con la testa sotto il tabellone.
   GLB acceso, orologio finto a passi di 33 ms, dal calcio a 3 s dopo. La salita della tela dura 0,32 s: si giudica dal decimo passo in poi.
   VERDE: in ogni scena il petto resta sempre oltre 0,15 della finestra. ROSSO (__CPM_NO_G1864): sulla scena 19 sotto 0,13 per almeno 5 passi.
   [giro 3132 PO-3359] Il rosso gira solo a mano (CPM_SOLO=rosso): spento il 1864 il petto resta a 0,29-0,34 (7 scene), spenti anche 1800, 1803, 2118 e
   2369 a 0,20-0,26: oggi tiene l'eroe in basso anche la regia del finale, e il difetto di allora (0,10) non si riproduce piu'. Il verde, che e' cio'
   che vede chi gioca, resta giudicato su entrambe le scene.
   «Non giudicato» (contatto non visto, riquadro non aperto, meno di 40 passi, errore) = rosso.
   Uso: CPM_CHROME=… node esito-alto-1864.mjs · CPM_SOLO=verde|rosso · CPM_SCENE=gi:azione:esito,… */
import { startServer, launchBrowser, sleep, apriPartita780 } from './lib/harness.mjs';
if (!process.env.CPM_CHROME) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const SCENE = (process.env.CPM_SCENE || '19:2:blocked,49:2:blocked').split(',');
const srv = await startServer(), port = srv.address().port;
async function scena(c, rosso) {
  const [gi, az] = c.split(':').map(Number), gol = c.endsWith('goal'), b = await launchBrowser(), o = { c };
  try {
    const { page } = await apriPartita780(b, port, { name: 'Porta1765' }, { pagina: { viewport: { width: 384, height: 758 }, deviceScaleFactor: 1 }, prepara: async p => { await p.clock.install(); await p.addInitScript(r => { window.__CPM_REC241 = 1; if (r) window.__CPM_NO_G1864 = 1; window.__CPM_GLB = true; window.__CPM_CINE = 1; window.__CPM_PRESENT = 1; window.__CPM_FORCE_INTRO = 1; window.__CPM_TOD = 'day'; window.__CPM_CONT121 = []; }, rosso); } });
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 90000 });
    await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi);
    await page.waitForFunction(() => window.__CPM_PHASE && window.__CPM_PHASE() === 'hl_choose', null, { timeout: 60000 }); await sleep(500);
    for (let k = 0; k < 8; k++) { try { await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 100 + k * 300)); break; } catch (e) {} }
    await page.clock.runFor(1200);
    for (let k = 0; k < 40 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; k++) { await page.clock.runFor(132); if (await page.evaluate(() => window.__CPM_PHASE()) === 'hl_choose') await page.clock.runFor(1000); }/* [giro 4074] sul banco carico l'introduzione era ancora in corso: la scelta veniva scartata e la scena restava «non giudicata» */
    await page.evaluate(([a, g, k]) => { window.__CPM_FROZEN = false; window.__CPM_FORCE_OUTCOME = g ? 'success' : 'fail'; if (!g) window.__CPM_FORCE_KIND = k; window.__CPM_RESOLVE(a); }, [az, gol, c.split(':')[2]]);
    const R = []; let dopo = 0;
    for (let i = 0; i < 260 && dopo < 95; i++) { await page.clock.runFor(33);
      const r = await page.evaluate(() => { const L = window.__CPM_G241W || [], w = L[L.length - 1]; if (!w || w.ph !== 'hl_result') return null;
        const cv = document.querySelector('[data-cpm="vista3d-box"] canvas'), q = cv.getBoundingClientRect(), b = document.querySelector('[data-cpm="vista3d-box"]').getBoundingClientRect();
        return { c: window.__CPM_CONT121.length, su: -new DOMMatrix(getComputedStyle(cv).transform).f, y: (q.top + (1 - w.hn[1]) / 2 * q.height - b.top) / b.height }; });
      if (r && r.c) { dopo++; if (r.su > 100) R.push(r.y); } }
    if (R.length < 40) throw new Error('riquadro aperto per ' + R.length + ' passi');
    const S = R.slice(10); o.n = S.length; o.min = Math.min(...S); o.bassi = S.filter(y => y < 0.13).length;
  } catch (e) { o.err = String(e.message).slice(0, 120); }
  await b.close(); return o;
}
let ok = true; const fin = [];
for (const br of process.env.CPM_SOLO ? [process.env.CPM_SOLO] : ['verde']) {
  const L = await Promise.all((br === 'rosso' ? SCENE.slice(0, 1) : SCENE).map(c => scena(c, br === 'rosso')));
  for (const o of L) console.log(`  ${br} scena ${o.c}: ` + (o.err ? 'NON GIUDICATA ' + o.err : `petto dell'eroe al punto piu' alto ${o.min.toFixed(3)} della finestra · passi sotto 0,13: ${o.bassi} su ${o.n}`));
  const giud = L.every(o => !o.err), v = giud && (br === 'verde' ? L.every(o => o.min >= 0.15) : L[0].bassi >= 5); ok = ok && v;
  fin.push(`${br.toUpperCase()} ${v ? 'ok' : giud ? 'KO' : 'NON GIUDICATO'}: ` + L.map(o => `${o.c} ${o.err || o.min.toFixed(3) + ' / ' + o.bassi}`).join(' · '));
}
srv.close(); console.log(fin.join('\n')); console.log(ok ? '✅ esito-alto-1864 VERDE' : '❌ esito-alto-1864 ROSSO'); process.exit(ok ? 0 : 1);
