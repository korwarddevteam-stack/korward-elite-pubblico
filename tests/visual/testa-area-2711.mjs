#!/usr/bin/env node
/* [giro 2711 PO-2938] GUARDIANO: IL GOL DI TESTA SI FA IN AREA. Legge il catalogo delle scene nella pagina vera: ogni azione d'attacco in area che offre un colpo di testa
   a rete nasce con x >= 84 (linea dell'area del motore) e la zona di partenza sta dentro quella di movimento. Rosso (__CPM_NO_G2711): almeno 8 scene nascono fuori area
   (gi90: gol di testa dalla lunetta, circa 20 metri). ~15 s. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const srv = await startServer(), port = srv.address().port, b = await launchBrowser();
const braccio = async flag => { const page = await b.newPage(); await installCdnRoutes(page); if (flag) await page.addInitScript(f => { window[f] = 1; }, flag);
  await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`); await page.waitForFunction(() => typeof SITUATIONS !== 'undefined' && SITUATIONS.length > 100, null, { timeout: 60000 });
  const r = await page.evaluate(() => SITUATIONS.map((s, gi) => ({ gi, s })).filter(({ s }) => s.type !== 'def' && s.zones.includes('area') && s.startZone && s.actions.some(a => a.rew === 'goal' && /colpo di testa|di testa|stacco|^\W*testa/i.test(a.label)))
    .map(({ gi, s }) => ({ gi, x: s.startZone.x, m: s.moveZone.x })));
  await page.close(); return r; };
const [V, R] = await Promise.all([braccio(''), braccio('__CPM_NO_G2711')]); await b.close(); srv.close();
const fuori = L => L.filter(q => q.x[0] < 84), dentro = q => q.x[0] >= q.m[0] && q.x[1] <= q.m[1];
const okV = V.length >= 12 && !fuori(V).length && V.every(dentro), okR = fuori(R).length >= 8;
console.log(`VERDE ${okV ? 'ok' : 'KO'}: ${V.length} scene col gol di testa, fuori area ${JSON.stringify(fuori(V))}, zone incoerenti ${JSON.stringify(V.filter(q => !dentro(q)))}\nROSSO ${okR ? 'ok' : 'KO'}: fuori area ${fuori(R).map(q => 'gi' + q.gi).join(' ')}`);
console.log(okV && okR ? '✅ testa-area-2711: chi segna di testa sta in area' : '❌ testa-area-2711 ROSSO'); process.exit(okV && okR ? 0 : 1);
