#!/usr/bin/env node
/* [giro 2031 PO-2258 · Antonio 23/12 «le parate dei portieri» irreali]
   GUARDIANO «il portiere non va addosso a chi tira». Corpi accesi, tre tiri dal limite parati (gi0, gi10, gi12): al calcio si legge
   la distanza in pianta fra il pallone e il portiere (testimone __CPM_GKACT.d148). Prima: 0,2-1,5 u su gi10 e gi12, il pallone non volava.
   Verde: ogni tiro parte ad almeno 2,3 u dal portiere. Rosso (__CPM_NO_G2031 e __CPM_NO_G2762: dal giro 2762 si tira gia' da piu' lontano e il caso da solo non capita piu'; idem 3510 e 3512): almeno un tiro a meno di 1,8 u.
   Meno di 2 tiri giudicati = non giudicato = rosso. CPM_CASI="gi:azione,..." per scene nominate. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, apriPartita780, sleep } = await import('./lib/harness.mjs');
const CASI = (process.env.CPM_CASI || '10:0,12:0,0:0').split(',').map(s => s.split(':').map(Number));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const MIN = 2.3, ROSSO = 1.8;

async function scena(gi, az, flag) {
  const prepara = p => p.addInitScript(f => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_TOD = 'day'; if (f) for (const n of f.split(',')) window[n] = 1; }, flag);
  const { page } = await apriPartita780(b, port, { name: 'Tiro' + gi }, { pagina: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 1 }, prepara });
  let d = null;
  try {
    await page.waitForFunction(() => (window.__CPM_MXCLIP | 0) > 0, null, { timeout: 120000 }).catch(() => {});
    await page.evaluate(g => { window.__CPM_FORCE_INTRO = 1; window.__CPM_FORCE_SIT(g, true); }, gi);
    await page.waitForFunction(g => { try { return window.__CPM_CURSIT().gi === g && /hl_intro|hl_move/.test(window.__CPM_PHASE()); } catch (e) { return false; } }, gi, { timeout: 20000 }).catch(() => {});
    for (let i = 0; i < 60 && await page.evaluate(() => window.__CPM_PHASE()) !== 'hl_choose'; i++) { await page.mouse.click(206, 560).catch(() => {}); await sleep(500); }
    await sleep(1500);
    await page.evaluate(() => { window.__CPM_GKACT = {}; window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'saved'; });
    const t0 = Date.now(); let g = null;
    while (Date.now() - t0 < 60000) { g = await page.evaluate(k => { if (window.__CPM_PHASE() !== 'hl_result' && !window.__R) window.__CPM_RESOLVE(k); else window.__R = 1; return window.__CPM_GKACT.d148 || null; }, az); if (g) break; await sleep(400); }
    if (g) d = +Math.hypot(g.gx - g.sx, g.gz - g.sz).toFixed(2);
  } catch (e) { console.log('  errore', String(e).slice(0, 160)); }
  await page.close().catch(() => {});
  console.log(`  ${flag ? 'rosso' : 'verde'} gi${gi} az${az}: pallone a ${d} u dal portiere al calcio`);
  return d;
}
const braccio = async flag => { const r = await Promise.all(CASI.map(([g, a]) => scena(g, a, flag))); for (let i = 0; i < r.length; i++) if (r[i] == null) { console.log('  (scena non giudicata: la rifaccio una volta da sola)'); r[i] = await scena(...CASI[i], flag); } return r.filter(x => x != null); };
const V = await braccio(''), R = await braccio('__CPM_NO_G2031,__CPM_NO_G2762,__CPM_NO_G3510,__CPM_NO_G3512');
await b.close(); srv.close();
const okV = V.length >= 2 && Math.min(...V) >= MIN, okR = R.length >= 2 && Math.min(...R) < ROSSO;
console.log(`verde: ${V.join(' · ')} u — rosso: ${R.join(' · ')} u`);
console.log(okV && okR ? 'TIRO-ADDOSSO-2031 VERDE' : `TIRO-ADDOSSO-2031 ROSSO (${okV ? '' : 'il portiere e\' addosso a chi tira o meno di 2 tiri; '}${okR ? '' : 'il braccio rosso non separa'})`);
process.exit(okV && okR ? 0 : 1);
