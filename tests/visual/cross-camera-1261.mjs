#!/usr/bin/env node
/* [giro 1261 PO-1488 · Antonio 21-22/12 «scene 3D credibili e realistiche»] GUARDIANO «sul cross che arriva si vedono eroe e pallone».
   Prima, sul colpo di testa e sulla volee da cross (gi7 «Colpo di testa», gi171 «Colpo di testa in corsa»), all'inizio dell'esito il
   pallone nasce dal crossatore a ~22 u e l'inquadratura a due del giro 96a vuole la camera DIETRO l'eroe sulla linea pallone-eroe,
   cioe' dall'altra parte rispetto a dove sta. La regola del giro 241 («mai attraverso l'eroe») trasformava il viaggio in una
   deviazione sul fianco dell'eroe: per tutto il volo la camera restava bassa di lato, prato e tribuna nel quadro, eroe sul bordo
   (ndc x 0,87-0,93) e pallone fuori quadro (ndc x -5..-11). Ora (src/12, blocco 96a) la regia stacca sul controcampo (scatto sotto il
   nero del 7.471/792), una volta per scena.
   Misura (corpi accesi, teatro e costruzione accesi, 412x915, pagina nuova per scena): nei campioni dell'esito col pallone a piu' di
   8 u dall'eroe (il volo del cross), quota con eroe E pallone nel quadro (|ndc| <= 1). Testimone __CPM_C1261 (stacchi chiesti).
   Verde: su entrambe le scene almeno 3 campioni, stacco chiesto, quota >= 0,5. Rosso (__CPM_NO_G1261, gi7): nessuno stacco e quota < 0,3. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
async function scena(gi, esito, flag) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  await page.addInitScript(([f, e]) => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'night';
    window.__CPM_FORCE_OUTCOME = e; if (e === 'fail') window.__CPM_FORCE_KIND = 'blocked'; if (f) window[f] = 1; window.__CPM_NO_G1282 = 1; window.__CPM_NO_G2114 = 1;/* [giro 2368] dal 2114 se il pallone arriva alle spalle dell'eroe la camera resta dietro di lui verso la porta, senza stacco: qui si misura lo stacco, che vale per gli altri arrivi */  }, [flag, esito]);/* [giro 1282] sul banco il pallone nasce sull'eroe e la costruzione (il volo del cross che questo guardiano misura) ora non si gioca: la si riaccende per misurare lo stacco, che in partita vale per il cross del motore (_o26) */
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  /* la fase subito dopo la forzatura e' ancora la vecchia (lezione 237e4201): si aspetta che la scena sia davvero partita */
  await page.waitForFunction(() => { const f = window.__CPM_PHASE && window.__CPM_PHASE(); return f === 'hl_intro' || f === 'hl_choose'; }, null, { timeout: 20000 }).catch(() => {});
  const t0 = Date.now(); let risolto = false, n = 0, ok = 0; const righe = [];
  while (Date.now() - t0 < 30000) {
    const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => '?');
    if (ph === 'hl_intro' && Date.now() - t0 > 1200) await page.mouse.click(206, 560).catch(() => {});
    if (ph === 'hl_choose' && !risolto && Date.now() - t0 > 3500) { risolto = true; await page.evaluate(() => window.__CPM_RESOLVE(0)).catch(() => {}); }
    if (risolto && ph === 'playing') break;
    if (risolto && ph === 'hl_result') {
      const s = await page.evaluate(() => { const S = window.__CPM_STATE && window.__CPM_STATE(); if (!S || !S.ok || !S.hero.ndc || !S.ball.ndc) return null;
        return { d: Math.hypot(S.ball.x - S.hero.x, (S.ball.y - S.hero.y) * 0.68), h: [S.hero.ndc.x, S.hero.ndc.y], b: [S.ball.ndc.x, S.ball.ndc.y] }; }).catch(() => null);
      if (s && s.d > 8) { n++; const dentro = p => Math.abs(p[0]) <= 1 && Math.abs(p[1]) <= 1; const v = dentro(s.h) && dentro(s.b); if (v) ok++;
        righe.push(`${s.d.toFixed(0)}:${s.h.map(x => x.toFixed(2))}/${s.b.map(x => x.toFixed(1))}${v ? '' : '*'}`); }
      if (s && s.d <= 8 && n > 0) break; /* il volo e' finito: il resto dell'esito lo giudicano altri guardiani */
    }
    await sleep(120);
  }
  const c = await page.evaluate(() => window.__CPM_C1261 | 0).catch(() => 0);
  await page.close();
  return { gi, esito, n, ok, q: n ? ok / n : 0, c, righe };
}
const rosso = !!process.env.CPM_ROSSO1261;
const casi = rosso ? [[7, 'fail']] : [[7, 'fail'], [171, 'success']];
const out = [];
for (const [gi, es] of casi) out.push(await scena(gi, es, rosso ? '__CPM_NO_G1261' : ''));
await b.close(); srv.close();
let verde = true;
for (const r of out) {
  const giud = rosso ? (r.n >= 3 && r.c === 0 && r.q < 0.3) : (r.n >= 3 && r.c >= 1 && r.q >= 0.5);
  if (!giud) verde = false;
  console.log(`gi${r.gi} ${r.esito}: campioni del volo ${r.n}, eroe e pallone nel quadro ${r.ok} (${(r.q * 100).toFixed(0)}%), stacchi ${r.c} ${giud ? 'OK' : 'NO'}`);
  console.log('   ' + r.righe.join(' '));
}
console.log(`${rosso ? 'BRACCIO ROSSO (__CPM_NO_G1261)' : 'BRACCIO VERDE'}: ${verde ? (rosso ? 'il guardiano vede il difetto' : 'PASS') : 'FAIL'}`);
process.exit(verde ? 0 : 1);
