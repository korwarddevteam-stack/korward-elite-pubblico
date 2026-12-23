#!/usr/bin/env node
/* [giro 1287 PO-1514] GUARDIANO «il cross respinto si ferma sul difensore, non arriva al centro dell'area».
   Il cross con esito MURATO non aveva ramo suo in src/12: il pallone volava sul bersaglio della variante e del rifinitore (giro 364 / 6.74)
   e restava al centro dell'area (x 89) per 20 s, mentre riquadro e cronaca dicevano «il difensore respinge il cross» (partita vera seme
   103 h06; banco gi16/gi91/gi102 forzati «blocked» 3 su 3). Scene forzate, esito «blocked» (__CPM_FORCE_KIND), corpi, teatro e costruzione
   accesi, 412x915. Il testimone __CPM_G1287 (entrambi i bracci) porta il punto del cross e il bersaglio che il cross avrebbe avuto.
   Verde: su ogni scena il pallone durante l'esito non arriva MAI a meno di 6 u dal bersaglio del cross (e il bersaglio e' ad almeno 12 u).
   Rosso (CPM_ROSSO1287=1 → __CPM_NO_G1287): il pallone ci arriva in almeno 2 scene su 3. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes, openMatch, sleep } = await import('./lib/harness.mjs');
const ROSSO = process.env.CPM_ROSSO1287 === '1';
const SC = (process.env.CPM_SC1287 || '16:0,91:0,102:2').split(',').map(s => s.split(':').map(Number));
const srv = await startServer(); const port = srv.address().port; const b = await launchBrowser();
const ris = []; const errori = [];
for (const [gi, ai] of SC) {
  const page = await b.newPage({ viewport: { width: 412, height: 915 } }); await installCdnRoutes(page);
  page.on('pageerror', e => errori.push(String(e).slice(0, 200)));
  await page.addInitScript(r => { window.__CPM_GLB = true; window.__CPM_PRESENT = 1; window.__CPM_CINE = 1; window.__CPM_REALWAIT = 1; window.__CPM_TOD = 'night';
    window.__CPM_FORCE_OUTCOME = 'fail'; window.__CPM_FORCE_KIND = 'blocked'; window.__CPM_REC1287 = 1; if (r) window.__CPM_NO_G1287 = 1; }, ROSSO);
  await openMatch(page, port); await page.waitForFunction(() => window.__CPM_GLB_READY === true, null, { timeout: 90000 }).catch(() => {}); await sleep(600);
  await page.evaluate(g => window.__CPM_FORCE_SIT(g, true), gi).catch(() => {});
  const t0 = Date.now(); let resolved = false, sawIntro = false, tRes = 0, n = 0, maxX = 0; const campioni = [];
  while (Date.now() - t0 < 30000) {
    const ph = await page.evaluate(() => window.__CPM_PHASE && window.__CPM_PHASE()).catch(() => '?');
    if (ph === 'hl_intro') { sawIntro = true; await page.mouse.click(206, 560).catch(() => {}); }
    else if (ph === 'hl_choose') sawIntro = sawIntro || (Date.now() - t0 > 2500);
    if (ph === 'hl_choose' && sawIntro && !resolved) { await sleep(1500); resolved = true; tRes = Date.now(); await page.evaluate(a => window.__CPM_RESOLVE(a), ai).catch(() => {}); }
    if (resolved && ph === 'hl_result') { const st = await page.evaluate(() => { const S = window.__CPM_STATE && window.__CPM_STATE(); return S && S.ok ? [S.ball.x, S.ball.y] : null; }).catch(() => null);
      if (st) { n++; maxX = Math.max(maxX, st[0]); campioni.push(st); } }
    if (resolved && ph !== 'hl_result' && Date.now() - tRes > 3000) break;
    if (resolved && Date.now() - tRes > 14000) break;
    await sleep(250);
  }
  const G = await page.evaluate(() => window.__CPM_G1287 || []).catch(() => []);
  const g0 = G[0] || null; const T = g0 ? [g0.orig[0] + 50, g0.orig[1] / 0.68 + 50] : null, B = g0 ? [g0.b[0] + 50, g0.b[1] / 0.68 + 50] : null;
  const dl = (p, q) => Math.hypot(p[0] - q[0], (p[1] - q[1]) * 0.68);
  const dMin = T ? Math.min(...campioni.map(c => dl(c, T))) : null, lung = T ? dl(B, T) : null;
  ris.push({ gi, ai, n, maxX: +maxX.toFixed(1), g: G.length, lung: lung != null ? +lung.toFixed(1) : null, dMin: dMin != null ? +dMin.toFixed(1) : null, dif: g0 ? g0.dif : null });
  await page.close();
}
await b.close(); srv.close();
console.log(`[cross-murato-1287] braccio ${ROSSO ? 'ROSSO (__CPM_NO_G1287)' : 'VERDE'}`);
for (const r of ris) console.log(`  gi${r.gi}:${r.ai} campioni ${r.n} · cross lungo ${r.lung} u · pallone al piu' a ${r.dMin} u dal bersaglio · x max ${r.maxX} · testimone ${r.g} · difensore a ${r.dif}`);
if (errori.length) { console.log('ROSSO: errori di pagina', errori.slice(0, 3)); process.exit(1); }
if (ris.some(r => r.n < 3 || r.g < 1 || r.lung < 12)) { console.log('ROSSO: non giudicato — esito senza campioni, senza testimone o cross corto'); process.exit(1); }
if (ROSSO) { const k = ris.filter(r => r.dMin < 6).length; const ok = k >= 2; console.log(ok ? `VERDE del braccio rosso: senza correzione il cross arriva dove era diretto in ${k} scene su ${ris.length}` : 'ROSSO: il braccio rosso non mostra il difetto'); process.exit(ok ? 0 : 1); }
const ok = ris.every(r => r.dMin >= 6);
console.log(ok ? 'VERDE: ogni cross murato si ferma sul difensore' : 'ROSSO: un cross murato arriva dove era diretto'); process.exit(ok ? 0 : 1);
